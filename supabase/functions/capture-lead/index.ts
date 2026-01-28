import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface LeadCaptureRequest {
  nome: string;
  email: string;
  telefone: string;
  empresa?: string;
  app_id: number;
  app_name: string;
  existing_lead_id?: string;
  metadata?: Record<string, unknown>;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    
    // Use service role to bypass RLS
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const body: LeadCaptureRequest = await req.json();
    const { nome, email, telefone, empresa, app_id, app_name, existing_lead_id, metadata } = body;

    // Validate required fields
    if (!nome || !email || !telefone || !app_id || !app_name) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return new Response(
        JSON.stringify({ error: "Invalid email format" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Prepare full metadata
    const fullMetadata: Record<string, unknown> = {
      nome,
      email,
      telefone,
      empresa: empresa || null,
      source: 'hub_lead_capture',
      captured_at: new Date().toISOString(),
      ...metadata
    };

    let leadId = existing_lead_id;
    let updatedInterests: string[] = [];

    // First, try to find existing lead by ID or email
    if (existing_lead_id) {
      const { data: existingById } = await supabase
        .from('app_interests')
        .select('id, app_name, metadata')
        .eq('id', existing_lead_id)
        .single();

      if (existingById) {
        const existingMetadata = existingById.metadata as Record<string, unknown> || {};
        const existingInterests = (existingMetadata.interests as string || existingById.app_name || '').split('; ').filter(Boolean);
        
        if (!existingInterests.includes(app_name)) {
          existingInterests.push(app_name);
        }
        updatedInterests = existingInterests;

        const mergedMetadata = {
          ...existingMetadata,
          ...fullMetadata,
          interests: existingInterests.join('; ')
        };

        await supabase
          .from('app_interests')
          .update({
            app_name: existingInterests.join('; '),
            metadata: mergedMetadata
          })
          .eq('id', existing_lead_id);

        return new Response(
          JSON.stringify({ 
            success: true, 
            lead_id: existing_lead_id,
            interests: existingInterests,
            is_update: true
          }),
          { headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
    }

    // Try to find by email in metadata
    const { data: existingByEmail } = await supabase
      .from('app_interests')
      .select('id, app_name, metadata')
      .ilike('metadata->>email', email)
      .limit(1);

    if (existingByEmail && existingByEmail.length > 0) {
      const existing = existingByEmail[0];
      leadId = existing.id;
      
      const existingMetadata = existing.metadata as Record<string, unknown> || {};
      const existingInterests = (existingMetadata.interests as string || existing.app_name || '').split('; ').filter(Boolean);
      
      if (!existingInterests.includes(app_name)) {
        existingInterests.push(app_name);
      }
      updatedInterests = existingInterests;

      const mergedMetadata = {
        ...existingMetadata,
        ...fullMetadata,
        interests: existingInterests.join('; ')
      };

      await supabase
        .from('app_interests')
        .update({
          app_name: existingInterests.join('; '),
          metadata: mergedMetadata
        })
        .eq('id', leadId);

      return new Response(
        JSON.stringify({ 
          success: true, 
          lead_id: leadId,
          interests: existingInterests,
          is_update: true
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Create new lead - use a consistent UUID for anonymous leads based on email
    const emailHash = await crypto.subtle.digest(
      'SHA-256',
      new TextEncoder().encode(email.toLowerCase())
    );
    const hashArray = Array.from(new Uint8Array(emailHash));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    
    // Format as UUID v4 (with version bits modified)
    const anonymousUserId = `${hashHex.slice(0, 8)}-${hashHex.slice(8, 12)}-4${hashHex.slice(13, 16)}-a${hashHex.slice(17, 20)}-${hashHex.slice(20, 32)}`;

    fullMetadata.interests = app_name;

    const { data: insertData, error: insertError } = await supabase
      .from('app_interests')
      .insert({
        user_id: anonymousUserId,
        app_id,
        app_name,
        interest_type: 'demo_request',
        status: 'new',
        metadata: fullMetadata
      })
      .select('id')
      .single();

    if (insertError) {
      console.error('Insert error:', insertError);
      return new Response(
        JSON.stringify({ error: insertError.message }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        lead_id: insertData.id,
        interests: [app_name],
        is_update: false
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (error: unknown) {
    console.error('Error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});

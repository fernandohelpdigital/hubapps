import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.2";
import { Resend } from "npm:resend@2.0.0";
import { z } from "https://deno.land/x/zod@v3.23.8/mod.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

// Strip HTML-ish chars to neutralise stored-XSS payloads while keeping
// normal punctuation usable for names / company names.
const sanitizeText = (s: string) => s.replace(/[<>]/g, "").trim();

// Strict validation schema — runs server-side on every request.
// Blocks oversized payloads, malformed phones/emails, and metadata bombs.
const leadSchema = z.object({
  nome: z
    .string()
    .trim()
    .min(2, "Nome muito curto")
    .max(100, "Nome muito longo")
    .transform(sanitizeText),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("E-mail inválido")
    .max(255, "E-mail muito longo"),
  telefone: z
    .string()
    .trim()
    .min(8, "Telefone muito curto")
    .max(20, "Telefone muito longo")
    // Accepts +, digits, spaces, parentheses and hyphens (BR + international forms)
    .regex(/^[+\d][\d\s()-]{6,19}$/, "Telefone inválido"),
  empresa: z
    .string()
    .trim()
    .max(255, "Empresa muito longa")
    .transform(sanitizeText)
    .optional()
    .or(z.literal("").transform(() => undefined)),
  app_id: z.number().int().nonnegative(),
  app_name: z
    .string()
    .trim()
    .min(1, "App obrigatório")
    .max(255, "Nome do app muito longo")
    .transform(sanitizeText),
  existing_lead_id: z.string().uuid().optional(),
  metadata: z
    .record(z.unknown())
    .optional()
    .refine(
      (data) => !data || JSON.stringify(data).length < 10_000,
      "Metadata muito grande",
    ),
});

type LeadCaptureRequest = z.infer<typeof leadSchema>;


// HTML-escape user-controlled strings before they reach the notification email body
const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

async function sendNotificationEmail(data: {
  nome: string; email: string; telefone: string; empresa?: string | null;
  app_name: string; isUpdate: boolean; allApps?: string[];
}) {
  try {
    const resendKey = Deno.env.get("RESEND_API_KEY");
    if (!resendKey) { console.warn("RESEND_API_KEY not configured, skipping email"); return; }
    const resend = new Resend(resendKey);
    const { nome, email, telefone, empresa, app_name, isUpdate, allApps } = data;
    const n = escapeHtml(nome);
    const e = escapeHtml(email);
    const t = escapeHtml(telefone);
    const c = empresa ? escapeHtml(empresa) : null;
    const a = escapeHtml(app_name);
    const apps = allApps ? escapeHtml(allApps.join(', ')) : null;
    const result = await resend.emails.send({
      from: "HubApps <onboarding@resend.dev>",
      to: ["fernando.aurelio@gmail.com"],
      subject: `🔔 ${isUpdate ? 'Novo interesse' : 'Novo lead'}: ${n} → ${a}`,
      html: `
        <h2>${isUpdate ? '📌 Lead existente demonstrou novo interesse' : '🆕 Novo lead capturado!'}</h2>
        <table style="border-collapse:collapse;width:100%">
          <tr><td style="padding:8px;font-weight:bold">Nome</td><td style="padding:8px">${n}</td></tr>
          <tr><td style="padding:8px;font-weight:bold">Email</td><td style="padding:8px">${e}</td></tr>
          <tr><td style="padding:8px;font-weight:bold">WhatsApp</td><td style="padding:8px">${t}</td></tr>
          ${c ? `<tr><td style="padding:8px;font-weight:bold">Empresa</td><td style="padding:8px">${c}</td></tr>` : ''}
          <tr><td style="padding:8px;font-weight:bold">App</td><td style="padding:8px">${a}</td></tr>
          ${apps ? `<tr><td style="padding:8px;font-weight:bold">Todos interesses</td><td style="padding:8px">${apps}</td></tr>` : ''}
        </table>
        <p style="color:#888;margin-top:16px">Enviado automaticamente pelo HubApps</p>
      `,
    });
    console.log("Resend API response:", JSON.stringify(result));
  } catch (err) {
    console.error("Failed to send notification email:", err);
  }
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const rawBody = await req.json().catch(() => null);
    if (!rawBody || typeof rawBody !== "object") {
      return new Response(
        JSON.stringify({ error: "Corpo da requisição inválido" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const parsed = leadSchema.safeParse(rawBody);
    if (!parsed.success) {
      // Log full details server-side, but return a safe summary to the client
      console.warn("Lead validation failed:", parsed.error.flatten());
      return new Response(
        JSON.stringify({
          error: "Dados inválidos",
          details: parsed.error.flatten().fieldErrors,
        }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { nome, email, telefone, empresa, app_id, app_name, existing_lead_id, metadata }: LeadCaptureRequest = parsed.data;
    const emailLower = email; // already lowercased by schema


    // Try to find existing lead by ID first, then by email
    let existingLead = null;
    
    if (existing_lead_id) {
      const { data } = await supabase
        .from('app_interests')
        .select('id, app_name, metadata, email')
        .eq('id', existing_lead_id)
        .single();
      existingLead = data;
    }
    
    if (!existingLead) {
      const { data } = await supabase
        .from('app_interests')
        .select('id, app_name, metadata, email')
        .eq('email', emailLower)
        .limit(1)
        .single();
      existingLead = data;
    }

    // Prepare metadata
    const fullMetadata: Record<string, unknown> = {
      nome,
      email: emailLower,
      telefone,
      empresa: empresa || null,
      source: 'hub_lead_capture',
      last_updated: new Date().toISOString(),
      ...metadata
    };

    if (existingLead) {
      // Update existing lead - merge interests
      const existingMetadata = existingLead.metadata as Record<string, unknown> || {};
      const existingApps = (existingLead.app_name || '').split('; ').filter(Boolean);
      
      if (!existingApps.includes(app_name)) {
        existingApps.push(app_name);
      }

      const mergedMetadata = {
        ...existingMetadata,
        ...fullMetadata,
        interests: existingApps.join('; ')
      };

      await supabase
        .from('app_interests')
        .update({
          app_name: existingApps.join('; '),
          metadata: mergedMetadata
        })
        .eq('id', existingLead.id);

      // Send email notification for new interest
      await sendNotificationEmail({ nome, email: emailLower, telefone, empresa, app_name, isUpdate: true, allApps: existingApps });

      return new Response(
        JSON.stringify({ 
          success: true, 
          lead_id: existingLead.id,
          interests: existingApps,
          is_update: true
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Create new lead (no user_id needed)
    fullMetadata.interests = app_name;

    const { data: insertData, error: insertError } = await supabase
      .from('app_interests')
      .insert({
        email: emailLower,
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
        JSON.stringify({ error: "Não foi possível registrar o interesse. Tente novamente." }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }


    // Send email notification
    await sendNotificationEmail({ nome, email: emailLower, telefone, empresa, app_name, isUpdate: false });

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
    // Keep verbose error in server logs; return a generic message to clients to avoid info leakage.
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ error: "Erro interno ao processar o lead." }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});

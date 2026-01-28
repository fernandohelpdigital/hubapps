import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';

const LEAD_STORAGE_KEY = 'hubapps_lead_data';
const LEAD_ID_KEY = 'hubapps_lead_id';

export interface LeadData {
  nome: string;
  email: string;
  telefone: string;
  empresa?: string;
}

export interface StoredLead extends LeadData {
  id?: string;
  interests: string[];
  createdAt: string;
  updatedAt: string;
}

export const useLeadCapture = () => {
  const [storedLead, setStoredLead] = useState<StoredLead | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Load stored lead from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(LEAD_STORAGE_KEY);
    if (stored) {
      try {
        setStoredLead(JSON.parse(stored));
      } catch (e) {
        console.error('Error parsing stored lead:', e);
      }
    }
  }, []);

  // Save lead to localStorage
  const saveToLocalStorage = useCallback((lead: StoredLead) => {
    localStorage.setItem(LEAD_STORAGE_KEY, JSON.stringify(lead));
    setStoredLead(lead);
  }, []);

  // Check if email exists and return existing record
  const findExistingLead = useCallback(async (email: string): Promise<string | null> => {
    try {
      const { data, error } = await supabase
        .from('app_interests')
        .select('id, app_name')
        .ilike('metadata->>email', email)
        .limit(1);

      if (error) throw error;
      return data && data.length > 0 ? data[0].id : null;
    } catch (e) {
      console.error('Error finding lead:', e);
      return null;
    }
  }, []);

  // Register or update interest
  const registerInterest = useCallback(async (
    leadData: LeadData,
    appId: number,
    appName: string,
    additionalMetadata?: Record<string, unknown>
  ): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);

    try {
      // Get current stored interests
      const currentInterests = storedLead?.interests || [];
      const newInterest = appName;
      
      // Add new interest if not already registered
      let updatedInterests = currentInterests;
      if (!currentInterests.includes(newInterest)) {
        updatedInterests = [...currentInterests, newInterest];
      }

      // Check if we have a stored lead ID
      const storedId = localStorage.getItem(LEAD_ID_KEY);
      
      // Prepare metadata
      const metadata = {
        nome: leadData.nome,
        email: leadData.email,
        telefone: leadData.telefone,
        empresa: leadData.empresa || null,
        interests: updatedInterests.join('; '),
        source: 'hub_lead_capture',
        ...additionalMetadata
      };

      let leadId = storedId;

      if (storedId) {
        // Update existing record - add new interest
        const { data: existingData, error: fetchError } = await supabase
          .from('app_interests')
          .select('id, app_name, metadata')
          .eq('id', storedId)
          .single();

        if (!fetchError && existingData) {
          // Merge existing metadata with new data
          const existingMetadata = existingData.metadata as Record<string, unknown> || {};
          const existingInterests = (existingMetadata.interests as string || '').split('; ').filter(Boolean);
          
          if (!existingInterests.includes(newInterest)) {
            existingInterests.push(newInterest);
          }

          const mergedMetadata = {
            ...existingMetadata,
            ...metadata,
            interests: existingInterests.join('; ')
          };

          const { error: updateError } = await supabase
            .from('app_interests')
            .update({
              app_name: existingInterests.join('; '),
              metadata: mergedMetadata
            })
            .eq('id', storedId);

          if (updateError) throw updateError;
          
          updatedInterests = existingInterests;
        }
      } else {
        // Try to find existing by email
        const existingId = await findExistingLead(leadData.email);
        
        if (existingId) {
          // Update existing record by email
          const { data: existingData } = await supabase
            .from('app_interests')
            .select('app_name, metadata')
            .eq('id', existingId)
            .single();

          if (existingData) {
            const existingMetadata = existingData.metadata as Record<string, unknown> || {};
            const existingInterests = (existingMetadata.interests as string || '').split('; ').filter(Boolean);
            
            if (!existingInterests.includes(newInterest)) {
              existingInterests.push(newInterest);
            }

            const mergedMetadata = {
              ...existingMetadata,
              ...metadata,
              interests: existingInterests.join('; ')
            };

            await supabase
              .from('app_interests')
              .update({
                app_name: existingInterests.join('; '),
                metadata: mergedMetadata
              })
              .eq('id', existingId);

            leadId = existingId;
            updatedInterests = existingInterests;
          }
        } else {
          // Create new record with anonymous user
          const { data: authData, error: authError } = await supabase.auth.signInAnonymously();
          if (authError) throw authError;

          const userId = authData.user?.id;
          if (!userId) throw new Error('Failed to create session');

          const { data: insertData, error: insertError } = await supabase
            .from('app_interests')
            .insert({
              user_id: userId,
              app_id: appId,
              app_name: newInterest,
              interest_type: 'demo_request',
              metadata
            })
            .select('id')
            .single();

          if (insertError) throw insertError;
          leadId = insertData?.id;
        }
      }

      // Save to localStorage
      if (leadId) {
        localStorage.setItem(LEAD_ID_KEY, leadId);
      }

      const newStoredLead: StoredLead = {
        ...leadData,
        id: leadId || undefined,
        interests: updatedInterests,
        createdAt: storedLead?.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      saveToLocalStorage(newStoredLead);

      return { success: true };
    } catch (error: unknown) {
      console.error('Error registering interest:', error);
      const errorMessage = error instanceof Error ? error.message : 'Erro ao registrar interesse';
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, [storedLead, findExistingLead, saveToLocalStorage]);

  // Check if user has already shown interest in an app
  const hasInterestIn = useCallback((appName: string): boolean => {
    return storedLead?.interests.includes(appName) || false;
  }, [storedLead]);

  // Clear stored lead data
  const clearLead = useCallback(() => {
    localStorage.removeItem(LEAD_STORAGE_KEY);
    localStorage.removeItem(LEAD_ID_KEY);
    setStoredLead(null);
  }, []);

  return {
    storedLead,
    isLoading,
    registerInterest,
    hasInterestIn,
    clearLead
  };
};

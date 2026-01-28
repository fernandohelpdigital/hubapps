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

  // Register or update interest using edge function (no auth required)
  const registerInterest = useCallback(async (
    leadData: LeadData,
    appId: number,
    appName: string,
    additionalMetadata?: Record<string, unknown>
  ): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);

    try {
      const storedId = localStorage.getItem(LEAD_ID_KEY);

      // Call edge function to handle lead capture (bypasses RLS)
      const { data, error } = await supabase.functions.invoke('capture-lead', {
        body: {
          nome: leadData.nome,
          email: leadData.email,
          telefone: leadData.telefone,
          empresa: leadData.empresa || null,
          app_id: appId,
          app_name: appName,
          existing_lead_id: storedId || undefined,
          metadata: additionalMetadata
        }
      });

      if (error) throw error;

      if (!data.success) {
        throw new Error(data.error || 'Failed to capture lead');
      }

      // Save lead ID and data to localStorage
      if (data.lead_id) {
        localStorage.setItem(LEAD_ID_KEY, data.lead_id);
      }

      const newStoredLead: StoredLead = {
        ...leadData,
        id: data.lead_id,
        interests: data.interests || [appName],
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
  }, [storedLead, saveToLocalStorage]);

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

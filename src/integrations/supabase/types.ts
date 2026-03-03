export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      access_logs: {
        Row: {
          action: string
          created_at: string | null
          id: string
          ip_address: unknown
          metadata: Json | null
          referrer: string | null
          resource_id: string | null
          resource_type: string | null
          user_agent: string | null
          user_id: string | null
        }
        Insert: {
          action: string
          created_at?: string | null
          id?: string
          ip_address?: unknown
          metadata?: Json | null
          referrer?: string | null
          resource_id?: string | null
          resource_type?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string | null
          id?: string
          ip_address?: unknown
          metadata?: Json | null
          referrer?: string | null
          resource_id?: string | null
          resource_type?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      app_interests: {
        Row: {
          app_id: number
          app_name: string
          assigned_to: string | null
          contacted_at: string | null
          converted_at: string | null
          created_at: string | null
          email: string | null
          id: string
          interest_type: Database["public"]["Enums"]["interest_type"] | null
          metadata: Json | null
          referrer: string | null
          sales_notes: string | null
          status: Database["public"]["Enums"]["interest_status"] | null
          user_id: string | null
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
        }
        Insert: {
          app_id: number
          app_name: string
          assigned_to?: string | null
          contacted_at?: string | null
          converted_at?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          interest_type?: Database["public"]["Enums"]["interest_type"] | null
          metadata?: Json | null
          referrer?: string | null
          sales_notes?: string | null
          status?: Database["public"]["Enums"]["interest_status"] | null
          user_id?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Update: {
          app_id?: number
          app_name?: string
          assigned_to?: string | null
          contacted_at?: string | null
          converted_at?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          interest_type?: Database["public"]["Enums"]["interest_type"] | null
          metadata?: Json | null
          referrer?: string | null
          sales_notes?: string | null
          status?: Database["public"]["Enums"]["interest_status"] | null
          user_id?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Relationships: []
      }
      caf_announcements: {
        Row: {
          content: string
          created_at: string
          created_by: string
          id: string
          is_published: boolean
          priority: Database["public"]["Enums"]["caf_priority"]
          title: string
          updated_at: string
        }
        Insert: {
          content: string
          created_at?: string
          created_by: string
          id?: string
          is_published?: boolean
          priority?: Database["public"]["Enums"]["caf_priority"]
          title: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          created_by?: string
          id?: string
          is_published?: boolean
          priority?: Database["public"]["Enums"]["caf_priority"]
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      caf_resources: {
        Row: {
          category: string | null
          created_at: string
          created_by: string
          description: string | null
          file_path: string | null
          id: string
          title: string
          type: Database["public"]["Enums"]["caf_resource_type"]
          updated_at: string
          url: string | null
        }
        Insert: {
          category?: string | null
          created_at?: string
          created_by: string
          description?: string | null
          file_path?: string | null
          id?: string
          title: string
          type: Database["public"]["Enums"]["caf_resource_type"]
          updated_at?: string
          url?: string | null
        }
        Update: {
          category?: string | null
          created_at?: string
          created_by?: string
          description?: string | null
          file_path?: string | null
          id?: string
          title?: string
          type?: Database["public"]["Enums"]["caf_resource_type"]
          updated_at?: string
          url?: string | null
        }
        Relationships: []
      }
      caf_tasks: {
        Row: {
          assigned_to: string
          created_at: string
          created_by: string
          description: string | null
          due_date: string | null
          id: string
          priority: Database["public"]["Enums"]["caf_priority"]
          status: Database["public"]["Enums"]["caf_task_status"]
          title: string
          updated_at: string
        }
        Insert: {
          assigned_to: string
          created_at?: string
          created_by: string
          description?: string | null
          due_date?: string | null
          id?: string
          priority?: Database["public"]["Enums"]["caf_priority"]
          status?: Database["public"]["Enums"]["caf_task_status"]
          title: string
          updated_at?: string
        }
        Update: {
          assigned_to?: string
          created_at?: string
          created_by?: string
          description?: string | null
          due_date?: string | null
          id?: string
          priority?: Database["public"]["Enums"]["caf_priority"]
          status?: Database["public"]["Enums"]["caf_task_status"]
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          city: string | null
          company_name: string | null
          country: string | null
          created_at: string | null
          email: string
          full_name: string
          id: string
          last_login: string | null
          metadata: Json | null
          phone: string | null
          state: string | null
          status: string | null
          updated_at: string | null
        }
        Insert: {
          avatar_url?: string | null
          city?: string | null
          company_name?: string | null
          country?: string | null
          created_at?: string | null
          email: string
          full_name: string
          id: string
          last_login?: string | null
          metadata?: Json | null
          phone?: string | null
          state?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          city?: string | null
          company_name?: string | null
          country?: string | null
          created_at?: string | null
          email?: string
          full_name?: string
          id?: string
          last_login?: string | null
          metadata?: Json | null
          phone?: string | null
          state?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      projects: {
        Row: {
          app_url: string | null
          category: string | null
          contact_email: string | null
          conversions_count: number | null
          created_at: string | null
          demo_url: string | null
          description: string | null
          features: string
          full_description: string
          icon_name: string | null
          id: string
          interests_count: number | null
          is_featured: boolean | null
          is_public: boolean | null
          metadata: Json | null
          name: string
          owner_id: string
          published_at: string | null
          sales_strategy: string
          short_description: string
          status: Database["public"]["Enums"]["project_status"] | null
          target_audience: string
          updated_at: string | null
          views_count: number | null
          whatsapp_number: string | null
        }
        Insert: {
          app_url?: string | null
          category?: string | null
          contact_email?: string | null
          conversions_count?: number | null
          created_at?: string | null
          demo_url?: string | null
          description?: string | null
          features: string
          full_description: string
          icon_name?: string | null
          id?: string
          interests_count?: number | null
          is_featured?: boolean | null
          is_public?: boolean | null
          metadata?: Json | null
          name: string
          owner_id: string
          published_at?: string | null
          sales_strategy: string
          short_description: string
          status?: Database["public"]["Enums"]["project_status"] | null
          target_audience: string
          updated_at?: string | null
          views_count?: number | null
          whatsapp_number?: string | null
        }
        Update: {
          app_url?: string | null
          category?: string | null
          contact_email?: string | null
          conversions_count?: number | null
          created_at?: string | null
          demo_url?: string | null
          description?: string | null
          features?: string
          full_description?: string
          icon_name?: string | null
          id?: string
          interests_count?: number | null
          is_featured?: boolean | null
          is_public?: boolean | null
          metadata?: Json | null
          name?: string
          owner_id?: string
          published_at?: string | null
          sales_strategy?: string
          short_description?: string
          status?: Database["public"]["Enums"]["project_status"] | null
          target_audience?: string
          updated_at?: string | null
          views_count?: number | null
          whatsapp_number?: string | null
        }
        Relationships: []
      }
      sales_pipeline: {
        Row: {
          assigned_to: string | null
          closed_at: string | null
          created_at: string | null
          deal_value: number | null
          expected_close_date: string | null
          id: string
          lead_id: string
          lost_reason: string | null
          metadata: Json | null
          notes: string | null
          probability: number | null
          stage: Database["public"]["Enums"]["lead_stage"] | null
          stage_changed_at: string | null
          updated_at: string | null
        }
        Insert: {
          assigned_to?: string | null
          closed_at?: string | null
          created_at?: string | null
          deal_value?: number | null
          expected_close_date?: string | null
          id?: string
          lead_id: string
          lost_reason?: string | null
          metadata?: Json | null
          notes?: string | null
          probability?: number | null
          stage?: Database["public"]["Enums"]["lead_stage"] | null
          stage_changed_at?: string | null
          updated_at?: string | null
        }
        Update: {
          assigned_to?: string | null
          closed_at?: string | null
          created_at?: string | null
          deal_value?: number | null
          expected_close_date?: string | null
          id?: string
          lead_id?: string
          lost_reason?: string | null
          metadata?: Json | null
          notes?: string | null
          probability?: number | null
          stage?: Database["public"]["Enums"]["lead_stage"] | null
          stage_changed_at?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      franchisee_owns_project_by_name: {
        Args: { _app_name: string; _user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_admin: { Args: never; Returns: boolean }
    }
    Enums: {
      app_role: "lead" | "profissional_ti" | "franqueado" | "admin"
      caf_priority: "normal" | "importante" | "urgente"
      caf_resource_type: "video" | "artigo" | "documento" | "imagem"
      caf_task_status: "pendente" | "em_andamento" | "concluida"
      interest_status: "new" | "contacted" | "qualified" | "converted" | "lost"
      interest_type: "view" | "demo_request" | "access_attempt" | "download"
      lead_stage:
        | "new_lead"
        | "contacted"
        | "qualified"
        | "demo_scheduled"
        | "proposal_sent"
        | "negotiation"
        | "won"
        | "lost"
      project_status:
        | "disponivel"
        | "desenvolvimento"
        | "embreve"
        | "descontinuado"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["lead", "profissional_ti", "franqueado", "admin"],
      caf_priority: ["normal", "importante", "urgente"],
      caf_resource_type: ["video", "artigo", "documento", "imagem"],
      caf_task_status: ["pendente", "em_andamento", "concluida"],
      interest_status: ["new", "contacted", "qualified", "converted", "lost"],
      interest_type: ["view", "demo_request", "access_attempt", "download"],
      lead_stage: [
        "new_lead",
        "contacted",
        "qualified",
        "demo_scheduled",
        "proposal_sent",
        "negotiation",
        "won",
        "lost",
      ],
      project_status: [
        "disponivel",
        "desenvolvimento",
        "embreve",
        "descontinuado",
      ],
    },
  },
} as const

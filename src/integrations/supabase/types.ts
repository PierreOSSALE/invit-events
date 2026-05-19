// src/integrations/supabase/types.ts

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.5";
  };

  public: {
    Tables: {
      events: {
        Row: {
          id: string;
          created_at: string;
          slug: string;
          title: string;
          organizer_name: string;
          description: string | null;
          category: string | null;
          location_name: string;
          address: string;
          map_url: string | null;
          start_date: string;
          end_date: string | null;
          cover_image: string | null;
          whatsapp_template: string | null;
          sms_template: string | null;
          email_template: string | null;
        };
        Insert: {
          id?: string;
          created_at?: string;
          slug: string;
          title: string;
          organizer_name: string;
          description?: string | null;
          category?: string | null;
          location_name: string;
          address: string;
          map_url?: string | null;
          start_date: string;
          end_date?: string | null;
          cover_image?: string | null;
          whatsapp_template?: string | null;
          sms_template?: string | null;
          email_template?: string | null;
        };
        Update: {
          id?: string;
          created_at?: string;
          slug?: string;
          title?: string;
          organizer_name?: string;
          description?: string | null;
          category?: string | null;
          location_name?: string;
          address?: string;
          map_url?: string | null;
          start_date?: string;
          end_date?: string | null;
          cover_image?: string | null;
          whatsapp_template?: string | null;
          sms_template?: string | null;
          email_template?: string | null;
        };
        Relationships: [];
      };

      participants: {
        Row: {
          id: string;
          created_at: string;
          event_id: string;
          slug: string;
          full_name: string;
          email: string | null;
          phone: string | null;
          ticket_code: string;
          ticket_type: string | null;
          qr_code: string | null;
          seat_label: string | null;
          checked_in_at: string | null;
          confirmed_at: string | null;
          status: Database["public"]["Enums"]["participant_status"];
        };
        Insert: {
          id?: string;
          created_at?: string;
          event_id: string;
          slug: string;
          full_name: string;
          email?: string | null;
          phone?: string | null;
          ticket_code: string;
          ticket_type?: string | null;
          qr_code?: string | null;
          seat_label?: string | null;
          checked_in_at?: string | null;
          confirmed_at?: string | null;
          status?: Database["public"]["Enums"]["participant_status"];
        };
        Update: {
          id?: string;
          created_at?: string;
          event_id?: string;
          slug?: string;
          full_name?: string;
          email?: string | null;
          phone?: string | null;
          ticket_code?: string;
          ticket_type?: string | null;
          qr_code?: string | null;
          seat_label?: string | null;
          checked_in_at?: string | null;
          confirmed_at?: string | null;
          status?: Database["public"]["Enums"]["participant_status"];
        };
        Relationships: [
          {
            foreignKeyName: "participants_event_id_fkey";
            columns: ["event_id"];
            isOneToOne: false;
            referencedRelation: "events";
            referencedColumns: ["id"];
          },
        ];
      };

      participant_messages: {
        Row: {
          id: string;
          created_at: string;
          event_id: string;
          participant_name: string;
          content: string;
        };
        Insert: {
          id?: string;
          created_at?: string;
          event_id: string;
          participant_name: string;
          content: string;
        };
        Update: {
          id?: string;
          created_at?: string;
          event_id?: string;
          participant_name?: string;
          content?: string;
        };
        Relationships: [
          {
            foreignKeyName: "participant_messages_event_id_fkey";
            columns: ["event_id"];
            isOneToOne: false;
            referencedRelation: "events";
            referencedColumns: ["id"];
          },
        ];
      };

      event_photos: {
        Row: {
          id: string;
          created_at: string;
          event_id: string;
          image_url: string;
          caption: string | null;
          uploaded_by: string | null;
          is_visible: boolean;
        };
        Insert: {
          id?: string;
          created_at?: string;
          event_id: string;
          image_url: string;
          caption?: string | null;
          uploaded_by?: string | null;
          is_visible?: boolean;
        };
        Update: {
          id?: string;
          created_at?: string;
          event_id?: string;
          image_url?: string;
          caption?: string | null;
          uploaded_by?: string | null;
          is_visible?: boolean;
        };
        Relationships: [
          {
            foreignKeyName: "event_photos_event_id_fkey";
            columns: ["event_id"];
            isOneToOne: false;
            referencedRelation: "events";
            referencedColumns: ["id"];
          },
        ];
      };

      participant_scans: {
        Row: {
          id: string;
          created_at: string;
          participant_id: string;
          scanned_at: string;
          scanned_by: string | null;
        };
        Insert: {
          id?: string;
          created_at?: string;
          participant_id: string;
          scanned_at?: string;
          scanned_by?: string | null;
        };
        Update: {
          id?: string;
          created_at?: string;
          participant_id?: string;
          scanned_at?: string;
          scanned_by?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "participant_scans_participant_id_fkey";
            columns: ["participant_id"];
            isOneToOne: false;
            referencedRelation: "participants";
            referencedColumns: ["id"];
          },
        ];
      };

      user_roles: {
        Row: {
          id: string;
          created_at: string;
          user_id: string;
          role: Database["public"]["Enums"]["app_role"];
        };
        Insert: {
          id?: string;
          created_at?: string;
          user_id: string;
          role: Database["public"]["Enums"]["app_role"];
        };
        Update: {
          id?: string;
          created_at?: string;
          user_id?: string;
          role?: Database["public"]["Enums"]["app_role"];
        };
        Relationships: [];
      };
    };

    Views: {
      [_ in never]: never;
    };

    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"];
          _user_id: string;
        };
        Returns: boolean;
      };
    };

    Enums: {
      app_role: "admin";
      participant_status: "PENDING" | "CONFIRMED" | "CANCELLED" | "CHECKED_IN";
    };

    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;
type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin"],
      participant_status: ["PENDING", "CONFIRMED", "CANCELLED", "CHECKED_IN"],
    },
  },
} as const;

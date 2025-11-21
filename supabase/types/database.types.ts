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
    PostgrestVersion: '12.2.12 (cd3cf9e)'
  }
  dbce_sales: {
    Tables: {
      sales: {
        Row: {
          atp: number | null
          channel_name: string | null
          comp_tickets: number | null
          event_name: string | null
          id: number
          performance_date: string | null
          performance_date_time: string | null
          performance_start_time: string | null
          price_band_name: string | null
          record_created_at: string
          sales_id: string
          show_time: string | null
          sold_gross_value: number | null
          sold_tickets: number | null
          transaction_completed_at: string | null
          transaction_completed_date_time: string | null
          transaction_date: string | null
          transaction_dow: string | null
        }
        Insert: {
          atp?: number | null
          channel_name?: string | null
          comp_tickets?: number | null
          event_name?: string | null
          id?: number
          performance_date?: string | null
          performance_date_time?: string | null
          performance_start_time?: string | null
          price_band_name?: string | null
          record_created_at?: string
          sales_id: string
          show_time?: string | null
          sold_gross_value?: number | null
          sold_tickets?: number | null
          transaction_completed_at?: string | null
          transaction_completed_date_time?: string | null
          transaction_date?: string | null
          transaction_dow?: string | null
        }
        Update: {
          atp?: number | null
          channel_name?: string | null
          comp_tickets?: number | null
          event_name?: string | null
          id?: number
          performance_date?: string | null
          performance_date_time?: string | null
          performance_start_time?: string | null
          price_band_name?: string | null
          record_created_at?: string
          sales_id?: string
          show_time?: string | null
          sold_gross_value?: number | null
          sold_tickets?: number | null
          transaction_completed_at?: string | null
          transaction_completed_date_time?: string | null
          transaction_date?: string | null
          transaction_dow?: string | null
        }
        Relationships: []
      }
      shows: {
        Row: {
          event_name: string
          show_id: string
          show_time: string
          ticket_qty_available: number | null
          venue_name: string | null
          venue_total_capacity: number | null
        }
        Insert: {
          event_name: string
          show_id?: string
          show_time: string
          ticket_qty_available?: number | null
          venue_name?: string | null
          venue_total_capacity?: number | null
        }
        Update: {
          event_name?: string
          show_id?: string
          show_time?: string
          ticket_qty_available?: number | null
          venue_name?: string | null
          venue_total_capacity?: number | null
        }
        Relationships: []
      }
    }
    Views: {
      event_summary: {
        Row: {
          average_ticket_price: number | null
          event_name: string | null
          total_comp_tickets: number | null
          total_gross_value: number | null
          total_tickets_sold: number | null
        }
        Relationships: []
      }
      event_summary_by_showtime: {
        Row: {
          average_ticket_price: number | null
          event_name: string | null
          show_time: string | null
          total_comp_tickets: number | null
          total_gross_value: number | null
          total_tickets_sold: number | null
        }
        Relationships: []
      }
      last_7_days_sales: {
        Row: {
          atp: number | null
          channel_name: string | null
          comp_tickets: number | null
          event_name: string | null
          id: number | null
          performance_date: string | null
          performance_date_time: string | null
          performance_start_time: string | null
          price_band_name: string | null
          record_created_at: string | null
          sales_id: string | null
          show_time: string | null
          sold_gross_value: number | null
          sold_tickets: number | null
          transaction_completed_at: string | null
          transaction_completed_date_time: string | null
          transaction_date: string | null
          transaction_dow: string | null
        }
        Insert: {
          atp?: number | null
          channel_name?: string | null
          comp_tickets?: number | null
          event_name?: string | null
          id?: number | null
          performance_date?: string | null
          performance_date_time?: string | null
          performance_start_time?: string | null
          price_band_name?: string | null
          record_created_at?: string | null
          sales_id?: string | null
          show_time?: string | null
          sold_gross_value?: number | null
          sold_tickets?: number | null
          transaction_completed_at?: string | null
          transaction_completed_date_time?: string | null
          transaction_date?: string | null
          transaction_dow?: string | null
        }
        Update: {
          atp?: number | null
          channel_name?: string | null
          comp_tickets?: number | null
          event_name?: string | null
          id?: number | null
          performance_date?: string | null
          performance_date_time?: string | null
          performance_start_time?: string | null
          price_band_name?: string | null
          record_created_at?: string | null
          sales_id?: string | null
          show_time?: string | null
          sold_gross_value?: number | null
          sold_tickets?: number | null
          transaction_completed_at?: string | null
          transaction_completed_date_time?: string | null
          transaction_date?: string | null
          transaction_dow?: string | null
        }
        Relationships: []
      }
      sales_14_days_ago: {
        Row: {
          atp: number | null
          channel_name: string | null
          comp_tickets: number | null
          event_name: string | null
          id: number | null
          performance_date: string | null
          performance_date_time: string | null
          performance_start_time: string | null
          price_band_name: string | null
          record_created_at: string | null
          sales_id: string | null
          show_time: string | null
          sold_gross_value: number | null
          sold_tickets: number | null
          transaction_completed_at: string | null
          transaction_completed_date_time: string | null
          transaction_date: string | null
          transaction_dow: string | null
        }
        Insert: {
          atp?: number | null
          channel_name?: string | null
          comp_tickets?: number | null
          event_name?: string | null
          id?: number | null
          performance_date?: string | null
          performance_date_time?: string | null
          performance_start_time?: string | null
          price_band_name?: string | null
          record_created_at?: string | null
          sales_id?: string | null
          show_time?: string | null
          sold_gross_value?: number | null
          sold_tickets?: number | null
          transaction_completed_at?: string | null
          transaction_completed_date_time?: string | null
          transaction_date?: string | null
          transaction_dow?: string | null
        }
        Update: {
          atp?: number | null
          channel_name?: string | null
          comp_tickets?: number | null
          event_name?: string | null
          id?: number | null
          performance_date?: string | null
          performance_date_time?: string | null
          performance_start_time?: string | null
          price_band_name?: string | null
          record_created_at?: string | null
          sales_id?: string | null
          show_time?: string | null
          sold_gross_value?: number | null
          sold_tickets?: number | null
          transaction_completed_at?: string | null
          transaction_completed_date_time?: string | null
          transaction_date?: string | null
          transaction_dow?: string | null
        }
        Relationships: []
      }
      sales_2_days_ago: {
        Row: {
          atp: number | null
          channel_name: string | null
          comp_tickets: number | null
          event_name: string | null
          id: number | null
          performance_date: string | null
          performance_date_time: string | null
          performance_start_time: string | null
          price_band_name: string | null
          record_created_at: string | null
          sales_id: string | null
          show_time: string | null
          sold_gross_value: number | null
          sold_tickets: number | null
          transaction_completed_at: string | null
          transaction_completed_date_time: string | null
          transaction_date: string | null
          transaction_dow: string | null
        }
        Insert: {
          atp?: number | null
          channel_name?: string | null
          comp_tickets?: number | null
          event_name?: string | null
          id?: number | null
          performance_date?: string | null
          performance_date_time?: string | null
          performance_start_time?: string | null
          price_band_name?: string | null
          record_created_at?: string | null
          sales_id?: string | null
          show_time?: string | null
          sold_gross_value?: number | null
          sold_tickets?: number | null
          transaction_completed_at?: string | null
          transaction_completed_date_time?: string | null
          transaction_date?: string | null
          transaction_dow?: string | null
        }
        Update: {
          atp?: number | null
          channel_name?: string | null
          comp_tickets?: number | null
          event_name?: string | null
          id?: number | null
          performance_date?: string | null
          performance_date_time?: string | null
          performance_start_time?: string | null
          price_band_name?: string | null
          record_created_at?: string | null
          sales_id?: string | null
          show_time?: string | null
          sold_gross_value?: number | null
          sold_tickets?: number | null
          transaction_completed_at?: string | null
          transaction_completed_date_time?: string | null
          transaction_date?: string | null
          transaction_dow?: string | null
        }
        Relationships: []
      }
      sales_21_days_ago: {
        Row: {
          atp: number | null
          channel_name: string | null
          comp_tickets: number | null
          event_name: string | null
          id: number | null
          performance_date: string | null
          performance_date_time: string | null
          performance_start_time: string | null
          price_band_name: string | null
          record_created_at: string | null
          sales_id: string | null
          show_time: string | null
          sold_gross_value: number | null
          sold_tickets: number | null
          transaction_completed_at: string | null
          transaction_completed_date_time: string | null
          transaction_date: string | null
          transaction_dow: string | null
        }
        Insert: {
          atp?: number | null
          channel_name?: string | null
          comp_tickets?: number | null
          event_name?: string | null
          id?: number | null
          performance_date?: string | null
          performance_date_time?: string | null
          performance_start_time?: string | null
          price_band_name?: string | null
          record_created_at?: string | null
          sales_id?: string | null
          show_time?: string | null
          sold_gross_value?: number | null
          sold_tickets?: number | null
          transaction_completed_at?: string | null
          transaction_completed_date_time?: string | null
          transaction_date?: string | null
          transaction_dow?: string | null
        }
        Update: {
          atp?: number | null
          channel_name?: string | null
          comp_tickets?: number | null
          event_name?: string | null
          id?: number | null
          performance_date?: string | null
          performance_date_time?: string | null
          performance_start_time?: string | null
          price_band_name?: string | null
          record_created_at?: string | null
          sales_id?: string | null
          show_time?: string | null
          sold_gross_value?: number | null
          sold_tickets?: number | null
          transaction_completed_at?: string | null
          transaction_completed_date_time?: string | null
          transaction_date?: string | null
          transaction_dow?: string | null
        }
        Relationships: []
      }
      sales_28_days_ago: {
        Row: {
          atp: number | null
          channel_name: string | null
          comp_tickets: number | null
          event_name: string | null
          id: number | null
          performance_date: string | null
          performance_date_time: string | null
          performance_start_time: string | null
          price_band_name: string | null
          record_created_at: string | null
          sales_id: string | null
          show_time: string | null
          sold_gross_value: number | null
          sold_tickets: number | null
          transaction_completed_at: string | null
          transaction_completed_date_time: string | null
          transaction_date: string | null
          transaction_dow: string | null
        }
        Insert: {
          atp?: number | null
          channel_name?: string | null
          comp_tickets?: number | null
          event_name?: string | null
          id?: number | null
          performance_date?: string | null
          performance_date_time?: string | null
          performance_start_time?: string | null
          price_band_name?: string | null
          record_created_at?: string | null
          sales_id?: string | null
          show_time?: string | null
          sold_gross_value?: number | null
          sold_tickets?: number | null
          transaction_completed_at?: string | null
          transaction_completed_date_time?: string | null
          transaction_date?: string | null
          transaction_dow?: string | null
        }
        Update: {
          atp?: number | null
          channel_name?: string | null
          comp_tickets?: number | null
          event_name?: string | null
          id?: number | null
          performance_date?: string | null
          performance_date_time?: string | null
          performance_start_time?: string | null
          price_band_name?: string | null
          record_created_at?: string | null
          sales_id?: string | null
          show_time?: string | null
          sold_gross_value?: number | null
          sold_tickets?: number | null
          transaction_completed_at?: string | null
          transaction_completed_date_time?: string | null
          transaction_date?: string | null
          transaction_dow?: string | null
        }
        Relationships: []
      }
      sales_3_days_ago: {
        Row: {
          atp: number | null
          channel_name: string | null
          comp_tickets: number | null
          event_name: string | null
          id: number | null
          performance_date: string | null
          performance_date_time: string | null
          performance_start_time: string | null
          price_band_name: string | null
          record_created_at: string | null
          sales_id: string | null
          show_time: string | null
          sold_gross_value: number | null
          sold_tickets: number | null
          transaction_completed_at: string | null
          transaction_completed_date_time: string | null
          transaction_date: string | null
          transaction_dow: string | null
        }
        Insert: {
          atp?: number | null
          channel_name?: string | null
          comp_tickets?: number | null
          event_name?: string | null
          id?: number | null
          performance_date?: string | null
          performance_date_time?: string | null
          performance_start_time?: string | null
          price_band_name?: string | null
          record_created_at?: string | null
          sales_id?: string | null
          show_time?: string | null
          sold_gross_value?: number | null
          sold_tickets?: number | null
          transaction_completed_at?: string | null
          transaction_completed_date_time?: string | null
          transaction_date?: string | null
          transaction_dow?: string | null
        }
        Update: {
          atp?: number | null
          channel_name?: string | null
          comp_tickets?: number | null
          event_name?: string | null
          id?: number | null
          performance_date?: string | null
          performance_date_time?: string | null
          performance_start_time?: string | null
          price_band_name?: string | null
          record_created_at?: string | null
          sales_id?: string | null
          show_time?: string | null
          sold_gross_value?: number | null
          sold_tickets?: number | null
          transaction_completed_at?: string | null
          transaction_completed_date_time?: string | null
          transaction_date?: string | null
          transaction_dow?: string | null
        }
        Relationships: []
      }
      sales_7_days_ago: {
        Row: {
          atp: number | null
          channel_name: string | null
          comp_tickets: number | null
          event_name: string | null
          id: number | null
          performance_date: string | null
          performance_date_time: string | null
          performance_start_time: string | null
          price_band_name: string | null
          record_created_at: string | null
          sales_id: string | null
          show_time: string | null
          sold_gross_value: number | null
          sold_tickets: number | null
          transaction_completed_at: string | null
          transaction_completed_date_time: string | null
          transaction_date: string | null
          transaction_dow: string | null
        }
        Insert: {
          atp?: number | null
          channel_name?: string | null
          comp_tickets?: number | null
          event_name?: string | null
          id?: number | null
          performance_date?: string | null
          performance_date_time?: string | null
          performance_start_time?: string | null
          price_band_name?: string | null
          record_created_at?: string | null
          sales_id?: string | null
          show_time?: string | null
          sold_gross_value?: number | null
          sold_tickets?: number | null
          transaction_completed_at?: string | null
          transaction_completed_date_time?: string | null
          transaction_date?: string | null
          transaction_dow?: string | null
        }
        Update: {
          atp?: number | null
          channel_name?: string | null
          comp_tickets?: number | null
          event_name?: string | null
          id?: number | null
          performance_date?: string | null
          performance_date_time?: string | null
          performance_start_time?: string | null
          price_band_name?: string | null
          record_created_at?: string | null
          sales_id?: string | null
          show_time?: string | null
          sold_gross_value?: number | null
          sold_tickets?: number | null
          transaction_completed_at?: string | null
          transaction_completed_date_time?: string | null
          transaction_date?: string | null
          transaction_dow?: string | null
        }
        Relationships: []
      }
      sales_yesterday: {
        Row: {
          atp: number | null
          channel_name: string | null
          comp_tickets: number | null
          event_name: string | null
          id: number | null
          performance_date: string | null
          performance_date_time: string | null
          performance_start_time: string | null
          price_band_name: string | null
          record_created_at: string | null
          sales_id: string | null
          show_time: string | null
          sold_gross_value: number | null
          sold_tickets: number | null
          transaction_completed_at: string | null
          transaction_completed_date_time: string | null
          transaction_date: string | null
          transaction_dow: string | null
        }
        Insert: {
          atp?: number | null
          channel_name?: string | null
          comp_tickets?: number | null
          event_name?: string | null
          id?: number | null
          performance_date?: string | null
          performance_date_time?: string | null
          performance_start_time?: string | null
          price_band_name?: string | null
          record_created_at?: string | null
          sales_id?: string | null
          show_time?: string | null
          sold_gross_value?: number | null
          sold_tickets?: number | null
          transaction_completed_at?: string | null
          transaction_completed_date_time?: string | null
          transaction_date?: string | null
          transaction_dow?: string | null
        }
        Update: {
          atp?: number | null
          channel_name?: string | null
          comp_tickets?: number | null
          event_name?: string | null
          id?: number | null
          performance_date?: string | null
          performance_date_time?: string | null
          performance_start_time?: string | null
          price_band_name?: string | null
          record_created_at?: string | null
          sales_id?: string | null
          show_time?: string | null
          sold_gross_value?: number | null
          sold_tickets?: number | null
          transaction_completed_at?: string | null
          transaction_completed_date_time?: string | null
          transaction_date?: string | null
          transaction_dow?: string | null
        }
        Relationships: []
      }
      subtotal_by_date_event: {
        Row: {
          average_ticket_price: number | null
          event_name: string | null
          total_comp_tickets: number | null
          total_gross_value: number | null
          total_tickets_sold: number | null
          transaction_date: string | null
        }
        Relationships: []
      }
      subtotal_by_event_date_showtime: {
        Row: {
          average_ticket_price: number | null
          event_name: string | null
          show_time: string | null
          total_comp_tickets: number | null
          total_gross_value: number | null
          total_tickets_sold: number | null
          transaction_date: string | null
        }
        Relationships: []
      }
      subtotal_by_event_date_time: {
        Row: {
          average_ticket_price: number | null
          event_name: string | null
          performance_start_time: string | null
          total_comp_tickets: number | null
          total_gross_value: number | null
          total_tickets_sold: number | null
          transaction_date: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      get_shows_by_event_name: {
        Args: { event_name_param: string }
        Returns: {
          event_name: string
          show_id: string
          show_time: string
          ticket_qty_available: number | null
          venue_name: string | null
          venue_total_capacity: number | null
        }[]
        SetofOptions: {
          from: '*'
          to: 'shows'
          isOneToOne: false
          isSetofReturn: true
        }
      }
      upsert_missing_shows: { Args: never; Returns: undefined }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, 'public'>]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema['Tables'] &
        DefaultSchema['Views'])
    ? (DefaultSchema['Tables'] &
        DefaultSchema['Views'])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema['Tables']
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema['Tables']
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema['Enums']
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums']
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums'][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema['Enums']
    ? DefaultSchema['Enums'][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema['CompositeTypes']
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes']
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes'][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema['CompositeTypes']
    ? DefaultSchema['CompositeTypes'][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  dbce_sales: {
    Enums: {},
  },
} as const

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
    PostgrestVersion: "12.2.12 (cd3cf9e)"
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
      booking_window_distribution: {
        Row: {
          days_out: number | null
          days_out_bucket: string | null
          event_name: string | null
          gross_value: number | null
          performance_date: string | null
          show_time: string | null
          tickets_sold: number | null
          transaction_date: string | null
        }
        Relationships: []
      }
      channel_mix_by_event_date: {
        Row: {
          average_ticket_price: number | null
          channel_name: string | null
          comp_tickets: number | null
          event_name: string | null
          gross_value: number | null
          tickets_sold: number | null
          transaction_date: string | null
        }
        Relationships: []
      }
      channel_quality_metrics: {
        Row: {
          average_ticket_price: number | null
          channel_name: string | null
          comp_tickets: number | null
          event_name: string | null
          gross_share_percent: number | null
          gross_value: number | null
          tickets_share_percent: number | null
          tickets_sold: number | null
          total_gross_value: number | null
          total_tickets_sold: number | null
        }
        Relationships: []
      }
      event_booking_window_funnel: {
        Row: {
          days_out_bucket: string | null
          event_name: string | null
          gross_share_percent: number | null
          gross_value: number | null
          tickets_share_percent: number | null
          tickets_sold: number | null
          total_gross_value: number | null
          total_tickets_sold: number | null
        }
        Relationships: []
      }
      event_daily_kpis: {
        Row: {
          average_ticket_price: number | null
          comp_tickets: number | null
          cumulative_gross_value: number | null
          cumulative_tickets_sold: number | null
          event_name: string | null
          gross_value: number | null
          tickets_sold: number | null
          transaction_date: string | null
        }
        Relationships: []
      }
      event_daily_trend_breaks: {
        Row: {
          event_name: string | null
          gross_is_anomaly: boolean | null
          gross_value: number | null
          gross_z_score: number | null
          rolling_7d_gross_avg: number | null
          rolling_7d_gross_stddev: number | null
          rolling_7d_tickets_avg: number | null
          rolling_7d_tickets_stddev: number | null
          tickets_is_anomaly: boolean | null
          tickets_sold: number | null
          tickets_z_score: number | null
          transaction_date: string | null
        }
        Relationships: []
      }
      event_dow_sales_patterns: {
        Row: {
          average_ticket_price: number | null
          comp_tickets: number | null
          event_name: string | null
          gross_share_percent: number | null
          gross_value: number | null
          tickets_share_percent: number | null
          tickets_sold: number | null
          total_gross_value: number | null
          total_tickets_sold: number | null
          transaction_dow: string | null
        }
        Relationships: []
      }
      event_forecasting_inputs: {
        Row: {
          avg_daily_gross: number | null
          avg_daily_tickets: number | null
          event_name: string | null
          gross_value: number | null
          gross_velocity_index: number | null
          rolling_28d_gross: number | null
          rolling_28d_tickets: number | null
          rolling_7d_gross: number | null
          rolling_7d_tickets: number | null
          tickets_sold: number | null
          tickets_velocity_index: number | null
          transaction_date: string | null
        }
        Relationships: []
      }
      event_lifetime_totals: {
        Row: {
          average_ticket_price: number | null
          event_name: string | null
          first_performance_date: string | null
          last_performance_date: string | null
          total_comp_tickets: number | null
          total_gross_value: number | null
          total_tickets_all: number | null
          total_tickets_sold: number | null
        }
        Relationships: []
      }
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
      event_view__: {
        Row: {
          event_name: string | null
          show_id: string | null
          show_time: string | null
          ticket_qty_available: number | null
          venue_name: string | null
          venue_total_capacity: number | null
        }
        Insert: {
          event_name?: string | null
          show_id?: string | null
          show_time?: string | null
          ticket_qty_available?: number | null
          venue_name?: string | null
          venue_total_capacity?: number | null
        }
        Update: {
          event_name?: string | null
          show_id?: string | null
          show_time?: string | null
          ticket_qty_available?: number | null
          venue_name?: string | null
          venue_total_capacity?: number | null
        }
        Relationships: []
      }
      event_view__w_: {
        Row: {
          event_name: string | null
          show_id: string | null
          show_time: string | null
          ticket_qty_available: number | null
          venue_name: string | null
          venue_total_capacity: number | null
        }
        Insert: {
          event_name?: string | null
          show_id?: string | null
          show_time?: string | null
          ticket_qty_available?: number | null
          venue_name?: string | null
          venue_total_capacity?: number | null
        }
        Update: {
          event_name?: string | null
          show_id?: string | null
          show_time?: string | null
          ticket_qty_available?: number | null
          venue_name?: string | null
          venue_total_capacity?: number | null
        }
        Relationships: []
      }
      heatmap_price_band_by_performance_week: {
        Row: {
          comp_tickets: number | null
          event_name: string | null
          gross_value: number | null
          performance_week: number | null
          price_band_name: string | null
          tickets_sold: number | null
        }
        Relationships: []
      }
      heatmap_sales_by_week_and_dow: {
        Row: {
          comp_tickets: number | null
          event_name: string | null
          gross_value: number | null
          performance_dow: string | null
          performance_week: number | null
          tickets_sold: number | null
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
      performance_occupancy_by_event_date_showtime: {
        Row: {
          comp_tickets: number | null
          event_name: string | null
          gross_value: number | null
          occupancy_percent: number | null
          performance_capacity: number | null
          performance_date: string | null
          show_time: string | null
          tickets_sold: number | null
          total_tickets: number | null
          venue_name: string | null
          venue_total_capacity: number | null
        }
        Relationships: []
      }
      performance_occupancy_by_showtime: {
        Row: {
          comp_tickets: number | null
          event_name: string | null
          gross_value: number | null
          occupancy_percent: number | null
          performance_capacity: number | null
          performance_date: string | null
          show_time: string | null
          tickets_sold: number | null
          total_tickets: number | null
          venue_name: string | null
          venue_total_capacity: number | null
        }
        Relationships: []
      }
      price_band_booking_window: {
        Row: {
          average_ticket_price: number | null
          comp_tickets: number | null
          days_out: number | null
          days_out_bucket: string | null
          event_name: string | null
          gross_value: number | null
          performance_date: string | null
          price_band_name: string | null
          show_time: string | null
          tickets_sold: number | null
          transaction_date: string | null
        }
        Relationships: []
      }
      price_band_elasticity_summary: {
        Row: {
          days_out_bucket: string | null
          event_name: string | null
          gross_value: number | null
          price_band_name: string | null
          tickets_sold: number | null
        }
        Relationships: []
      }
      price_band_mix_by_event_date_showtime: {
        Row: {
          average_ticket_price: number | null
          comp_tickets: number | null
          event_name: string | null
          gross_value: number | null
          performance_date: string | null
          price_band_name: string | null
          show_time: string | null
          tickets_sold: number | null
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
      showtime_patterns: {
        Row: {
          average_occupancy_percent: number | null
          average_ticket_price: number | null
          comp_tickets: number | null
          event_name: string | null
          gross_value: number | null
          performance_capacity: number | null
          performance_count: number | null
          show_time: string | null
          tickets_sold: number | null
          total_tickets: number | null
          venue_name: string | null
          venue_total_capacity: number | null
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
      weighted_atp_by_days_out: {
        Row: {
          days_out_bucket: string | null
          event_name: string | null
          gross_value: number | null
          tickets_sold: number | null
          weighted_atp: number | null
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
          from: "*"
          to: "shows"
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
  dbce_sales: {
    Enums: {},
  },
} as const

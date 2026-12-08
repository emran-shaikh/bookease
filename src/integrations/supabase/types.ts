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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      blocked_slots: {
        Row: {
          court_id: string
          created_at: string
          date: string
          end_time: string
          guest_email: string | null
          guest_name: string | null
          guest_phone: string | null
          id: string
          reason: string | null
          start_time: string
        }
        ComputedFields: never
        Insert: {
          court_id: string
          created_at?: string
          date: string
          end_time: string
          guest_email?: string | null
          guest_name?: string | null
          guest_phone?: string | null
          id?: string
          reason?: string | null
          start_time: string
        }
        Update: {
          court_id?: string
          created_at?: string
          date?: string
          end_time?: string
          guest_email?: string | null
          guest_name?: string | null
          guest_phone?: string | null
          id?: string
          reason?: string | null
          start_time?: string
        }
        Relationships: [
          {
            foreignKeyName: "blocked_slots_court_id_fkey"
            columns: ["court_id"]
            isOneToOne: false
            referencedRelation: "courts"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_email_log: {
        Row: {
          booking_id: string
          created_at: string
          kind: string
        }
        ComputedFields: never
        Insert: {
          booking_id: string
          created_at?: string
          kind: string
        }
        Update: {
          booking_id?: string
          created_at?: string
          kind?: string
        }
        Relationships: []
      }
      bookings: {
        Row: {
          booking_date: string
          court_id: string
          created_at: string
          end_time: string
          id: string
          notes: string | null
          payment_intent_id: string | null
          payment_screenshot: string | null
          payment_status: Database["public"]["Enums"]["payment_status"]
          source_updated_at: string
          source_updated_by: string
          start_time: string
          status: Database["public"]["Enums"]["booking_status"]
          total_price: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          booking_date: string
          court_id: string
          created_at?: string
          end_time: string
          id?: string
          notes?: string | null
          payment_intent_id?: string | null
          payment_screenshot?: string | null
          payment_status?: Database["public"]["Enums"]["payment_status"]
          source_updated_at?: string
          source_updated_by?: string
          start_time: string
          status?: Database["public"]["Enums"]["booking_status"]
          total_price: number
          updated_at?: string
          user_id: string
        }
        Update: {
          booking_date?: string
          court_id?: string
          created_at?: string
          end_time?: string
          id?: string
          notes?: string | null
          payment_intent_id?: string | null
          payment_screenshot?: string | null
          payment_status?: Database["public"]["Enums"]["payment_status"]
          source_updated_at?: string
          source_updated_by?: string
          start_time?: string
          status?: Database["public"]["Enums"]["booking_status"]
          total_price?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bookings_court_id_fkey"
            columns: ["court_id"]
            isOneToOne: false
            referencedRelation: "courts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "owner_customer_contacts"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "bookings_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      courts: {
        Row: {
          address: string | null
          amenities: string[] | null
          base_price: number
          city: string | null
          closing_time: string | null
          closing_time_override: string | null
          court_specific_amenities: string[] | null
          court_specific_images: string[] | null
          created_at: string
          description: string | null
          id: string
          images: string[] | null
          is_active: boolean
          latitude: number | null
          location: string | null
          longitude: number | null
          name: string
          opening_time: string | null
          opening_time_override: string | null
          owner_id: string
          slug: string
          sport_type: string
          state: string | null
          status: Database["public"]["Enums"]["court_status"]
          updated_at: string
          venue_id: string | null
          zip_code: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          amenities?: string[] | null
          base_price: number
          city?: string | null
          closing_time?: string | null
          closing_time_override?: string | null
          court_specific_amenities?: string[] | null
          court_specific_images?: string[] | null
          created_at?: string
          description?: string | null
          id?: string
          images?: string[] | null
          is_active?: boolean
          latitude?: number | null
          location?: string | null
          longitude?: number | null
          name: string
          opening_time?: string | null
          opening_time_override?: string | null
          owner_id: string
          slug: string
          sport_type: string
          state?: string | null
          status?: Database["public"]["Enums"]["court_status"]
          updated_at?: string
          venue_id?: string | null
          zip_code?: string | null
        }
        Update: {
          address?: string | null
          amenities?: string[] | null
          base_price?: number
          city?: string | null
          closing_time?: string | null
          closing_time_override?: string | null
          court_specific_amenities?: string[] | null
          court_specific_images?: string[] | null
          created_at?: string
          description?: string | null
          id?: string
          images?: string[] | null
          is_active?: boolean
          latitude?: number | null
          location?: string | null
          longitude?: number | null
          name?: string
          opening_time?: string | null
          opening_time_override?: string | null
          owner_id?: string
          slug?: string
          sport_type?: string
          state?: string | null
          status?: Database["public"]["Enums"]["court_status"]
          updated_at?: string
          venue_id?: string | null
          zip_code?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "courts_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "owner_customer_contacts"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "courts_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courts_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      favorites: {
        Row: {
          court_id: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          court_id: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          court_id?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "favorites_court_id_fkey"
            columns: ["court_id"]
            isOneToOne: false
            referencedRelation: "courts"
            referencedColumns: ["id"]
          },
        ]
      }
      holidays: {
        Row: {
          created_at: string
          date: string
          id: string
          is_active: boolean
          name: string
          price_multiplier: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date: string
          id?: string
          is_active?: boolean
          name: string
          price_multiplier?: number
        }
        Update: {
          created_at?: string
          date?: string
          id?: string
          is_active?: boolean
          name?: string
          price_multiplier?: number
        }
        Relationships: []
      }
      internal_config: {
        Row: {
          key: string
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          value: string
        }
        Update: {
          key?: string
          value?: string
        }
        Relationships: []
      }
      match_action_events: {
        Row: {
          action: string
          created_at: string
          event_at: string
          id: string
          is_suspicious: boolean
          metadata: NonNullable<Json>
          post_id: string
          suspicion_reason: string | null
          updated_at: string
          user_id: string
          window_action_count: number | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          event_at?: string
          id?: string
          is_suspicious?: boolean
          metadata?: NonNullable<Json>
          post_id: string
          suspicion_reason?: string | null
          updated_at?: string
          user_id: string
          window_action_count?: number | null
        }
        Update: {
          action?: string
          created_at?: string
          event_at?: string
          id?: string
          is_suspicious?: boolean
          metadata?: NonNullable<Json>
          post_id?: string
          suspicion_reason?: string | null
          updated_at?: string
          user_id?: string
          window_action_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "match_action_events_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "match_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      match_guest_contacts: {
        Row: {
          booking_id: string
          contact_user_id: string | null
          created_at: string
          decided_at: string | null
          decided_by: string | null
          guest_name: string | null
          guest_note: string | null
          guest_phone: string
          host_user_id: string
          id: string
          owner_id: string
          post_id: string
          status: Database["public"]["Enums"]["match_guest_contact_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          booking_id: string
          contact_user_id?: string | null
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          guest_name?: string | null
          guest_note?: string | null
          guest_phone: string
          host_user_id: string
          id?: string
          owner_id: string
          post_id: string
          status?: Database["public"]["Enums"]["match_guest_contact_status"]
          updated_at?: string
        }
        Update: {
          booking_id?: string
          contact_user_id?: string | null
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          guest_name?: string | null
          guest_note?: string | null
          guest_phone?: string
          host_user_id?: string
          id?: string
          owner_id?: string
          post_id?: string
          status?: Database["public"]["Enums"]["match_guest_contact_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "match_guest_contacts_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_guest_contacts_contact_user_id_fkey"
            columns: ["contact_user_id"]
            isOneToOne: false
            referencedRelation: "owner_customer_contacts"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "match_guest_contacts_contact_user_id_fkey"
            columns: ["contact_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_guest_contacts_decided_by_fkey"
            columns: ["decided_by"]
            isOneToOne: false
            referencedRelation: "owner_customer_contacts"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "match_guest_contacts_decided_by_fkey"
            columns: ["decided_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_guest_contacts_host_user_id_fkey"
            columns: ["host_user_id"]
            isOneToOne: false
            referencedRelation: "owner_customer_contacts"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "match_guest_contacts_host_user_id_fkey"
            columns: ["host_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_guest_contacts_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "owner_customer_contacts"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "match_guest_contacts_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_guest_contacts_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "match_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      match_participants: {
        Row: {
          cancelled_at: string | null
          created_at: string
          id: string
          joined_at: string
          post_id: string
          status: Database["public"]["Enums"]["match_participant_status"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancelled_at?: string | null
          created_at?: string
          id?: string
          joined_at?: string
          post_id: string
          status?: Database["public"]["Enums"]["match_participant_status"]
          updated_at?: string
          user_id: string
        }
        Update: {
          cancelled_at?: string | null
          created_at?: string
          id?: string
          joined_at?: string
          post_id?: string
          status?: Database["public"]["Enums"]["match_participant_status"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "match_participants_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "match_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_participants_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "owner_customer_contacts"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "match_participants_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      match_posts: {
        Row: {
          booking_id: string
          city: string | null
          court_id: string
          created_at: string
          end_time: string
          host_display_name: string | null
          host_user_id: string
          id: string
          joined_players: number
          match_date: string
          needed_players: number
          notes: string | null
          owner_id: string
          skill_level: string | null
          sport_type: string
          start_time: string
          status: Database["public"]["Enums"]["match_post_status"]
          updated_at: string
          venue_id: string | null
        }
        ComputedFields: never
        Insert: {
          booking_id: string
          city?: string | null
          court_id: string
          created_at?: string
          end_time: string
          host_display_name?: string | null
          host_user_id: string
          id?: string
          joined_players?: number
          match_date: string
          needed_players: number
          notes?: string | null
          owner_id: string
          skill_level?: string | null
          sport_type: string
          start_time: string
          status?: Database["public"]["Enums"]["match_post_status"]
          updated_at?: string
          venue_id?: string | null
        }
        Update: {
          booking_id?: string
          city?: string | null
          court_id?: string
          created_at?: string
          end_time?: string
          host_display_name?: string | null
          host_user_id?: string
          id?: string
          joined_players?: number
          match_date?: string
          needed_players?: number
          notes?: string | null
          owner_id?: string
          skill_level?: string | null
          sport_type?: string
          start_time?: string
          status?: Database["public"]["Enums"]["match_post_status"]
          updated_at?: string
          venue_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "match_posts_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: true
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_posts_court_id_fkey"
            columns: ["court_id"]
            isOneToOne: false
            referencedRelation: "courts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_posts_host_user_id_fkey"
            columns: ["host_user_id"]
            isOneToOne: false
            referencedRelation: "owner_customer_contacts"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "match_posts_host_user_id_fkey"
            columns: ["host_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_posts_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "owner_customer_contacts"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "match_posts_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_posts_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          created_at: string
          id: string
          message: string
          read: boolean
          related_court_id: string | null
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message: string
          read?: boolean
          related_court_id?: string | null
          title: string
          type?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          read?: boolean
          related_court_id?: string | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_related_court_id_fkey"
            columns: ["related_court_id"]
            isOneToOne: false
            referencedRelation: "courts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "owner_customer_contacts"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      owner_payment_settings: {
        Row: {
          account_number: string | null
          account_title: string | null
          bank_name: string | null
          created_at: string
          n8n_webhook_url: string | null
          owner_id: string
          updated_at: string
          whatsapp_number: string | null
        }
        ComputedFields: never
        Insert: {
          account_number?: string | null
          account_title?: string | null
          bank_name?: string | null
          created_at?: string
          n8n_webhook_url?: string | null
          owner_id: string
          updated_at?: string
          whatsapp_number?: string | null
        }
        Update: {
          account_number?: string | null
          account_title?: string | null
          bank_name?: string | null
          created_at?: string
          n8n_webhook_url?: string | null
          owner_id?: string
          updated_at?: string
          whatsapp_number?: string | null
        }
        Relationships: []
      }
      player_reliability: {
        Row: {
          attended_count: number
          created_at: string
          joined_count: number
          last_event_at: string | null
          late_cancel_count: number
          no_show_count: number
          score: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attended_count?: number
          created_at?: string
          joined_count?: number
          last_event_at?: string | null
          late_cancel_count?: number
          no_show_count?: number
          score?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          attended_count?: number
          created_at?: string
          joined_count?: number
          last_event_at?: string | null
          late_cancel_count?: number
          no_show_count?: number
          score?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "player_reliability_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "owner_customer_contacts"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "player_reliability_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      pricing_rules: {
        Row: {
          court_id: string
          created_at: string
          days_of_week: number[] | null
          end_time: string | null
          fixed_price: number | null
          id: string
          is_active: boolean
          price_multiplier: number
          rule_type: string
          specific_date: string | null
          start_time: string | null
        }
        ComputedFields: never
        Insert: {
          court_id: string
          created_at?: string
          days_of_week?: number[] | null
          end_time?: string | null
          fixed_price?: number | null
          id?: string
          is_active?: boolean
          price_multiplier?: number
          rule_type: string
          specific_date?: string | null
          start_time?: string | null
        }
        Update: {
          court_id?: string
          created_at?: string
          days_of_week?: number[] | null
          end_time?: string | null
          fixed_price?: number | null
          id?: string
          is_active?: boolean
          price_multiplier?: number
          rule_type?: string
          specific_date?: string | null
          start_time?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pricing_rules_court_id_fkey"
            columns: ["court_id"]
            isOneToOne: false
            referencedRelation: "courts"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          account_number: string | null
          account_title: string | null
          avatar_url: string | null
          bank_name: string | null
          city: string | null
          created_at: string
          email: string
          full_name: string | null
          id: string
          n8n_webhook_url: string | null
          phone: string | null
          updated_at: string
          whatsapp_number: string | null
        }
        ComputedFields: never
        Insert: {
          account_number?: string | null
          account_title?: string | null
          avatar_url?: string | null
          bank_name?: string | null
          city?: string | null
          created_at?: string
          email: string
          full_name?: string | null
          id: string
          n8n_webhook_url?: string | null
          phone?: string | null
          updated_at?: string
          whatsapp_number?: string | null
        }
        Update: {
          account_number?: string | null
          account_title?: string | null
          avatar_url?: string | null
          bank_name?: string | null
          city?: string | null
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
          n8n_webhook_url?: string | null
          phone?: string | null
          updated_at?: string
          whatsapp_number?: string | null
        }
        Relationships: []
      }
      reviews: {
        Row: {
          booking_id: string | null
          comment: string | null
          court_id: string
          created_at: string
          id: string
          images: string[] | null
          rating: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          booking_id?: string | null
          comment?: string | null
          court_id: string
          created_at?: string
          id?: string
          images?: string[] | null
          rating: number
          updated_at?: string
          user_id: string
        }
        Update: {
          booking_id?: string | null
          comment?: string | null
          court_id?: string
          created_at?: string
          id?: string
          images?: string[] | null
          rating?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reviews_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: true
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_court_id_fkey"
            columns: ["court_id"]
            isOneToOne: false
            referencedRelation: "courts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "owner_customer_contacts"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "reviews_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      sheet_booking_links: {
        Row: {
          booking_id: string
          created_at: string
          id: string
          integration_id: string
          is_deleted: boolean
          last_seen_at: string | null
          row_hash: string | null
          sheet_row_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          booking_id: string
          created_at?: string
          id?: string
          integration_id: string
          is_deleted?: boolean
          last_seen_at?: string | null
          row_hash?: string | null
          sheet_row_key: string
          updated_at?: string
        }
        Update: {
          booking_id?: string
          created_at?: string
          id?: string
          integration_id?: string
          is_deleted?: boolean
          last_seen_at?: string | null
          row_hash?: string | null
          sheet_row_key?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sheet_booking_links_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sheet_booking_links_integration_id_fkey"
            columns: ["integration_id"]
            isOneToOne: false
            referencedRelation: "sheet_integrations"
            referencedColumns: ["id"]
          },
        ]
      }
      sheet_integrations: {
        Row: {
          auto_sync_enabled: boolean
          created_at: string
          id: string
          is_active: boolean
          last_pull_at: string | null
          last_push_at: string | null
          last_synced_at: string | null
          owner_id: string
          platform: string
          sheet_id: string | null
          sheet_name: string | null
          sheet_url: string
          sync_cursor: string | null
          sync_error: string | null
          sync_status: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auto_sync_enabled?: boolean
          created_at?: string
          id?: string
          is_active?: boolean
          last_pull_at?: string | null
          last_push_at?: string | null
          last_synced_at?: string | null
          owner_id: string
          platform?: string
          sheet_id?: string | null
          sheet_name?: string | null
          sheet_url: string
          sync_cursor?: string | null
          sync_error?: string | null
          sync_status?: string | null
          updated_at?: string
        }
        Update: {
          auto_sync_enabled?: boolean
          created_at?: string
          id?: string
          is_active?: boolean
          last_pull_at?: string | null
          last_push_at?: string | null
          last_synced_at?: string | null
          owner_id?: string
          platform?: string
          sheet_id?: string | null
          sheet_name?: string | null
          sheet_url?: string
          sync_cursor?: string | null
          sync_error?: string | null
          sync_status?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      sheet_sync_logs: {
        Row: {
          completed_at: string | null
          direction: string
          error_details: string | null
          id: string
          integration_id: string
          records_cancelled: number
          records_conflicted: number
          records_created: number
          records_failed: number | null
          records_skipped: number
          records_synced: number | null
          records_updated: number
          run_type: string
          started_at: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          direction: string
          error_details?: string | null
          id?: string
          integration_id: string
          records_cancelled?: number
          records_conflicted?: number
          records_created?: number
          records_failed?: number | null
          records_skipped?: number
          records_synced?: number | null
          records_updated?: number
          run_type?: string
          started_at?: string
        }
        Update: {
          completed_at?: string | null
          direction?: string
          error_details?: string | null
          id?: string
          integration_id?: string
          records_cancelled?: number
          records_conflicted?: number
          records_created?: number
          records_failed?: number | null
          records_skipped?: number
          records_synced?: number | null
          records_updated?: number
          run_type?: string
          started_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sheet_sync_logs_integration_id_fkey"
            columns: ["integration_id"]
            isOneToOne: false
            referencedRelation: "sheet_integrations"
            referencedColumns: ["id"]
          },
        ]
      }
      slot_locks: {
        Row: {
          booking_date: string
          court_id: string
          created_at: string
          end_time: string
          expires_at: string
          id: string
          locked_at: string
          start_time: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          booking_date: string
          court_id: string
          created_at?: string
          end_time: string
          expires_at?: string
          id?: string
          locked_at?: string
          start_time: string
          user_id: string
        }
        Update: {
          booking_date?: string
          court_id?: string
          created_at?: string
          end_time?: string
          expires_at?: string
          id?: string
          locked_at?: string
          start_time?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "slot_locks_court_id_fkey"
            columns: ["court_id"]
            isOneToOne: false
            referencedRelation: "courts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "slot_locks_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "owner_customer_contacts"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "slot_locks_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "owner_customer_contacts"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "user_roles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      venues: {
        Row: {
          address: string
          amenities: string[] | null
          city: string
          contact_email: string | null
          contact_phone: string | null
          created_at: string
          default_closing_time: string | null
          default_opening_time: string | null
          description: string | null
          id: string
          images: string[] | null
          is_active: boolean
          latitude: number | null
          location: string
          longitude: number | null
          name: string
          owner_id: string
          slug: string
          state: string
          status: Database["public"]["Enums"]["court_status"]
          updated_at: string
          zip_code: string
        }
        ComputedFields: never
        Insert: {
          address: string
          amenities?: string[] | null
          city: string
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          default_closing_time?: string | null
          default_opening_time?: string | null
          description?: string | null
          id?: string
          images?: string[] | null
          is_active?: boolean
          latitude?: number | null
          location: string
          longitude?: number | null
          name: string
          owner_id: string
          slug: string
          state: string
          status?: Database["public"]["Enums"]["court_status"]
          updated_at?: string
          zip_code: string
        }
        Update: {
          address?: string
          amenities?: string[] | null
          city?: string
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          default_closing_time?: string | null
          default_opening_time?: string | null
          description?: string | null
          id?: string
          images?: string[] | null
          is_active?: boolean
          latitude?: number | null
          location?: string
          longitude?: number | null
          name?: string
          owner_id?: string
          slug?: string
          state?: string
          status?: Database["public"]["Enums"]["court_status"]
          updated_at?: string
          zip_code?: string
        }
        Relationships: []
      }
      whatsapp_sessions: {
        Row: {
          conversation_state: NonNullable<Json>
          created_at: string
          id: string
          last_message_at: string
          phone_number: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          conversation_state?: NonNullable<Json>
          created_at?: string
          id?: string
          last_message_at?: string
          phone_number: string
          user_id?: string | null
        }
        Update: {
          conversation_state?: NonNullable<Json>
          created_at?: string
          id?: string
          last_message_at?: string
          phone_number?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_sessions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "owner_customer_contacts"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "whatsapp_sessions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      blocked_slots_public: {
        Row: {
          court_id: string | null
          created_at: string | null
          date: string | null
          end_time: string | null
          id: string | null
          reason: string | null
          start_time: string | null
        }
        ComputedFields: never
        Insert: {
          court_id?: string | null
          created_at?: string | null
          date?: string | null
          end_time?: string | null
          id?: string | null
          reason?: string | null
          start_time?: string | null
        }
        Update: {
          court_id?: string | null
          created_at?: string | null
          date?: string | null
          end_time?: string | null
          id?: string | null
          reason?: string | null
          start_time?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "blocked_slots_court_id_fkey"
            columns: ["court_id"]
            isOneToOne: false
            referencedRelation: "courts"
            referencedColumns: ["id"]
          },
        ]
      }
      owner_customer_contacts: {
        Row: {
          customer_id: string | null
          email: string | null
          full_name: string | null
          owner_id: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "courts_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "owner_customer_contacts"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "courts_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      owner_payment_public: {
        Row: {
          account_number: string | null
          account_title: string | null
          bank_name: string | null
          owner_id: string | null
          whatsapp_number: string | null
        }
        ComputedFields: never
        Insert: {
          account_number?: string | null
          account_title?: string | null
          bank_name?: string | null
          owner_id?: string | null
          whatsapp_number?: string | null
        }
        Update: {
          account_number?: string | null
          account_title?: string | null
          bank_name?: string | null
          owner_id?: string | null
          whatsapp_number?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      cleanup_expired_slot_locks: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      close_expired_match_posts: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      create_match_post_from_booking: {
        Args: {
          _booking_id: string
          _host_user_id: string
          _needed_players: number
          _notes?: string
          _skill_level?: string
        }
        Returns: {
          booking_id: string
          city: string | null
          court_id: string
          created_at: string
          end_time: string
          host_display_name: string | null
          host_user_id: string
          id: string
          joined_players: number
          match_date: string
          needed_players: number
          notes: string | null
          owner_id: string
          skill_level: string | null
          sport_type: string
          start_time: string
          status: Database["public"]["Enums"]["match_post_status"]
          updated_at: string
          venue_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "match_posts"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      generate_court_slug: {
        Args: { court_id: string; court_name: string }
        Returns: string
      }
      generate_venue_slug: {
        Args: { venue_id: string; venue_name: string }
        Returns: string
      }
      get_court_booking_count: { Args: { court_uuid: string }; Returns: number }
      get_hosted_match_participants: {
        Args: { _post_ids: string[] }
        Returns: {
          email: string
          full_name: string
          id: string
          joined_at: string
          phone: string
          post_id: string
          status: Database["public"]["Enums"]["match_participant_status"]
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      join_match_post: {
        Args: { _post_id: string; _user_id: string }
        Returns: {
          booking_id: string
          city: string | null
          court_id: string
          created_at: string
          end_time: string
          host_display_name: string | null
          host_user_id: string
          id: string
          joined_players: number
          match_date: string
          needed_players: number
          notes: string | null
          owner_id: string
          skill_level: string | null
          sport_type: string
          start_time: string
          status: Database["public"]["Enums"]["match_post_status"]
          updated_at: string
          venue_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "match_posts"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      leave_match_post: {
        Args: { _post_id: string; _user_id: string }
        Returns: {
          booking_id: string
          city: string | null
          court_id: string
          created_at: string
          end_time: string
          host_display_name: string | null
          host_user_id: string
          id: string
          joined_players: number
          match_date: string
          needed_players: number
          notes: string | null
          owner_id: string
          skill_level: string | null
          sport_type: string
          start_time: string
          status: Database["public"]["Enums"]["match_post_status"]
          updated_at: string
          venue_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "match_posts"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      request_guest_match_contact: {
        Args: {
          _contact_user_id?: string
          _guest_name: string
          _guest_note?: string
          _guest_phone: string
          _post_id: string
        }
        Returns: string
      }
      update_guest_match_contact_status: {
        Args: {
          _actor_user_id: string
          _contact_id: string
          _status: Database["public"]["Enums"]["match_guest_contact_status"]
        }
        Returns: {
          booking_id: string
          contact_user_id: string | null
          created_at: string
          decided_at: string | null
          decided_by: string | null
          guest_name: string | null
          guest_note: string | null
          guest_phone: string
          host_user_id: string
          id: string
          owner_id: string
          post_id: string
          status: Database["public"]["Enums"]["match_guest_contact_status"]
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "match_guest_contacts"
          isOneToOne: true
          isSetofReturn: false
        }
      }
    }
    Enums: {
      app_role: "admin" | "court_owner" | "customer"
      booking_status: "pending" | "confirmed" | "cancelled" | "completed"
      court_status: "pending" | "approved" | "rejected"
      match_guest_contact_status: "pending" | "accepted" | "rejected"
      match_participant_status: "joined" | "cancelled" | "attended" | "no_show"
      match_post_status: "open" | "full" | "cancelled" | "completed"
      payment_status: "pending" | "succeeded" | "failed" | "refunded"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      app_role: ["admin", "court_owner", "customer"],
      booking_status: ["pending", "confirmed", "cancelled", "completed"],
      court_status: ["pending", "approved", "rejected"],
      match_guest_contact_status: ["pending", "accepted", "rejected"],
      match_participant_status: ["joined", "cancelled", "attended", "no_show"],
      match_post_status: ["open", "full", "cancelled", "completed"],
      payment_status: ["pending", "succeeded", "failed", "refunded"],
    },
  },
} as const

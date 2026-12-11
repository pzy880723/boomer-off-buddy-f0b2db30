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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      aigc_sso_tickets: {
        Row: {
          consumed_at: string | null
          created_at: string
          expires_at: string
          id: string
          ip: string | null
          token_hash: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          consumed_at?: string | null
          created_at?: string
          expires_at: string
          id?: string
          ip?: string | null
          token_hash: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          consumed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          ip?: string | null
          token_hash?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      app_settings: {
        Row: {
          key: string
          updated_at: string
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value: NonNullable<Json>
        }
        Update: {
          key?: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      auth_phone_otp: {
        Row: {
          attempts: number
          code_hash: string
          consumed_at: string | null
          created_at: string
          expires_at: string
          id: string
          ip: string | null
          phone: string
          purpose: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          code_hash: string
          consumed_at?: string | null
          created_at?: string
          expires_at: string
          id?: string
          ip?: string | null
          phone: string
          purpose?: string
          user_agent?: string | null
        }
        Update: {
          attempts?: number
          code_hash?: string
          consumed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          ip?: string | null
          phone?: string
          purpose?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      channel_sync_outbox: {
        Row: {
          action: string
          attempts: number
          channel: string
          channel_listing_id: string | null
          claimed_at: string | null
          completed_at: string | null
          created_at: string
          dedupe_key: string
          id: string
          inventory_version: number
          last_error: string | null
          lease_expires_at: string | null
          max_attempts: number
          next_run_at: string
          priority: number
          request_payload: NonNullable<Json>
          response_preview: string | null
          shop_id: string | null
          sku_id: string
          status: string
          target_stock: number | null
          trace_id: string | null
          updated_at: string
          worker_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          attempts?: number
          channel: string
          channel_listing_id?: string | null
          claimed_at?: string | null
          completed_at?: string | null
          created_at?: string
          dedupe_key: string
          id?: string
          inventory_version?: number
          last_error?: string | null
          lease_expires_at?: string | null
          max_attempts?: number
          next_run_at?: string
          priority?: number
          request_payload?: NonNullable<Json>
          response_preview?: string | null
          shop_id?: string | null
          sku_id: string
          status?: string
          target_stock?: number | null
          trace_id?: string | null
          updated_at?: string
          worker_id?: string | null
        }
        Update: {
          action?: string
          attempts?: number
          channel?: string
          channel_listing_id?: string | null
          claimed_at?: string | null
          completed_at?: string | null
          created_at?: string
          dedupe_key?: string
          id?: string
          inventory_version?: number
          last_error?: string | null
          lease_expires_at?: string | null
          max_attempts?: number
          next_run_at?: string
          priority?: number
          request_payload?: NonNullable<Json>
          response_preview?: string | null
          shop_id?: string | null
          sku_id?: string
          status?: string
          target_stock?: number | null
          trace_id?: string | null
          updated_at?: string
          worker_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "channel_sync_outbox_channel_listing_id_fkey"
            columns: ["channel_listing_id"]
            isOneToOne: false
            referencedRelation: "sku_channel_listings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "channel_sync_outbox_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_after_sales: {
        Row: {
          after_sale_no: string
          approved_amount: number | null
          assigned_to: string | null
          closed_at: string | null
          created_at: string
          evidence_urls: NonNullable<Json>
          id: string
          inspected_at: string | null
          location_id: string
          order_id: string
          order_item_id: string
          reason_code: string
          reason_text: string | null
          received_at: string | null
          refund_requested_at: string | null
          refunded_at: string | null
          rejection_reason: string | null
          requested_amount: number
          requested_at: string
          return_carrier: string | null
          return_tracking_no: string | null
          reviewed_at: string | null
          status: string
          store_note: string | null
          type: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          after_sale_no?: string
          approved_amount?: number | null
          assigned_to?: string | null
          closed_at?: string | null
          created_at?: string
          evidence_urls?: NonNullable<Json>
          id?: string
          inspected_at?: string | null
          location_id: string
          order_id: string
          order_item_id: string
          reason_code: string
          reason_text?: string | null
          received_at?: string | null
          refund_requested_at?: string | null
          refunded_at?: string | null
          rejection_reason?: string | null
          requested_amount: number
          requested_at?: string
          return_carrier?: string | null
          return_tracking_no?: string | null
          reviewed_at?: string | null
          status?: string
          store_note?: string | null
          type: string
          updated_at?: string
          user_id: string
        }
        Update: {
          after_sale_no?: string
          approved_amount?: number | null
          assigned_to?: string | null
          closed_at?: string | null
          created_at?: string
          evidence_urls?: NonNullable<Json>
          id?: string
          inspected_at?: string | null
          location_id?: string
          order_id?: string
          order_item_id?: string
          reason_code?: string
          reason_text?: string | null
          received_at?: string | null
          refund_requested_at?: string | null
          refunded_at?: string | null
          rejection_reason?: string | null
          requested_amount?: number
          requested_at?: string
          return_carrier?: string | null
          return_tracking_no?: string | null
          reviewed_at?: string | null
          status?: string
          store_note?: string | null
          type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "commerce_after_sales_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_after_sales_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "commerce_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_after_sales_order_item_id_fkey"
            columns: ["order_item_id"]
            isOneToOne: false
            referencedRelation: "commerce_order_items"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_consumption_records: {
        Row: {
          benefit_snapshot: NonNullable<Json>
          channel: string
          coupon_discount_fen: number
          created_at: string
          customer_id: string
          discount_amount_fen: number
          external_order_id: string | null
          gross_amount_fen: number
          id: string
          idempotency_key: string
          location_id: string | null
          occurred_at: string
          order_id: string | null
          paid_amount_fen: number
          points_discount_fen: number
          status: string
        }
        ComputedFields: never
        Insert: {
          benefit_snapshot?: NonNullable<Json>
          channel: string
          coupon_discount_fen?: number
          created_at?: string
          customer_id: string
          discount_amount_fen?: number
          external_order_id?: string | null
          gross_amount_fen?: number
          id?: string
          idempotency_key: string
          location_id?: string | null
          occurred_at?: string
          order_id?: string | null
          paid_amount_fen?: number
          points_discount_fen?: number
          status?: string
        }
        Update: {
          benefit_snapshot?: NonNullable<Json>
          channel?: string
          coupon_discount_fen?: number
          created_at?: string
          customer_id?: string
          discount_amount_fen?: number
          external_order_id?: string | null
          gross_amount_fen?: number
          id?: string
          idempotency_key?: string
          location_id?: string | null
          occurred_at?: string
          order_id?: string | null
          paid_amount_fen?: number
          points_discount_fen?: number
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "commerce_consumption_records_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "commerce_customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_consumption_records_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_consumption_records_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "commerce_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_coupon_definitions: {
        Row: {
          amount_fen: number
          code: string
          created_at: string
          eligible_tiers: string[]
          id: string
          is_active: boolean
          issuance_kind: string
          metadata: NonNullable<Json>
          minimum_spend_fen: number
          name: string
          updated_at: string
          validity_days: number
        }
        ComputedFields: never
        Insert: {
          amount_fen: number
          code: string
          created_at?: string
          eligible_tiers?: string[]
          id?: string
          is_active?: boolean
          issuance_kind: string
          metadata?: NonNullable<Json>
          minimum_spend_fen?: number
          name: string
          updated_at?: string
          validity_days?: number
        }
        Update: {
          amount_fen?: number
          code?: string
          created_at?: string
          eligible_tiers?: string[]
          id?: string
          is_active?: boolean
          issuance_kind?: string
          metadata?: NonNullable<Json>
          minimum_spend_fen?: number
          name?: string
          updated_at?: string
          validity_days?: number
        }
        Relationships: []
      }
      commerce_customer_identities: {
        Row: {
          created_at: string
          customer_id: string
          id: string
          provider: string
          provider_subject: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id: string
          id?: string
          provider: string
          provider_subject: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          customer_id?: string
          id?: string
          provider?: string
          provider_subject?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "commerce_customer_identities_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "commerce_customers"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_customer_notifications: {
        Row: {
          body: string
          created_at: string
          customer_id: string
          dedupe_key: string | null
          id: string
          kind: string
          order_id: string | null
          product_id: string | null
          read_at: string | null
          shortage_id: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          customer_id: string
          dedupe_key?: string | null
          id?: string
          kind?: string
          order_id?: string | null
          product_id?: string | null
          read_at?: string | null
          shortage_id?: string | null
          title: string
        }
        Update: {
          body?: string
          created_at?: string
          customer_id?: string
          dedupe_key?: string | null
          id?: string
          kind?: string
          order_id?: string | null
          product_id?: string | null
          read_at?: string | null
          shortage_id?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "commerce_customer_notifications_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "commerce_customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_customer_notifications_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "commerce_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_customer_notifications_shortage_id_fkey"
            columns: ["shortage_id"]
            isOneToOne: false
            referencedRelation: "fulfillment_shortages"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_customers: {
        Row: {
          avatar_url: string | null
          created_at: string
          external_subject: string
          id: string
          last_login_at: string | null
          nickname: string | null
          phone: string | null
          status: string
          updated_at: string
          wechat_openid: string | null
          wechat_unionid: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          external_subject: string
          id?: string
          last_login_at?: string | null
          nickname?: string | null
          phone?: string | null
          status?: string
          updated_at?: string
          wechat_openid?: string | null
          wechat_unionid?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          external_subject?: string
          id?: string
          last_login_at?: string | null
          nickname?: string | null
          phone?: string | null
          status?: string
          updated_at?: string
          wechat_openid?: string | null
          wechat_unionid?: string | null
        }
        Relationships: []
      }
      commerce_listings: {
        Row: {
          category: string | null
          compare_at_price: number | null
          condition_grade: string | null
          cover_url: string | null
          created_at: string
          created_by: string | null
          description: string | null
          epc: string | null
          id: string
          image_paths: NonNullable<Json>
          image_urls: NonNullable<Json>
          location_id: string
          pending_display: Json | null
          price: number
          product_type: string
          published_at: string | null
          readiness_hold: boolean
          sku_id: string
          sold_at: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          compare_at_price?: number | null
          condition_grade?: string | null
          cover_url?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          epc?: string | null
          id?: string
          image_paths?: NonNullable<Json>
          image_urls?: NonNullable<Json>
          location_id: string
          pending_display?: Json | null
          price: number
          product_type?: string
          published_at?: string | null
          readiness_hold?: boolean
          sku_id: string
          sold_at?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          compare_at_price?: number | null
          condition_grade?: string | null
          cover_url?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          epc?: string | null
          id?: string
          image_paths?: NonNullable<Json>
          image_urls?: NonNullable<Json>
          location_id?: string
          pending_display?: Json | null
          price?: number
          product_type?: string
          published_at?: string | null
          readiness_hold?: boolean
          sku_id?: string
          sold_at?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "commerce_listings_epc_fkey"
            columns: ["epc"]
            isOneToOne: false
            referencedRelation: "inv_epcs"
            referencedColumns: ["epc"]
          },
          {
            foreignKeyName: "commerce_listings_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_listings_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_member_code_sessions: {
        Row: {
          code_hash: string
          created_at: string
          customer_id: string
          expires_at: string
          id: string
          status: string
          used_at: string | null
          used_location_id: string | null
        }
        ComputedFields: never
        Insert: {
          code_hash: string
          created_at?: string
          customer_id: string
          expires_at: string
          id?: string
          status?: string
          used_at?: string | null
          used_location_id?: string | null
        }
        Update: {
          code_hash?: string
          created_at?: string
          customer_id?: string
          expires_at?: string
          id?: string
          status?: string
          used_at?: string | null
          used_location_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "commerce_member_code_sessions_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "commerce_customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_member_code_sessions_used_location_id_fkey"
            columns: ["used_location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_membership_admin_audit_logs: {
        Row: {
          action: string
          after_value: NonNullable<Json>
          before_value: NonNullable<Json>
          created_at: string
          customer_id: string
          id: string
          idempotency_key: string
          operator_id: string
          reason: string
          reference: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          after_value?: NonNullable<Json>
          before_value?: NonNullable<Json>
          created_at?: string
          customer_id: string
          id?: string
          idempotency_key: string
          operator_id: string
          reason: string
          reference?: string | null
        }
        Update: {
          action?: string
          after_value?: NonNullable<Json>
          before_value?: NonNullable<Json>
          created_at?: string
          customer_id?: string
          id?: string
          idempotency_key?: string
          operator_id?: string
          reason?: string
          reference?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "commerce_membership_admin_audit_logs_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "commerce_customers"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_membership_entitlements: {
        Row: {
          auto_renew: boolean
          created_at: string
          customer_id: string
          expires_at: string | null
          id: string
          plan_id: string | null
          policy_version: number
          source: string
          source_order_id: string | null
          starts_at: string
          status: string
          tier_code: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auto_renew?: boolean
          created_at?: string
          customer_id: string
          expires_at?: string | null
          id?: string
          plan_id?: string | null
          policy_version: number
          source?: string
          source_order_id?: string | null
          starts_at: string
          status?: string
          tier_code: string
          updated_at?: string
        }
        Update: {
          auto_renew?: boolean
          created_at?: string
          customer_id?: string
          expires_at?: string | null
          id?: string
          plan_id?: string | null
          policy_version?: number
          source?: string
          source_order_id?: string | null
          starts_at?: string
          status?: string
          tier_code?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "commerce_membership_entitlements_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "commerce_customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_membership_entitlements_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "commerce_membership_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_membership_entitlements_source_order_id_fkey"
            columns: ["source_order_id"]
            isOneToOne: false
            referencedRelation: "commerce_membership_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_membership_orders: {
        Row: {
          agreement_versions: NonNullable<Json>
          amount_fen: number
          created_at: string
          currency: string
          customer_id: string
          entitlement_applied_at: string | null
          id: string
          idempotency_key: string
          paid_at: string | null
          plan_id: string
          platform: string
          policy_snapshot: NonNullable<Json>
          provider_payload: NonNullable<Json>
          provider_transaction_id: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agreement_versions?: NonNullable<Json>
          amount_fen: number
          created_at?: string
          currency?: string
          customer_id: string
          entitlement_applied_at?: string | null
          id?: string
          idempotency_key: string
          paid_at?: string | null
          plan_id: string
          platform: string
          policy_snapshot?: NonNullable<Json>
          provider_payload?: NonNullable<Json>
          provider_transaction_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          agreement_versions?: NonNullable<Json>
          amount_fen?: number
          created_at?: string
          currency?: string
          customer_id?: string
          entitlement_applied_at?: string | null
          id?: string
          idempotency_key?: string
          paid_at?: string | null
          plan_id?: string
          platform?: string
          policy_snapshot?: NonNullable<Json>
          provider_payload?: NonNullable<Json>
          provider_transaction_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "commerce_membership_orders_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "commerce_customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_membership_orders_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "commerce_membership_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_membership_plan_audit_logs: {
        Row: {
          after_value: NonNullable<Json>
          before_value: NonNullable<Json>
          changed_by: string
          created_at: string
          id: string
          plan_code: string
          plan_id: string
          reason: string | null
        }
        ComputedFields: never
        Insert: {
          after_value: NonNullable<Json>
          before_value: NonNullable<Json>
          changed_by?: string
          created_at?: string
          id?: string
          plan_code: string
          plan_id: string
          reason?: string | null
        }
        Update: {
          after_value?: NonNullable<Json>
          before_value?: NonNullable<Json>
          changed_by?: string
          created_at?: string
          id?: string
          plan_code?: string
          plan_id?: string
          reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "commerce_membership_plan_audit_logs_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "commerce_membership_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_membership_plans: {
        Row: {
          amount_fen: number
          benefit_rules: NonNullable<Json>
          billing_period: string
          code: string
          created_at: string
          daily_recognition_limit: number
          display_name: string
          ends_at: string | null
          first_period_amount_fen: number | null
          id: string
          is_active: boolean
          official_discount_rate: number
          points_multiplier: number
          points_redemption_cap_rate: number
          points_redemption_enabled: boolean
          points_redemption_points_per_unit: number | null
          points_redemption_unit_fen: number | null
          policy_version: number
          renewal_amount_fen: number | null
          starts_at: string
          tier_code: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_fen?: number
          benefit_rules?: NonNullable<Json>
          billing_period: string
          code: string
          created_at?: string
          daily_recognition_limit: number
          display_name: string
          ends_at?: string | null
          first_period_amount_fen?: number | null
          id?: string
          is_active?: boolean
          official_discount_rate?: number
          points_multiplier?: number
          points_redemption_cap_rate?: number
          points_redemption_enabled?: boolean
          points_redemption_points_per_unit?: number | null
          points_redemption_unit_fen?: number | null
          policy_version?: number
          renewal_amount_fen?: number | null
          starts_at?: string
          tier_code: string
          updated_at?: string
        }
        Update: {
          amount_fen?: number
          benefit_rules?: NonNullable<Json>
          billing_period?: string
          code?: string
          created_at?: string
          daily_recognition_limit?: number
          display_name?: string
          ends_at?: string | null
          first_period_amount_fen?: number | null
          id?: string
          is_active?: boolean
          official_discount_rate?: number
          points_multiplier?: number
          points_redemption_cap_rate?: number
          points_redemption_enabled?: boolean
          points_redemption_points_per_unit?: number | null
          points_redemption_unit_fen?: number | null
          policy_version?: number
          renewal_amount_fen?: number | null
          starts_at?: string
          tier_code?: string
          updated_at?: string
        }
        Relationships: []
      }
      commerce_newcomer_benefit_slots: {
        Row: {
          amount_fen: number
          slot_no: number
          threshold_fen: number
          version_id: string
          youzan_coupon_group_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount_fen: number
          slot_no: number
          threshold_fen: number
          version_id: string
          youzan_coupon_group_id?: string | null
        }
        Update: {
          amount_fen?: number
          slot_no?: number
          threshold_fen?: number
          version_id?: string
          youzan_coupon_group_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "commerce_newcomer_benefit_slots_version_id_fkey"
            columns: ["version_id"]
            isOneToOne: false
            referencedRelation: "commerce_newcomer_benefit_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_newcomer_benefit_versions: {
        Row: {
          created_at: string
          id: string
          note: string | null
          status: string
          updated_at: string
          validity_days: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id: string
          note?: string | null
          status?: string
          updated_at?: string
          validity_days: number
        }
        Update: {
          created_at?: string
          id?: string
          note?: string | null
          status?: string
          updated_at?: string
          validity_days?: number
        }
        Relationships: []
      }
      commerce_newcomer_grant_slots: {
        Row: {
          attempts: number
          claim_token: string | null
          created_at: string
          grant_id: string
          id: string
          last_error: string | null
          lease_until: string | null
          next_run_at: string
          request_key: string
          slot_no: number
          status: string
          updated_at: string
          youzan_coupon_id: string | null
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          claim_token?: string | null
          created_at?: string
          grant_id: string
          id?: string
          last_error?: string | null
          lease_until?: string | null
          next_run_at?: string
          request_key: string
          slot_no: number
          status?: string
          updated_at?: string
          youzan_coupon_id?: string | null
        }
        Update: {
          attempts?: number
          claim_token?: string | null
          created_at?: string
          grant_id?: string
          id?: string
          last_error?: string | null
          lease_until?: string | null
          next_run_at?: string
          request_key?: string
          slot_no?: number
          status?: string
          updated_at?: string
          youzan_coupon_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "commerce_newcomer_grant_slots_grant_id_fkey"
            columns: ["grant_id"]
            isOneToOne: false
            referencedRelation: "commerce_newcomer_grants"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_newcomer_grants: {
        Row: {
          created_at: string
          customer_id: string
          id: string
          phone_key: string | null
          source_location_id: string | null
          status: string
          subject_snapshot: string | null
          updated_at: string
          version_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id: string
          id?: string
          phone_key?: string | null
          source_location_id?: string | null
          status?: string
          subject_snapshot?: string | null
          updated_at?: string
          version_id: string
        }
        Update: {
          created_at?: string
          customer_id?: string
          id?: string
          phone_key?: string | null
          source_location_id?: string | null
          status?: string
          subject_snapshot?: string | null
          updated_at?: string
          version_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "commerce_newcomer_grants_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: true
            referencedRelation: "commerce_customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_newcomer_grants_version_id_fkey"
            columns: ["version_id"]
            isOneToOne: false
            referencedRelation: "commerce_newcomer_benefit_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_order_items: {
        Row: {
          brand_id: string | null
          brand_name_snapshot: string | null
          category_code: string | null
          category_name_snapshot: string | null
          character_id: string | null
          character_name_snapshot: string | null
          condition_snapshot: string | null
          created_at: string
          discount_snapshot: NonNullable<Json>
          discount_total: number
          epc: string | null
          id: string
          image_snapshot: string | null
          line_total: number
          listing_id: string | null
          location_id: string
          order_id: string
          original_unit_price: number | null
          ownership_snapshot: string | null
          quantity: number
          settlement_snapshot: Json | null
          settlement_subject_id: string | null
          sku_id: string
          subcategory_code: string | null
          subcategory_name_snapshot: string | null
          title_snapshot: string
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          brand_id?: string | null
          brand_name_snapshot?: string | null
          category_code?: string | null
          category_name_snapshot?: string | null
          character_id?: string | null
          character_name_snapshot?: string | null
          condition_snapshot?: string | null
          created_at?: string
          discount_snapshot?: NonNullable<Json>
          discount_total?: number
          epc?: string | null
          id?: string
          image_snapshot?: string | null
          line_total: number
          listing_id?: string | null
          location_id: string
          order_id: string
          original_unit_price?: number | null
          ownership_snapshot?: string | null
          quantity?: number
          settlement_snapshot?: Json | null
          settlement_subject_id?: string | null
          sku_id: string
          subcategory_code?: string | null
          subcategory_name_snapshot?: string | null
          title_snapshot: string
          unit_price: number
        }
        Update: {
          brand_id?: string | null
          brand_name_snapshot?: string | null
          category_code?: string | null
          category_name_snapshot?: string | null
          character_id?: string | null
          character_name_snapshot?: string | null
          condition_snapshot?: string | null
          created_at?: string
          discount_snapshot?: NonNullable<Json>
          discount_total?: number
          epc?: string | null
          id?: string
          image_snapshot?: string | null
          line_total?: number
          listing_id?: string | null
          location_id?: string
          order_id?: string
          original_unit_price?: number | null
          ownership_snapshot?: string | null
          quantity?: number
          settlement_snapshot?: Json | null
          settlement_subject_id?: string | null
          sku_id?: string
          subcategory_code?: string | null
          subcategory_name_snapshot?: string | null
          title_snapshot?: string
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "commerce_order_items_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "inv_brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_order_items_character_id_fkey"
            columns: ["character_id"]
            isOneToOne: false
            referencedRelation: "inv_facets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_order_items_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "commerce_listings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_order_items_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "storefront_ready_listings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_order_items_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "commerce_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_order_items_settlement_subject_id_fkey"
            columns: ["settlement_subject_id"]
            isOneToOne: false
            referencedRelation: "payment_subjects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_order_items_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_order_origin_audit: {
        Row: {
          created_at: string
          evidence: NonNullable<Json>
          id: string
          new_sales_origin: NonNullable<Json>
          order_id: string
          previous_sales_origin: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evidence?: NonNullable<Json>
          id?: string
          new_sales_origin: NonNullable<Json>
          order_id: string
          previous_sales_origin?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          evidence?: NonNullable<Json>
          id?: string
          new_sales_origin?: NonNullable<Json>
          order_id?: string
          previous_sales_origin?: Json | null
          reason?: string
        }
        Relationships: [
          {
            foreignKeyName: "commerce_order_origin_audit_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "commerce_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_order_status_audit: {
        Row: {
          created_at: string
          evidence: NonNullable<Json>
          from_status: string
          id: string
          order_id: string
          reason: string
          to_status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evidence?: NonNullable<Json>
          from_status: string
          id?: string
          order_id: string
          reason: string
          to_status: string
        }
        Update: {
          created_at?: string
          evidence?: NonNullable<Json>
          from_status?: string
          id?: string
          order_id?: string
          reason?: string
          to_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "commerce_order_status_audit_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "commerce_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_orders: {
        Row: {
          authorization_id: string | null
          benefit_snapshot: NonNullable<Json>
          cancelled_at: string | null
          completed_at: string | null
          courier_provider: string | null
          courier_quote_snapshot: Json | null
          courier_service_code: string | null
          courier_service_name: string | null
          created_at: string
          currency: string
          customer_id: string | null
          customer_note: string | null
          discount_snapshot: NonNullable<Json>
          discount_total: number
          fulfillment_method: string
          id: string
          idempotency_key: string
          metadata: NonNullable<Json>
          operator_id: string | null
          order_no: string
          order_status: string
          paid_at: string | null
          payment_route: Json | null
          payment_status: string
          pos_shift_id: string | null
          provider_transaction_id: string | null
          recipient_name: string | null
          recipient_phone: string | null
          reservation_expires_at: string
          sale_location_id: string | null
          shipping_address: Json | null
          shipping_fee: number
          source_channel: string
          subtotal: number
          total_amount: number
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          authorization_id?: string | null
          benefit_snapshot?: NonNullable<Json>
          cancelled_at?: string | null
          completed_at?: string | null
          courier_provider?: string | null
          courier_quote_snapshot?: Json | null
          courier_service_code?: string | null
          courier_service_name?: string | null
          created_at?: string
          currency?: string
          customer_id?: string | null
          customer_note?: string | null
          discount_snapshot?: NonNullable<Json>
          discount_total?: number
          fulfillment_method?: string
          id?: string
          idempotency_key: string
          metadata?: NonNullable<Json>
          operator_id?: string | null
          order_no?: string
          order_status?: string
          paid_at?: string | null
          payment_route?: Json | null
          payment_status?: string
          pos_shift_id?: string | null
          provider_transaction_id?: string | null
          recipient_name?: string | null
          recipient_phone?: string | null
          reservation_expires_at: string
          sale_location_id?: string | null
          shipping_address?: Json | null
          shipping_fee?: number
          source_channel?: string
          subtotal?: number
          total_amount?: number
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          authorization_id?: string | null
          benefit_snapshot?: NonNullable<Json>
          cancelled_at?: string | null
          completed_at?: string | null
          courier_provider?: string | null
          courier_quote_snapshot?: Json | null
          courier_service_code?: string | null
          courier_service_name?: string | null
          created_at?: string
          currency?: string
          customer_id?: string | null
          customer_note?: string | null
          discount_snapshot?: NonNullable<Json>
          discount_total?: number
          fulfillment_method?: string
          id?: string
          idempotency_key?: string
          metadata?: NonNullable<Json>
          operator_id?: string | null
          order_no?: string
          order_status?: string
          paid_at?: string | null
          payment_route?: Json | null
          payment_status?: string
          pos_shift_id?: string | null
          provider_transaction_id?: string | null
          recipient_name?: string | null
          recipient_phone?: string | null
          reservation_expires_at?: string
          sale_location_id?: string | null
          shipping_address?: Json | null
          shipping_fee?: number
          source_channel?: string
          subtotal?: number
          total_amount?: number
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "commerce_orders_authorization_id_fkey"
            columns: ["authorization_id"]
            isOneToOne: false
            referencedRelation: "pos_authorizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_orders_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "commerce_customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_orders_pos_shift_id_fkey"
            columns: ["pos_shift_id"]
            isOneToOne: false
            referencedRelation: "pos_shifts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_orders_sale_location_id_fkey"
            columns: ["sale_location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_payment_events: {
        Row: {
          error: string | null
          event_type: string
          id: string
          payload: NonNullable<Json>
          payment_id: string | null
          processed_at: string | null
          processing_status: string
          provider: string
          provider_event_id: string | null
          received_at: string
          signature_verified: boolean
        }
        ComputedFields: never
        Insert: {
          error?: string | null
          event_type: string
          id?: string
          payload?: NonNullable<Json>
          payment_id?: string | null
          processed_at?: string | null
          processing_status?: string
          provider: string
          provider_event_id?: string | null
          received_at?: string
          signature_verified?: boolean
        }
        Update: {
          error?: string | null
          event_type?: string
          id?: string
          payload?: NonNullable<Json>
          payment_id?: string | null
          processed_at?: string | null
          processing_status?: string
          provider?: string
          provider_event_id?: string | null
          received_at?: string
          signature_verified?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "commerce_payment_events_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "commerce_payments"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_payment_suborders: {
        Row: {
          allocation_snapshot: NonNullable<Json>
          amount: number
          created_at: string
          currency: string
          id: string
          line_amount: number
          merchant_id_snapshot: string
          order_adjustment: number
          order_id: string
          payment_code_snapshot: string
          payment_id: string
          payment_profile_id: string
          provider: string
          provider_suborder_id: string | null
          settlement_subject_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          allocation_snapshot?: NonNullable<Json>
          amount: number
          created_at?: string
          currency?: string
          id?: string
          line_amount: number
          merchant_id_snapshot: string
          order_adjustment?: number
          order_id: string
          payment_code_snapshot: string
          payment_id: string
          payment_profile_id: string
          provider?: string
          provider_suborder_id?: string | null
          settlement_subject_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          allocation_snapshot?: NonNullable<Json>
          amount?: number
          created_at?: string
          currency?: string
          id?: string
          line_amount?: number
          merchant_id_snapshot?: string
          order_adjustment?: number
          order_id?: string
          payment_code_snapshot?: string
          payment_id?: string
          payment_profile_id?: string
          provider?: string
          provider_suborder_id?: string | null
          settlement_subject_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "commerce_payment_suborders_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "commerce_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_payment_suborders_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "commerce_payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_payment_suborders_payment_profile_id_fkey"
            columns: ["payment_profile_id"]
            isOneToOne: false
            referencedRelation: "store_payment_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_payment_suborders_settlement_subject_id_fkey"
            columns: ["settlement_subject_id"]
            isOneToOne: false
            referencedRelation: "payment_subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_payments: {
        Row: {
          amount: number
          created_at: string
          currency: string
          expires_at: string | null
          failure_code: string | null
          failure_message: string | null
          id: string
          idempotency_key: string
          lease_expires_at: string | null
          lease_token: string | null
          merchant_order_no: string | null
          merchant_snapshot: NonNullable<Json>
          order_id: string
          ordinary_checked_at: string | null
          paid_at: string | null
          payer_openid: string | null
          payment_channel: string
          payment_payload: NonNullable<Json>
          payment_profile_id: string | null
          prepay_id: string | null
          provider: string
          provider_transaction_id: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          currency?: string
          expires_at?: string | null
          failure_code?: string | null
          failure_message?: string | null
          id?: string
          idempotency_key: string
          lease_expires_at?: string | null
          lease_token?: string | null
          merchant_order_no?: string | null
          merchant_snapshot?: NonNullable<Json>
          order_id: string
          ordinary_checked_at?: string | null
          paid_at?: string | null
          payer_openid?: string | null
          payment_channel?: string
          payment_payload?: NonNullable<Json>
          payment_profile_id?: string | null
          prepay_id?: string | null
          provider: string
          provider_transaction_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string
          expires_at?: string | null
          failure_code?: string | null
          failure_message?: string | null
          id?: string
          idempotency_key?: string
          lease_expires_at?: string | null
          lease_token?: string | null
          merchant_order_no?: string | null
          merchant_snapshot?: NonNullable<Json>
          order_id?: string
          ordinary_checked_at?: string | null
          paid_at?: string | null
          payer_openid?: string | null
          payment_channel?: string
          payment_payload?: NonNullable<Json>
          payment_profile_id?: string | null
          prepay_id?: string | null
          provider?: string
          provider_transaction_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "commerce_payments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "commerce_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_payments_payment_profile_id_fkey"
            columns: ["payment_profile_id"]
            isOneToOne: false
            referencedRelation: "store_payment_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_pickup_audit: {
        Row: {
          action: string
          actor_user_id: string
          created_at: string
          fulfillment_id: string | null
          id: string
          idempotency_key: string | null
          location_id: string | null
          method: string | null
          order_id: string | null
          pickup_code_id: string | null
          response: NonNullable<Json>
          result: string
          success: boolean
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_user_id: string
          created_at?: string
          fulfillment_id?: string | null
          id?: string
          idempotency_key?: string | null
          location_id?: string | null
          method?: string | null
          order_id?: string | null
          pickup_code_id?: string | null
          response?: NonNullable<Json>
          result: string
          success: boolean
        }
        Update: {
          action?: string
          actor_user_id?: string
          created_at?: string
          fulfillment_id?: string | null
          id?: string
          idempotency_key?: string | null
          location_id?: string | null
          method?: string | null
          order_id?: string | null
          pickup_code_id?: string | null
          response?: NonNullable<Json>
          result?: string
          success?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "commerce_pickup_audit_pickup_code_id_fkey"
            columns: ["pickup_code_id"]
            isOneToOne: false
            referencedRelation: "commerce_pickup_codes"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_pickup_codes: {
        Row: {
          code: string
          created_at: string
          fulfillment_id: string
          id: string
          location_id: string
          order_id: string
          qr_token: string
          redeem_idempotency_key: string | null
          redeemed_at: string | null
          redeemed_by: string | null
          status: string
          updated_at: string
          void_reason: string | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          fulfillment_id: string
          id?: string
          location_id: string
          order_id: string
          qr_token: string
          redeem_idempotency_key?: string | null
          redeemed_at?: string | null
          redeemed_by?: string | null
          status?: string
          updated_at?: string
          void_reason?: string | null
        }
        Update: {
          code?: string
          created_at?: string
          fulfillment_id?: string
          id?: string
          location_id?: string
          order_id?: string
          qr_token?: string
          redeem_idempotency_key?: string | null
          redeemed_at?: string | null
          redeemed_by?: string | null
          status?: string
          updated_at?: string
          void_reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "commerce_pickup_codes_fulfillment_id_fkey"
            columns: ["fulfillment_id"]
            isOneToOne: true
            referencedRelation: "fulfillments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_pickup_codes_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_pickup_codes_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "commerce_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_points_earning_order_keys: {
        Row: {
          earning_order_id: string
          order_key: string
        }
        ComputedFields: never
        Insert: {
          earning_order_id: string
          order_key: string
        }
        Update: {
          earning_order_id?: string
          order_key?: string
        }
        Relationships: [
          {
            foreignKeyName: "commerce_points_earning_order_keys_earning_order_id_fkey"
            columns: ["earning_order_id"]
            isOneToOne: false
            referencedRelation: "commerce_points_earning_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_points_earning_orders: {
        Row: {
          canonical_key: string
          created_at: string
          customer_id: string | null
          goods_paid_fen: number | null
          granted_points: number
          hold_reason: string | null
          id: string
          paid_at: string | null
          rule_version: string | null
          source: string | null
          status: string
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          canonical_key: string
          created_at?: string
          customer_id?: string | null
          goods_paid_fen?: number | null
          granted_points?: number
          hold_reason?: string | null
          id?: string
          paid_at?: string | null
          rule_version?: string | null
          source?: string | null
          status?: string
          updated_at?: string
          version?: number
        }
        Update: {
          canonical_key?: string
          created_at?: string
          customer_id?: string | null
          goods_paid_fen?: number | null
          granted_points?: number
          hold_reason?: string | null
          id?: string
          paid_at?: string | null
          rule_version?: string | null
          source?: string | null
          status?: string
          updated_at?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "commerce_points_earning_orders_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "commerce_customers"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_points_earning_refunds: {
        Row: {
          created_at: string
          earning_order_id: string
          goods_refund_fen: number
          refund_key: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          earning_order_id: string
          goods_refund_fen: number
          refund_key: string
        }
        Update: {
          created_at?: string
          earning_order_id?: string
          goods_refund_fen?: number
          refund_key?: string
        }
        Relationships: [
          {
            foreignKeyName: "commerce_points_earning_refunds_earning_order_id_fkey"
            columns: ["earning_order_id"]
            isOneToOne: false
            referencedRelation: "commerce_points_earning_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_points_earning_settlements: {
        Row: {
          created_at: string
          customer_id: string
          debt_after: number
          debt_before: number
          debt_delta: number
          delta: number
          earning_order_id: string
          goods_refund_fen: number
          id: string
          order_version: number
          points_after: number
          points_before: number
          points_delta: number
          target_points: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id: string
          debt_after: number
          debt_before: number
          debt_delta: number
          delta: number
          earning_order_id: string
          goods_refund_fen: number
          id?: string
          order_version: number
          points_after: number
          points_before: number
          points_delta: number
          target_points: number
        }
        Update: {
          created_at?: string
          customer_id?: string
          debt_after?: number
          debt_before?: number
          debt_delta?: number
          delta?: number
          earning_order_id?: string
          goods_refund_fen?: number
          id?: string
          order_version?: number
          points_after?: number
          points_before?: number
          points_delta?: number
          target_points?: number
        }
        Relationships: [
          {
            foreignKeyName: "commerce_points_earning_settlements_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "commerce_customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_points_earning_settlements_earning_order_id_fkey"
            columns: ["earning_order_id"]
            isOneToOne: false
            referencedRelation: "commerce_points_earning_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_points_ledger: {
        Row: {
          balance_after: number
          created_at: string
          customer_id: string
          delta: number
          description: string | null
          id: string
          idempotency_key: string
          metadata: NonNullable<Json>
          source_id: string | null
          source_type: string
        }
        ComputedFields: never
        Insert: {
          balance_after: number
          created_at?: string
          customer_id: string
          delta: number
          description?: string | null
          id?: string
          idempotency_key: string
          metadata?: NonNullable<Json>
          source_id?: string | null
          source_type: string
        }
        Update: {
          balance_after?: number
          created_at?: string
          customer_id?: string
          delta?: number
          description?: string | null
          id?: string
          idempotency_key?: string
          metadata?: NonNullable<Json>
          source_id?: string | null
          source_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "commerce_points_ledger_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "commerce_customers"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_recognition_usage_daily: {
        Row: {
          allowance: number
          customer_id: string
          policy_version: number
          tier_code: string
          updated_at: string
          usage_date: string
          used: number
        }
        ComputedFields: never
        Insert: {
          allowance: number
          customer_id: string
          policy_version: number
          tier_code: string
          updated_at?: string
          usage_date: string
          used?: number
        }
        Update: {
          allowance?: number
          customer_id?: string
          policy_version?: number
          tier_code?: string
          updated_at?: string
          usage_date?: string
          used?: number
        }
        Relationships: [
          {
            foreignKeyName: "commerce_recognition_usage_daily_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "commerce_customers"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_recognition_usage_requests: {
        Row: {
          authorization_token_hash: string | null
          consumed_at: string | null
          customer_id: string
          entitlement_id: string | null
          id: string
          released_at: string | null
          request_id: string
          reserved_at: string
          status: string
          usage_date: string
        }
        ComputedFields: never
        Insert: {
          authorization_token_hash?: string | null
          consumed_at?: string | null
          customer_id: string
          entitlement_id?: string | null
          id?: string
          released_at?: string | null
          request_id: string
          reserved_at?: string
          status?: string
          usage_date: string
        }
        Update: {
          authorization_token_hash?: string | null
          consumed_at?: string | null
          customer_id?: string
          entitlement_id?: string | null
          id?: string
          released_at?: string | null
          request_id?: string
          reserved_at?: string
          status?: string
          usage_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "commerce_recognition_usage_requests_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "commerce_customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_recognition_usage_requests_entitlement_id_fkey"
            columns: ["entitlement_id"]
            isOneToOne: false
            referencedRelation: "commerce_membership_entitlements"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_refund_intents: {
        Row: {
          after_sale_id: string | null
          amount_fen: number
          attempts: number
          created_at: string
          customer_id: string
          goods_fen: number
          id: string
          idempotency_key: string
          last_error: string | null
          lease_expires_at: string | null
          lease_token: string | null
          next_attempt_at: string
          order_id: string
          payment_id: string
          quote_version: string
          refund_id: string | null
          shipping_fen: number
          shortage_id: string
          state: string
          succeeded_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          after_sale_id?: string | null
          amount_fen: number
          attempts?: number
          created_at?: string
          customer_id: string
          goods_fen?: number
          id?: string
          idempotency_key: string
          last_error?: string | null
          lease_expires_at?: string | null
          lease_token?: string | null
          next_attempt_at?: string
          order_id: string
          payment_id: string
          quote_version: string
          refund_id?: string | null
          shipping_fen?: number
          shortage_id: string
          state?: string
          succeeded_at?: string | null
          updated_at?: string
        }
        Update: {
          after_sale_id?: string | null
          amount_fen?: number
          attempts?: number
          created_at?: string
          customer_id?: string
          goods_fen?: number
          id?: string
          idempotency_key?: string
          last_error?: string | null
          lease_expires_at?: string | null
          lease_token?: string | null
          next_attempt_at?: string
          order_id?: string
          payment_id?: string
          quote_version?: string
          refund_id?: string | null
          shipping_fen?: number
          shortage_id?: string
          state?: string
          succeeded_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "commerce_refund_intents_after_sale_id_fkey"
            columns: ["after_sale_id"]
            isOneToOne: false
            referencedRelation: "commerce_after_sales"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_refund_intents_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "commerce_customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_refund_intents_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "commerce_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_refund_intents_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "commerce_payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_refund_intents_refund_id_fkey"
            columns: ["refund_id"]
            isOneToOne: false
            referencedRelation: "commerce_refunds"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_refund_intents_shortage_id_fkey"
            columns: ["shortage_id"]
            isOneToOne: true
            referencedRelation: "fulfillment_shortages"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_refunds: {
        Row: {
          after_sale_id: string | null
          amount: number
          created_at: string
          failure_message: string | null
          id: string
          idempotency_key: string
          lease_expires_at: string | null
          lease_token: string | null
          merchant_refund_no: string | null
          order_id: string
          ordinary_checked_at: string | null
          payment_id: string
          provider: string
          provider_refund_id: string | null
          reason: string | null
          refunded_at: string | null
          requested_at: string
          requested_by: string | null
          route_snapshot: Json | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          after_sale_id?: string | null
          amount: number
          created_at?: string
          failure_message?: string | null
          id?: string
          idempotency_key: string
          lease_expires_at?: string | null
          lease_token?: string | null
          merchant_refund_no?: string | null
          order_id: string
          ordinary_checked_at?: string | null
          payment_id: string
          provider: string
          provider_refund_id?: string | null
          reason?: string | null
          refunded_at?: string | null
          requested_at?: string
          requested_by?: string | null
          route_snapshot?: Json | null
          status?: string
          updated_at?: string
        }
        Update: {
          after_sale_id?: string | null
          amount?: number
          created_at?: string
          failure_message?: string | null
          id?: string
          idempotency_key?: string
          lease_expires_at?: string | null
          lease_token?: string | null
          merchant_refund_no?: string | null
          order_id?: string
          ordinary_checked_at?: string | null
          payment_id?: string
          provider?: string
          provider_refund_id?: string | null
          reason?: string | null
          refunded_at?: string | null
          requested_at?: string
          requested_by?: string | null
          route_snapshot?: Json | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "commerce_refunds_after_sale_id_fkey"
            columns: ["after_sale_id"]
            isOneToOne: false
            referencedRelation: "commerce_after_sales"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_refunds_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "commerce_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_refunds_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "commerce_payments"
            referencedColumns: ["id"]
          },
        ]
      }
      commerce_sms_outbox: {
        Row: {
          attempts: number
          created_at: string
          customer_id: string | null
          dedupe_key: string | null
          id: string
          last_error: string | null
          lease_expires_at: string | null
          lease_token: string | null
          order_id: string | null
          params: NonNullable<Json>
          phone: string
          provider_code: string | null
          provider_message: string | null
          provider_serial: string | null
          sent_at: string | null
          shortage_id: string | null
          status: string
          template_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string
          customer_id?: string | null
          dedupe_key?: string | null
          id?: string
          last_error?: string | null
          lease_expires_at?: string | null
          lease_token?: string | null
          order_id?: string | null
          params?: NonNullable<Json>
          phone: string
          provider_code?: string | null
          provider_message?: string | null
          provider_serial?: string | null
          sent_at?: string | null
          shortage_id?: string | null
          status?: string
          template_key: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          created_at?: string
          customer_id?: string | null
          dedupe_key?: string | null
          id?: string
          last_error?: string | null
          lease_expires_at?: string | null
          lease_token?: string | null
          order_id?: string | null
          params?: NonNullable<Json>
          phone?: string
          provider_code?: string | null
          provider_message?: string | null
          provider_serial?: string | null
          sent_at?: string | null
          shortage_id?: string | null
          status?: string
          template_key?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "commerce_sms_outbox_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "commerce_customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_sms_outbox_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "commerce_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_sms_outbox_shortage_id_fkey"
            columns: ["shortage_id"]
            isOneToOne: false
            referencedRelation: "fulfillment_shortages"
            referencedColumns: ["id"]
          },
        ]
      }
      custom_print_cards: {
        Row: {
          ai_actor_user_id: string | null
          ai_policy_version: string | null
          attempts: number
          client_op_id: string
          content: Json | null
          created_at: string
          created_by: string
          error: string | null
          formats: string[]
          id: string
          instructions: string
          job_token: string | null
          lease_until: string | null
          location_id: string
          published_at: string | null
          published_by: string | null
          reference_device_id: string | null
          reference_image_path: string | null
          state: string
          status: string
          topic: string
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          ai_actor_user_id?: string | null
          ai_policy_version?: string | null
          attempts?: number
          client_op_id: string
          content?: Json | null
          created_at?: string
          created_by: string
          error?: string | null
          formats: string[]
          id?: string
          instructions?: string
          job_token?: string | null
          lease_until?: string | null
          location_id: string
          published_at?: string | null
          published_by?: string | null
          reference_device_id?: string | null
          reference_image_path?: string | null
          state?: string
          status?: string
          topic: string
          updated_at?: string
          version?: number
        }
        Update: {
          ai_actor_user_id?: string | null
          ai_policy_version?: string | null
          attempts?: number
          client_op_id?: string
          content?: Json | null
          created_at?: string
          created_by?: string
          error?: string | null
          formats?: string[]
          id?: string
          instructions?: string
          job_token?: string | null
          lease_until?: string | null
          location_id?: string
          published_at?: string | null
          published_by?: string | null
          reference_device_id?: string | null
          reference_image_path?: string | null
          state?: string
          status?: string
          topic?: string
          updated_at?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "custom_print_cards_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      domestic_bulk_order_lines: {
        Row: {
          created_at: string
          id: string
          item_title: string | null
          notes: string | null
          order_id: string
          position: number
          qty: number
          subtotal_cny: number | null
          unit_price_cny: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          item_title?: string | null
          notes?: string | null
          order_id: string
          position?: number
          qty?: number
          subtotal_cny?: number | null
          unit_price_cny?: number | null
        }
        Update: {
          created_at?: string
          id?: string
          item_title?: string | null
          notes?: string | null
          order_id?: string
          position?: number
          qty?: number
          subtotal_cny?: number | null
          unit_price_cny?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "domestic_bulk_order_lines_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "domestic_bulk_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      domestic_bulk_orders: {
        Row: {
          attachment_urls: NonNullable<Json>
          carrier: string | null
          completeness: number
          contract_no: string | null
          created_at: string
          deleted_at: string | null
          delivered_at: string | null
          id: string
          invoice_no: string | null
          notes: string | null
          pay_method: string | null
          purchased_at: string | null
          raw_payload: Json | null
          receiver_address: string | null
          receiver_name: string | null
          receiver_phone: string | null
          shipping_cny: number | null
          source_order_no: string | null
          status: string
          supplier_contact: string | null
          supplier_name: string | null
          total_cny: number | null
          tracking_no: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attachment_urls?: NonNullable<Json>
          carrier?: string | null
          completeness?: number
          contract_no?: string | null
          created_at?: string
          deleted_at?: string | null
          delivered_at?: string | null
          id?: string
          invoice_no?: string | null
          notes?: string | null
          pay_method?: string | null
          purchased_at?: string | null
          raw_payload?: Json | null
          receiver_address?: string | null
          receiver_name?: string | null
          receiver_phone?: string | null
          shipping_cny?: number | null
          source_order_no?: string | null
          status?: string
          supplier_contact?: string | null
          supplier_name?: string | null
          total_cny?: number | null
          tracking_no?: string | null
          updated_at?: string
        }
        Update: {
          attachment_urls?: NonNullable<Json>
          carrier?: string | null
          completeness?: number
          contract_no?: string | null
          created_at?: string
          deleted_at?: string | null
          delivered_at?: string | null
          id?: string
          invoice_no?: string | null
          notes?: string | null
          pay_method?: string | null
          purchased_at?: string | null
          raw_payload?: Json | null
          receiver_address?: string | null
          receiver_name?: string | null
          receiver_phone?: string | null
          shipping_cny?: number | null
          source_order_no?: string | null
          status?: string
          supplier_contact?: string | null
          supplier_name?: string | null
          total_cny?: number | null
          tracking_no?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      domestic_orders: {
        Row: {
          carrier: string | null
          chat_summary: string | null
          completeness: number
          created_at: string
          deleted_at: string | null
          id: string
          item_image_url: string | null
          item_title: string | null
          notes: string | null
          platform: string
          price_cny: number | null
          purchased_at: string | null
          qty: number | null
          raw_payload: Json | null
          receiver_address: string | null
          receiver_name: string | null
          receiver_phone: string | null
          screenshot_urls: Json | null
          seller_handle: string | null
          seller_name: string | null
          shipping_cny: number | null
          source_order_no: string | null
          status: string
          total_cny: number | null
          tracking_no: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          carrier?: string | null
          chat_summary?: string | null
          completeness?: number
          created_at?: string
          deleted_at?: string | null
          id?: string
          item_image_url?: string | null
          item_title?: string | null
          notes?: string | null
          platform: string
          price_cny?: number | null
          purchased_at?: string | null
          qty?: number | null
          raw_payload?: Json | null
          receiver_address?: string | null
          receiver_name?: string | null
          receiver_phone?: string | null
          screenshot_urls?: Json | null
          seller_handle?: string | null
          seller_name?: string | null
          shipping_cny?: number | null
          source_order_no?: string | null
          status?: string
          total_cny?: number | null
          tracking_no?: string | null
          updated_at?: string
        }
        Update: {
          carrier?: string | null
          chat_summary?: string | null
          completeness?: number
          created_at?: string
          deleted_at?: string | null
          id?: string
          item_image_url?: string | null
          item_title?: string | null
          notes?: string | null
          platform?: string
          price_cny?: number | null
          purchased_at?: string | null
          qty?: number | null
          raw_payload?: Json | null
          receiver_address?: string | null
          receiver_name?: string | null
          receiver_phone?: string | null
          screenshot_urls?: Json | null
          seller_handle?: string | null
          seller_name?: string | null
          shipping_cny?: number | null
          source_order_no?: string | null
          status?: string
          total_cny?: number | null
          tracking_no?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      editorial_content_channels: {
        Row: {
          group_name: string
          id: string
          is_active: boolean
          name: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          group_name?: string
          id: string
          is_active?: boolean
          name: string
          sort_order?: number
        }
        Update: {
          group_name?: string
          id?: string
          is_active?: boolean
          name?: string
          sort_order?: number
        }
        Relationships: []
      }
      editorial_content_comments: {
        Row: {
          author_name: string
          body: string
          content_id: string
          created_at: string
          id: string
          status: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          author_name?: string
          body: string
          content_id: string
          created_at?: string
          id?: string
          status?: string
          user_id?: string | null
        }
        Update: {
          author_name?: string
          body?: string
          content_id?: string
          created_at?: string
          id?: string
          status?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "editorial_content_comments_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: false
            referencedRelation: "editorial_contents"
            referencedColumns: ["id"]
          },
        ]
      }
      editorial_content_engagement: {
        Row: {
          bookmark_count: number
          comment_count: number
          content_id: string
          like_count: number
          share_count: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bookmark_count?: number
          comment_count?: number
          content_id: string
          like_count?: number
          share_count?: number
          updated_at?: string
        }
        Update: {
          bookmark_count?: number
          comment_count?: number
          content_id?: string
          like_count?: number
          share_count?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "editorial_content_engagement_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: true
            referencedRelation: "editorial_contents"
            referencedColumns: ["id"]
          },
        ]
      }
      editorial_content_relations: {
        Row: {
          content_id: string
          created_at: string
          entity_key: string
          entity_type: string
          id: string
          label: string
        }
        ComputedFields: never
        Insert: {
          content_id: string
          created_at?: string
          entity_key: string
          entity_type: string
          id?: string
          label: string
        }
        Update: {
          content_id?: string
          created_at?: string
          entity_key?: string
          entity_type?: string
          id?: string
          label?: string
        }
        Relationships: [
          {
            foreignKeyName: "editorial_content_relations_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: false
            referencedRelation: "editorial_contents"
            referencedColumns: ["id"]
          },
        ]
      }
      editorial_content_user_actions: {
        Row: {
          action: string
          content_id: string
          created_at: string
          user_key: string
        }
        ComputedFields: never
        Insert: {
          action: string
          content_id: string
          created_at?: string
          user_key: string
        }
        Update: {
          action?: string
          content_id?: string
          created_at?: string
          user_key?: string
        }
        Relationships: [
          {
            foreignKeyName: "editorial_content_user_actions_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: false
            referencedRelation: "editorial_contents"
            referencedColumns: ["id"]
          },
        ]
      }
      editorial_contents: {
        Row: {
          aspect_ratio: number
          body: string | null
          channel_ids: string[]
          cover_url: string | null
          created_at: string
          created_by: string | null
          duration_seconds: number
          id: string
          keywords: string[]
          published_at: string | null
          related_knowledge_ids: string[]
          related_product_ids: string[]
          reviewed_by: string | null
          scheduled_at: string | null
          slug: string
          source: NonNullable<Json>
          status: Database["public"]["Enums"]["editorial_content_status"]
          summary: string
          title: string
          type: Database["public"]["Enums"]["editorial_content_type"]
          updated_at: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          aspect_ratio?: number
          body?: string | null
          channel_ids?: string[]
          cover_url?: string | null
          created_at?: string
          created_by?: string | null
          duration_seconds?: number
          id?: string
          keywords?: string[]
          published_at?: string | null
          related_knowledge_ids?: string[]
          related_product_ids?: string[]
          reviewed_by?: string | null
          scheduled_at?: string | null
          slug: string
          source?: NonNullable<Json>
          status?: Database["public"]["Enums"]["editorial_content_status"]
          summary: string
          title: string
          type: Database["public"]["Enums"]["editorial_content_type"]
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          aspect_ratio?: number
          body?: string | null
          channel_ids?: string[]
          cover_url?: string | null
          created_at?: string
          created_by?: string | null
          duration_seconds?: number
          id?: string
          keywords?: string[]
          published_at?: string | null
          related_knowledge_ids?: string[]
          related_product_ids?: string[]
          reviewed_by?: string | null
          scheduled_at?: string | null
          slug?: string
          source?: NonNullable<Json>
          status?: Database["public"]["Enums"]["editorial_content_status"]
          summary?: string
          title?: string
          type?: Database["public"]["Enums"]["editorial_content_type"]
          updated_at?: string
          video_url?: string | null
        }
        Relationships: []
      }
      erp_push_deliveries: {
        Row: {
          attempts: number
          event_id: string
          install_id: string
          last_reason: string | null
          last_status: number | null
          lease_id: string | null
          retry_at: string
          revision: string | null
          sent_at: string | null
          state: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          event_id: string
          install_id: string
          last_reason?: string | null
          last_status?: number | null
          lease_id?: string | null
          retry_at?: string
          revision?: string | null
          sent_at?: string | null
          state?: string
        }
        Update: {
          attempts?: number
          event_id?: string
          install_id?: string
          last_reason?: string | null
          last_status?: number | null
          lease_id?: string | null
          retry_at?: string
          revision?: string | null
          sent_at?: string | null
          state?: string
        }
        Relationships: [
          {
            foreignKeyName: "erp_push_deliveries_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "erp_push_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "erp_push_deliveries_install_id_fkey"
            columns: ["install_id"]
            isOneToOne: false
            referencedRelation: "erp_push_installations"
            referencedColumns: ["install_id"]
          },
        ]
      }
      erp_push_events: {
        Row: {
          created_at: string
          id: string
          kind: string
          source_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kind: string
          source_id: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          source_id?: string
        }
        Relationships: []
      }
      erp_push_installations: {
        Row: {
          activated_at: string
          apns_token: string
          client_sequence: number
          device_id: string
          enabled: boolean
          environment: string
          install_id: string
          location_id: string | null
          revision: string
          session_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activated_at?: string
          apns_token: string
          client_sequence: number
          device_id: string
          enabled?: boolean
          environment: string
          install_id: string
          location_id?: string | null
          revision?: string
          session_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          activated_at?: string
          apns_token?: string
          client_sequence?: number
          device_id?: string
          enabled?: boolean
          environment?: string
          install_id?: string
          location_id?: string | null
          revision?: string
          session_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "erp_push_installations_device_id_fkey"
            columns: ["device_id"]
            isOneToOne: false
            referencedRelation: "inv_handheld_devices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "erp_push_installations_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      fulfillment_exceptions: {
        Row: {
          created_at: string
          description: string | null
          evidence_urls: NonNullable<Json>
          fulfillment_id: string
          fulfillment_item_id: string | null
          id: string
          kind: string
          reported_by: string | null
          resolution: string | null
          resolved_at: string | null
          resolved_by: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          evidence_urls?: NonNullable<Json>
          fulfillment_id: string
          fulfillment_item_id?: string | null
          id?: string
          kind: string
          reported_by?: string | null
          resolution?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          evidence_urls?: NonNullable<Json>
          fulfillment_id?: string
          fulfillment_item_id?: string | null
          id?: string
          kind?: string
          reported_by?: string | null
          resolution?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "fulfillment_exceptions_fulfillment_id_fkey"
            columns: ["fulfillment_id"]
            isOneToOne: false
            referencedRelation: "fulfillments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fulfillment_exceptions_fulfillment_item_id_fkey"
            columns: ["fulfillment_item_id"]
            isOneToOne: false
            referencedRelation: "fulfillment_items"
            referencedColumns: ["id"]
          },
        ]
      }
      fulfillment_items: {
        Row: {
          epc: string | null
          expected_qty: number
          fulfillment_id: string
          id: string
          order_item_id: string
          packed_at: string | null
          packed_qty: number
          picked_at: string | null
          picked_qty: number
          sku_id: string
        }
        ComputedFields: never
        Insert: {
          epc?: string | null
          expected_qty?: number
          fulfillment_id: string
          id?: string
          order_item_id: string
          packed_at?: string | null
          packed_qty?: number
          picked_at?: string | null
          picked_qty?: number
          sku_id: string
        }
        Update: {
          epc?: string | null
          expected_qty?: number
          fulfillment_id?: string
          id?: string
          order_item_id?: string
          packed_at?: string | null
          packed_qty?: number
          picked_at?: string | null
          picked_qty?: number
          sku_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fulfillment_items_fulfillment_id_fkey"
            columns: ["fulfillment_id"]
            isOneToOne: false
            referencedRelation: "fulfillments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fulfillment_items_order_item_id_fkey"
            columns: ["order_item_id"]
            isOneToOne: false
            referencedRelation: "commerce_order_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fulfillment_items_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      fulfillment_scans: {
        Row: {
          client_op_id: string | null
          code: string
          code_type: string
          created_at: string
          device_id: string | null
          fulfillment_id: string
          fulfillment_item_id: string | null
          id: string
          operator_id: string | null
          phase: string
          rejection_reason: string | null
          result: string
        }
        ComputedFields: never
        Insert: {
          client_op_id?: string | null
          code: string
          code_type: string
          created_at?: string
          device_id?: string | null
          fulfillment_id: string
          fulfillment_item_id?: string | null
          id?: string
          operator_id?: string | null
          phase: string
          rejection_reason?: string | null
          result: string
        }
        Update: {
          client_op_id?: string | null
          code?: string
          code_type?: string
          created_at?: string
          device_id?: string | null
          fulfillment_id?: string
          fulfillment_item_id?: string | null
          id?: string
          operator_id?: string | null
          phase?: string
          rejection_reason?: string | null
          result?: string
        }
        Relationships: [
          {
            foreignKeyName: "fulfillment_scans_device_id_fkey"
            columns: ["device_id"]
            isOneToOne: false
            referencedRelation: "inv_handheld_devices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fulfillment_scans_fulfillment_id_fkey"
            columns: ["fulfillment_id"]
            isOneToOne: false
            referencedRelation: "fulfillments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fulfillment_scans_fulfillment_item_id_fkey"
            columns: ["fulfillment_item_id"]
            isOneToOne: false
            referencedRelation: "fulfillment_items"
            referencedColumns: ["id"]
          },
        ]
      }
      fulfillment_shortages: {
        Row: {
          after_sale_id: string | null
          client_op_id: string | null
          created_at: string
          customer_responded_at: string | null
          customer_response_note: string | null
          device_id: string | null
          exception_id: string | null
          fulfillment_id: string
          fulfillment_item_id: string
          id: string
          image_ref: string | null
          location_id: string | null
          order_id: string | null
          order_item_id: string | null
          product_name: string | null
          quantity: number
          quote_snapshot: Json | null
          quote_version: string | null
          reason: string | null
          refund_goods_fen: number | null
          refund_intent_id: string | null
          refund_requested_at: string | null
          refund_shipping_fen: number | null
          refund_state: string
          refund_total_fen: number | null
          refunded_at: string | null
          reported_by: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          after_sale_id?: string | null
          client_op_id?: string | null
          created_at?: string
          customer_responded_at?: string | null
          customer_response_note?: string | null
          device_id?: string | null
          exception_id?: string | null
          fulfillment_id: string
          fulfillment_item_id: string
          id?: string
          image_ref?: string | null
          location_id?: string | null
          order_id?: string | null
          order_item_id?: string | null
          product_name?: string | null
          quantity: number
          quote_snapshot?: Json | null
          quote_version?: string | null
          reason?: string | null
          refund_goods_fen?: number | null
          refund_intent_id?: string | null
          refund_requested_at?: string | null
          refund_shipping_fen?: number | null
          refund_state?: string
          refund_total_fen?: number | null
          refunded_at?: string | null
          reported_by?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          after_sale_id?: string | null
          client_op_id?: string | null
          created_at?: string
          customer_responded_at?: string | null
          customer_response_note?: string | null
          device_id?: string | null
          exception_id?: string | null
          fulfillment_id?: string
          fulfillment_item_id?: string
          id?: string
          image_ref?: string | null
          location_id?: string | null
          order_id?: string | null
          order_item_id?: string | null
          product_name?: string | null
          quantity?: number
          quote_snapshot?: Json | null
          quote_version?: string | null
          reason?: string | null
          refund_goods_fen?: number | null
          refund_intent_id?: string | null
          refund_requested_at?: string | null
          refund_shipping_fen?: number | null
          refund_state?: string
          refund_total_fen?: number | null
          refunded_at?: string | null
          reported_by?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fulfillment_shortages_after_sale_id_fkey"
            columns: ["after_sale_id"]
            isOneToOne: false
            referencedRelation: "commerce_after_sales"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fulfillment_shortages_exception_id_fkey"
            columns: ["exception_id"]
            isOneToOne: false
            referencedRelation: "fulfillment_exceptions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fulfillment_shortages_fulfillment_id_fkey"
            columns: ["fulfillment_id"]
            isOneToOne: false
            referencedRelation: "fulfillments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fulfillment_shortages_fulfillment_item_id_fkey"
            columns: ["fulfillment_item_id"]
            isOneToOne: false
            referencedRelation: "fulfillment_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fulfillment_shortages_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fulfillment_shortages_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "commerce_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fulfillment_shortages_order_item_id_fkey"
            columns: ["order_item_id"]
            isOneToOne: false
            referencedRelation: "commerce_order_items"
            referencedColumns: ["id"]
          },
        ]
      }
      fulfillments: {
        Row: {
          claimed_at: string | null
          claimed_by: string | null
          claimed_device_id: string | null
          code: string
          created_at: string
          handed_over_at: string | null
          id: string
          location_id: string
          order_id: string
          packed_at: string | null
          packing_started_at: string | null
          picked_at: string | null
          picking_started_at: string | null
          priority: number
          status: string
          tote_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          claimed_at?: string | null
          claimed_by?: string | null
          claimed_device_id?: string | null
          code?: string
          created_at?: string
          handed_over_at?: string | null
          id?: string
          location_id: string
          order_id: string
          packed_at?: string | null
          packing_started_at?: string | null
          picked_at?: string | null
          picking_started_at?: string | null
          priority?: number
          status?: string
          tote_id?: string | null
          updated_at?: string
        }
        Update: {
          claimed_at?: string | null
          claimed_by?: string | null
          claimed_device_id?: string | null
          code?: string
          created_at?: string
          handed_over_at?: string | null
          id?: string
          location_id?: string
          order_id?: string
          packed_at?: string | null
          packing_started_at?: string | null
          picked_at?: string | null
          picking_started_at?: string | null
          priority?: number
          status?: string
          tote_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fulfillments_claimed_device_id_fkey"
            columns: ["claimed_device_id"]
            isOneToOne: false
            referencedRelation: "inv_handheld_devices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fulfillments_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fulfillments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "commerce_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fulfillments_tote_fk"
            columns: ["tote_id"]
            isOneToOne: false
            referencedRelation: "warehouse_totes"
            referencedColumns: ["id"]
          },
        ]
      }
      go_authorization_snapshots: {
        Row: {
          computed_at: string
          created_at: string
          erp_user_id: string
          go_project_ref: string
          go_user_id: string | null
          last_pulled_at: string
          payload: NonNullable<Json>
          payload_hash: string
          permission_rev: number | null
          pulled_outbox: NonNullable<Json>
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          computed_at?: string
          created_at?: string
          erp_user_id: string
          go_project_ref: string
          go_user_id?: string | null
          last_pulled_at?: string
          payload: NonNullable<Json>
          payload_hash: string
          permission_rev?: number | null
          pulled_outbox?: NonNullable<Json>
          updated_at?: string
          version?: number
        }
        Update: {
          computed_at?: string
          created_at?: string
          erp_user_id?: string
          go_project_ref?: string
          go_user_id?: string | null
          last_pulled_at?: string
          payload?: NonNullable<Json>
          payload_hash?: string
          permission_rev?: number | null
          pulled_outbox?: NonNullable<Json>
          updated_at?: string
          version?: number
        }
        Relationships: []
      }
      go_identity_links: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string
          erp_role: string | null
          erp_user_id: string | null
          go_phone_hash: string | null
          go_project_ref: string
          go_user_id: string
          id: string
          location_id: string | null
          note: string | null
          revoked_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          erp_role?: string | null
          erp_user_id?: string | null
          go_phone_hash?: string | null
          go_project_ref: string
          go_user_id: string
          id?: string
          location_id?: string | null
          note?: string | null
          revoked_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          erp_role?: string | null
          erp_user_id?: string | null
          go_phone_hash?: string | null
          go_project_ref?: string
          go_user_id?: string
          id?: string
          location_id?: string | null
          note?: string | null
          revoked_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "go_identity_links_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      go_scope_sync_outbox: {
        Row: {
          attempts: number
          change_kind: string
          created_at: string
          go_project_ref: string
          id: string
          last_error: string | null
          next_attempt_at: string
          payload: NonNullable<Json>
          status: string
          subject_key: string
          subject_type: string
          synced_at: string | null
          target_user_id: string | null
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          change_kind: string
          created_at?: string
          go_project_ref: string
          id?: string
          last_error?: string | null
          next_attempt_at?: string
          payload?: NonNullable<Json>
          status?: string
          subject_key: string
          subject_type: string
          synced_at?: string | null
          target_user_id?: string | null
          updated_at?: string
          version?: number
        }
        Update: {
          attempts?: number
          change_kind?: string
          created_at?: string
          go_project_ref?: string
          id?: string
          last_error?: string | null
          next_attempt_at?: string
          payload?: NonNullable<Json>
          status?: string
          subject_key?: string
          subject_type?: string
          synced_at?: string | null
          target_user_id?: string | null
          updated_at?: string
          version?: number
        }
        Relationships: []
      }
      go_shop_location_links: {
        Row: {
          created_at: string
          created_by: string | null
          go_project_ref: string
          go_shop_id: string
          id: string
          location_id: string
          note: string | null
          status: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          go_project_ref: string
          go_shop_id: string
          id?: string
          location_id: string
          note?: string | null
          status?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          go_project_ref?: string
          go_shop_id?: string
          id?: string
          location_id?: string
          note?: string | null
          status?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "go_shop_location_links_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      handheld_ai_consents: {
        Row: {
          allowed: boolean
          created_at: string
          decided_at: string
          device_id: string | null
          policy_version: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          allowed: boolean
          created_at?: string
          decided_at?: string
          device_id?: string | null
          policy_version: string
          user_id: string
        }
        Update: {
          allowed?: boolean
          created_at?: string
          decided_at?: string
          device_id?: string | null
          policy_version?: string
          user_id?: string
        }
        Relationships: []
      }
      handheld_item_audit: {
        Row: {
          action: string
          actor_user_id: string
          after_snapshot: Json | null
          before_snapshot: NonNullable<Json>
          changed_fields: string[]
          created_at: string
          device_id: string
          id: string
          location_id: string
          op_id: string
          sku_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_user_id: string
          after_snapshot?: Json | null
          before_snapshot: NonNullable<Json>
          changed_fields?: string[]
          created_at?: string
          device_id: string
          id?: string
          location_id: string
          op_id: string
          sku_id: string
        }
        Update: {
          action?: string
          actor_user_id?: string
          after_snapshot?: Json | null
          before_snapshot?: NonNullable<Json>
          changed_fields?: string[]
          created_at?: string
          device_id?: string
          id?: string
          location_id?: string
          op_id?: string
          sku_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "handheld_item_audit_op_id_fkey"
            columns: ["op_id"]
            isOneToOne: false
            referencedRelation: "handheld_item_ops"
            referencedColumns: ["id"]
          },
        ]
      }
      handheld_item_ops: {
        Row: {
          client_op_id: string
          created_at: string
          device_id: string
          fingerprint: string
          id: string
          location_id: string
          op_type: string
          response: NonNullable<Json>
          sku_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          client_op_id: string
          created_at?: string
          device_id: string
          fingerprint: string
          id?: string
          location_id: string
          op_type: string
          response: NonNullable<Json>
          sku_id: string
          user_id: string
        }
        Update: {
          client_op_id?: string
          created_at?: string
          device_id?: string
          fingerprint?: string
          id?: string
          location_id?: string
          op_type?: string
          response?: NonNullable<Json>
          sku_id?: string
          user_id?: string
        }
        Relationships: []
      }
      handheld_notification_reads: {
        Row: {
          created_at: string
          id: string
          notification_id: string
          read_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          notification_id: string
          read_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          notification_id?: string
          read_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "handheld_notification_reads_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "inv_handheld_notifications"
            referencedColumns: ["id"]
          },
        ]
      }
      handheld_smart_create_ops: {
        Row: {
          bound_epcs: number
          cancelled_at: string | null
          client_op_id: string
          completed_at: string | null
          created_at: string
          device_id: string
          id: string
          location_id: string
          payload_fingerprint: string
          response_json: Json | null
          sku_id: string | null
          status: string
          stock_qty: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bound_epcs?: number
          cancelled_at?: string | null
          client_op_id: string
          completed_at?: string | null
          created_at?: string
          device_id: string
          id?: string
          location_id: string
          payload_fingerprint: string
          response_json?: Json | null
          sku_id?: string | null
          status?: string
          stock_qty?: number | null
          user_id: string
        }
        Update: {
          bound_epcs?: number
          cancelled_at?: string | null
          client_op_id?: string
          completed_at?: string | null
          created_at?: string
          device_id?: string
          id?: string
          location_id?: string
          payload_fingerprint?: string
          response_json?: Json | null
          sku_id?: string | null
          status?: string
          stock_qty?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "handheld_smart_create_ops_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      handheld_youzan_item_sync_outbox: {
        Row: {
          attempts: number
          claim_token: string | null
          created_at: string
          id: string
          last_error: string | null
          lease_until: string | null
          next_attempt_at: string
          result: Json | null
          shop_id: string
          sku_id: string
          source_op_id: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          claim_token?: string | null
          created_at?: string
          id?: string
          last_error?: string | null
          lease_until?: string | null
          next_attempt_at?: string
          result?: Json | null
          shop_id: string
          sku_id: string
          source_op_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          claim_token?: string | null
          created_at?: string
          id?: string
          last_error?: string | null
          lease_until?: string | null
          next_attempt_at?: string
          result?: Json | null
          shop_id?: string
          sku_id?: string
          source_op_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "handheld_youzan_item_sync_outbox_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "handheld_youzan_item_sync_outbox_source_op_id_fkey"
            columns: ["source_op_id"]
            isOneToOne: false
            referencedRelation: "handheld_item_ops"
            referencedColumns: ["id"]
          },
        ]
      }
      handheld_youzan_release_outbox: {
        Row: {
          attempts: number
          claim_token: string | null
          created_at: string
          id: string
          last_error: string | null
          lease_until: string | null
          location_id: string
          next_attempt_at: string
          result: Json | null
          shop_id: string
          sku_id: string
          source_op_id: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          claim_token?: string | null
          created_at?: string
          id?: string
          last_error?: string | null
          lease_until?: string | null
          location_id: string
          next_attempt_at?: string
          result?: Json | null
          shop_id: string
          sku_id: string
          source_op_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          claim_token?: string | null
          created_at?: string
          id?: string
          last_error?: string | null
          lease_until?: string | null
          location_id?: string
          next_attempt_at?: string
          result?: Json | null
          shop_id?: string
          sku_id?: string
          source_op_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "handheld_youzan_release_outbox_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "handheld_youzan_release_outbox_source_op_id_fkey"
            columns: ["source_op_id"]
            isOneToOne: false
            referencedRelation: "handheld_smart_create_ops"
            referencedColumns: ["id"]
          },
        ]
      }
      integration_api_probes: {
        Row: {
          capability_key: string
          error: string | null
          gw_code: number | null
          http_status: number | null
          id: string
          latency_ms: number | null
          method: string
          ok: boolean
          platform: string
          request_params: Json | null
          response_snippet: string | null
          shop_id: string | null
          tested_at: string
          tested_by: string | null
          trace_id: string | null
          version: string
        }
        ComputedFields: never
        Insert: {
          capability_key: string
          error?: string | null
          gw_code?: number | null
          http_status?: number | null
          id?: string
          latency_ms?: number | null
          method: string
          ok?: boolean
          platform: string
          request_params?: Json | null
          response_snippet?: string | null
          shop_id?: string | null
          tested_at?: string
          tested_by?: string | null
          trace_id?: string | null
          version: string
        }
        Update: {
          capability_key?: string
          error?: string | null
          gw_code?: number | null
          http_status?: number | null
          id?: string
          latency_ms?: number | null
          method?: string
          ok?: boolean
          platform?: string
          request_params?: Json | null
          response_snippet?: string | null
          shop_id?: string | null
          tested_at?: string
          tested_by?: string | null
          trace_id?: string | null
          version?: string
        }
        Relationships: []
      }
      integration_api_registry: {
        Row: {
          capability_key: string
          capability_name: string
          created_at: string
          doc_url: string | null
          http_verb: string
          id: string
          is_overridden: boolean
          method: string
          note: string | null
          platform: string
          requirement: string
          scope: string
          sort_order: number
          token_scope: string
          updated_at: string
          updated_by: string | null
          version: string
        }
        ComputedFields: never
        Insert: {
          capability_key: string
          capability_name: string
          created_at?: string
          doc_url?: string | null
          http_verb?: string
          id?: string
          is_overridden?: boolean
          method: string
          note?: string | null
          platform: string
          requirement: string
          scope: string
          sort_order?: number
          token_scope?: string
          updated_at?: string
          updated_by?: string | null
          version: string
        }
        Update: {
          capability_key?: string
          capability_name?: string
          created_at?: string
          doc_url?: string | null
          http_verb?: string
          id?: string
          is_overridden?: boolean
          method?: string
          note?: string | null
          platform?: string
          requirement?: string
          scope?: string
          sort_order?: number
          token_scope?: string
          updated_at?: string
          updated_by?: string | null
          version?: string
        }
        Relationships: []
      }
      inv_brands: {
        Row: {
          aliases: string[]
          category_codes: string[]
          created_at: string
          entity_type: string
          id: string
          logo_url: string | null
          name: string
          name_original: string | null
          normalized_name: string
          notes: string | null
          origin_country: string | null
          origin_region: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aliases?: string[]
          category_codes?: string[]
          created_at?: string
          entity_type?: string
          id?: string
          logo_url?: string | null
          name: string
          name_original?: string | null
          normalized_name: string
          notes?: string | null
          origin_country?: string | null
          origin_region?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          aliases?: string[]
          category_codes?: string[]
          created_at?: string
          entity_type?: string
          id?: string
          logo_url?: string | null
          name?: string
          name_original?: string | null
          normalized_name?: string
          notes?: string | null
          origin_country?: string | null
          origin_region?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      inv_categories: {
        Row: {
          code: string
          created_at: string
          id: string
          is_active: boolean
          is_system: boolean
          kind: string
          name: string
          parent_id: string | null
          shipping_fragile: boolean
          sort_order: number
          updated_at: string
          youzan_hq_category_id: number | null
          youzan_hq_parent_id: number | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          id?: string
          is_active?: boolean
          is_system?: boolean
          kind?: string
          name: string
          parent_id?: string | null
          shipping_fragile?: boolean
          sort_order?: number
          updated_at?: string
          youzan_hq_category_id?: number | null
          youzan_hq_parent_id?: number | null
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          is_system?: boolean
          kind?: string
          name?: string
          parent_id?: string | null
          shipping_fragile?: boolean
          sort_order?: number
          updated_at?: string
          youzan_hq_category_id?: number | null
          youzan_hq_parent_id?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "inv_categories_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "inv_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      inv_defect_drafts: {
        Row: {
          annotations: NonNullable<Json>
          expected_updated_at: string
          image_path: string
          location_id: string
          requires_retouch: boolean
          sku_id: string
          source_path: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          annotations: NonNullable<Json>
          expected_updated_at: string
          image_path: string
          location_id: string
          requires_retouch?: boolean
          sku_id: string
          source_path: string
          updated_at?: string
          user_id: string
        }
        Update: {
          annotations?: NonNullable<Json>
          expected_updated_at?: string
          image_path?: string
          location_id?: string
          requires_retouch?: boolean
          sku_id?: string
          source_path?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "inv_defect_drafts_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inv_defect_drafts_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      inv_defect_presets: {
        Row: {
          created_at: string
          created_by: string
          explanation: string
          id: string
          location_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          explanation: string
          id?: string
          location_id: string
        }
        Update: {
          created_at?: string
          created_by?: string
          explanation?: string
          id?: string
          location_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "inv_defect_presets_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      inv_defect_retouch_receipts: {
        Row: {
          actor_user_id: string | null
          bound_sku_id: string | null
          created_at: string
          device_id: string | null
          image_path: string
          source: string
          validation_version: number
        }
        ComputedFields: never
        Insert: {
          actor_user_id?: string | null
          bound_sku_id?: string | null
          created_at?: string
          device_id?: string | null
          image_path: string
          source: string
          validation_version?: number
        }
        Update: {
          actor_user_id?: string | null
          bound_sku_id?: string | null
          created_at?: string
          device_id?: string | null
          image_path?: string
          source?: string
          validation_version?: number
        }
        Relationships: []
      }
      inv_epcs: {
        Row: {
          current_location_id: string | null
          epc: string
          first_seen_at: string
          label_batch_id: string | null
          last_seen_at: string
          sku_id: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          current_location_id?: string | null
          epc: string
          first_seen_at?: string
          label_batch_id?: string | null
          last_seen_at?: string
          sku_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          current_location_id?: string | null
          epc?: string
          first_seen_at?: string
          label_batch_id?: string | null
          last_seen_at?: string
          sku_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "inv_epcs_current_location_id_fkey"
            columns: ["current_location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inv_epcs_label_batch_id_fkey"
            columns: ["label_batch_id"]
            isOneToOne: false
            referencedRelation: "inv_label_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inv_epcs_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      inv_facets: {
        Row: {
          aliases: string[]
          category_codes: string[]
          code: string
          created_at: string
          dimension: string
          id: string
          is_active: boolean
          is_system: boolean
          name: string
          parent_id: string | null
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aliases?: string[]
          category_codes?: string[]
          code: string
          created_at?: string
          dimension: string
          id?: string
          is_active?: boolean
          is_system?: boolean
          name: string
          parent_id?: string | null
          sort_order?: number
          updated_at?: string
        }
        Update: {
          aliases?: string[]
          category_codes?: string[]
          code?: string
          created_at?: string
          dimension?: string
          id?: string
          is_active?: boolean
          is_system?: boolean
          name?: string
          parent_id?: string | null
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "inv_facets_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "inv_facets"
            referencedColumns: ["id"]
          },
        ]
      }
      inv_handheld_devices: {
        Row: {
          app_version: string | null
          capabilities: NonNullable<Json>
          created_at: string
          default_location_id: string | null
          device_code: string
          id: string
          install_id: string | null
          is_active: boolean
          label: string
          last_seen_at: string | null
          os_version: string | null
          owner_user_id: string | null
          token: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          app_version?: string | null
          capabilities?: NonNullable<Json>
          created_at?: string
          default_location_id?: string | null
          device_code: string
          id?: string
          install_id?: string | null
          is_active?: boolean
          label: string
          last_seen_at?: string | null
          os_version?: string | null
          owner_user_id?: string | null
          token: string
          updated_at?: string
        }
        Update: {
          app_version?: string | null
          capabilities?: NonNullable<Json>
          created_at?: string
          default_location_id?: string | null
          device_code?: string
          id?: string
          install_id?: string | null
          is_active?: boolean
          label?: string
          last_seen_at?: string | null
          os_version?: string | null
          owner_user_id?: string | null
          token?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "inv_handheld_devices_default_location_id_fkey"
            columns: ["default_location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      inv_handheld_diag: {
        Row: {
          app_version: string | null
          created_at: string
          device_id: string | null
          id: string
          kind: string
          message: string
          os_version: string | null
          payload: NonNullable<Json>
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          app_version?: string | null
          created_at?: string
          device_id?: string | null
          id?: string
          kind: string
          message: string
          os_version?: string | null
          payload?: NonNullable<Json>
          user_id?: string | null
        }
        Update: {
          app_version?: string | null
          created_at?: string
          device_id?: string | null
          id?: string
          kind?: string
          message?: string
          os_version?: string | null
          payload?: NonNullable<Json>
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inv_handheld_diag_device_id_fkey"
            columns: ["device_id"]
            isOneToOne: false
            referencedRelation: "inv_handheld_devices"
            referencedColumns: ["id"]
          },
        ]
      }
      inv_handheld_notifications: {
        Row: {
          action_status: string | null
          audience: string
          change_seq: number | null
          change_xid: unknown
          device_id: string | null
          id: string
          kind: string
          location_id: string | null
          payload: NonNullable<Json>
          ref_id: string | null
          ref_type: string | null
          title: string | null
          ts: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action_status?: string | null
          audience?: string
          change_seq?: number | null
          change_xid?: unknown
          device_id?: string | null
          id?: string
          kind: string
          location_id?: string | null
          payload?: NonNullable<Json>
          ref_id?: string | null
          ref_type?: string | null
          title?: string | null
          ts?: string
          user_id?: string | null
        }
        Update: {
          action_status?: string | null
          audience?: string
          change_seq?: number | null
          change_xid?: unknown
          device_id?: string | null
          id?: string
          kind?: string
          location_id?: string | null
          payload?: NonNullable<Json>
          ref_id?: string | null
          ref_type?: string | null
          title?: string | null
          ts?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inv_handheld_notifications_device_id_fkey"
            columns: ["device_id"]
            isOneToOne: false
            referencedRelation: "inv_handheld_devices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inv_handheld_notifications_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      inv_handheld_op_log: {
        Row: {
          client_op_id: string
          created_at: string
          device_id: string
          id: string
          op_type: string
          request_hash: string | null
          response_json: Json | null
          response_status: number
        }
        ComputedFields: never
        Insert: {
          client_op_id: string
          created_at?: string
          device_id: string
          id?: string
          op_type: string
          request_hash?: string | null
          response_json?: Json | null
          response_status?: number
        }
        Update: {
          client_op_id?: string
          created_at?: string
          device_id?: string
          id?: string
          op_type?: string
          request_hash?: string | null
          response_json?: Json | null
          response_status?: number
        }
        Relationships: [
          {
            foreignKeyName: "inv_handheld_op_log_device_id_fkey"
            columns: ["device_id"]
            isOneToOne: false
            referencedRelation: "inv_handheld_devices"
            referencedColumns: ["id"]
          },
        ]
      }
      inv_inbound_lines: {
        Row: {
          created_at: string
          id: string
          order_id: string
          qty: number
          sku_id: string
          subtotal: number
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          order_id: string
          qty: number
          sku_id: string
          subtotal?: number
          unit_price?: number
        }
        Update: {
          created_at?: string
          id?: string
          order_id?: string
          qty?: number
          sku_id?: string
          subtotal?: number
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "inv_inbound_lines_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "inv_inbound_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inv_inbound_lines_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      inv_inbound_orders: {
        Row: {
          created_at: string
          device_id: string | null
          id: string
          location_id: string | null
          notes: string | null
          operator: string | null
          scanned_at: string
          source: string | null
          total_qty: number
          total_value_cny: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device_id?: string | null
          id?: string
          location_id?: string | null
          notes?: string | null
          operator?: string | null
          scanned_at?: string
          source?: string | null
          total_qty?: number
          total_value_cny?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          device_id?: string | null
          id?: string
          location_id?: string | null
          notes?: string | null
          operator?: string | null
          scanned_at?: string
          source?: string | null
          total_qty?: number
          total_value_cny?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "inv_inbound_orders_device_id_fkey"
            columns: ["device_id"]
            isOneToOne: false
            referencedRelation: "inv_handheld_devices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inv_inbound_orders_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      inv_label_batches: {
        Row: {
          created_at: string
          id: string
          notes: string | null
          operator: string | null
          parcel_item_id: string | null
          printed_at: string
          qty: number
          sku_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          notes?: string | null
          operator?: string | null
          parcel_item_id?: string | null
          printed_at?: string
          qty: number
          sku_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          notes?: string | null
          operator?: string | null
          parcel_item_id?: string | null
          printed_at?: string
          qty?: number
          sku_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "inv_label_batches_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      inv_label_templates: {
        Row: {
          created_at: string
          created_by: string | null
          elements: NonNullable<Json>
          height_mm: number
          id: string
          is_default: boolean
          name: string
          print_type: string
          updated_at: string
          updated_by: string | null
          version: number
          width_mm: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          elements?: NonNullable<Json>
          height_mm?: number
          id?: string
          is_default?: boolean
          name: string
          print_type?: string
          updated_at?: string
          updated_by?: string | null
          version?: number
          width_mm?: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          elements?: NonNullable<Json>
          height_mm?: number
          id?: string
          is_default?: boolean
          name?: string
          print_type?: string
          updated_at?: string
          updated_by?: string | null
          version?: number
          width_mm?: number
        }
        Relationships: []
      }
      inv_listing_image_jobs: {
        Row: {
          ai_actor_user_id: string | null
          ai_policy_version: string | null
          attempts: number
          claim_token: string | null
          completed_at: string | null
          created_at: string
          id: string
          last_error: string | null
          lease_until: string | null
          locked_at: string | null
          locked_by: string | null
          next_run_at: string
          readiness_revision: number | null
          sku_id: string
          source_bucket: string
          source_index: number
          source_path: string
          status: string
          target_bucket: string
          target_path: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ai_actor_user_id?: string | null
          ai_policy_version?: string | null
          attempts?: number
          claim_token?: string | null
          completed_at?: string | null
          created_at?: string
          id?: string
          last_error?: string | null
          lease_until?: string | null
          locked_at?: string | null
          locked_by?: string | null
          next_run_at?: string
          readiness_revision?: number | null
          sku_id: string
          source_bucket: string
          source_index?: number
          source_path: string
          status?: string
          target_bucket?: string
          target_path?: string | null
          updated_at?: string
        }
        Update: {
          ai_actor_user_id?: string | null
          ai_policy_version?: string | null
          attempts?: number
          claim_token?: string | null
          completed_at?: string | null
          created_at?: string
          id?: string
          last_error?: string | null
          lease_until?: string | null
          locked_at?: string | null
          locked_by?: string | null
          next_run_at?: string
          readiness_revision?: number | null
          sku_id?: string
          source_bucket?: string
          source_index?: number
          source_path?: string
          status?: string
          target_bucket?: string
          target_path?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "inv_listing_image_jobs_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      inv_locations: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          kind: string
          name: string
          notes: string | null
          shop_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          kind: string
          name: string
          notes?: string | null
          shop_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          kind?: string
          name?: string
          notes?: string | null
          shop_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "inv_locations_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: true
            referencedRelation: "youzan_shops"
            referencedColumns: ["id"]
          },
        ]
      }
      inv_product_content: {
        Row: {
          auto_backfill_backup: Json | null
          auto_sources: Json | null
          draft_blocks: NonNullable<Json>
          published_blocks: NonNullable<Json>
          published_version: number | null
          sku_id: string
          updated_at: string
          updated_by: string
          version: number
        }
        ComputedFields: never
        Insert: {
          auto_backfill_backup?: Json | null
          auto_sources?: Json | null
          draft_blocks?: NonNullable<Json>
          published_blocks?: NonNullable<Json>
          published_version?: number | null
          sku_id: string
          updated_at?: string
          updated_by: string
          version?: number
        }
        Update: {
          auto_backfill_backup?: Json | null
          auto_sources?: Json | null
          draft_blocks?: NonNullable<Json>
          published_blocks?: NonNullable<Json>
          published_version?: number | null
          sku_id?: string
          updated_at?: string
          updated_by?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "inv_product_content_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: true
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      inv_product_content_image_jobs: {
        Row: {
          ai_actor_user_id: string | null
          ai_policy_version: string | null
          attempts: number
          block_id: string
          claim_token: string | null
          created_at: string
          id: string
          last_error: string | null
          lease_until: string | null
          next_run_at: string
          sku_id: string
          source_path: string
          status: string
          target_path: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ai_actor_user_id?: string | null
          ai_policy_version?: string | null
          attempts?: number
          block_id: string
          claim_token?: string | null
          created_at?: string
          id?: string
          last_error?: string | null
          lease_until?: string | null
          next_run_at?: string
          sku_id: string
          source_path: string
          status?: string
          target_path?: string | null
          updated_at?: string
        }
        Update: {
          ai_actor_user_id?: string | null
          ai_policy_version?: string | null
          attempts?: number
          block_id?: string
          claim_token?: string | null
          created_at?: string
          id?: string
          last_error?: string | null
          lease_until?: string | null
          next_run_at?: string
          sku_id?: string
          source_path?: string
          status?: string
          target_path?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "inv_product_content_image_jobs_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      inv_product_content_ops: {
        Row: {
          client_op_id: string
          created_at: string
          device_id: string
          location_id: string
          request: NonNullable<Json>
          response: NonNullable<Json>
          sku_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          client_op_id: string
          created_at?: string
          device_id: string
          location_id: string
          request: NonNullable<Json>
          response: NonNullable<Json>
          sku_id: string
          user_id: string
        }
        Update: {
          client_op_id?: string
          created_at?: string
          device_id?: string
          location_id?: string
          request?: NonNullable<Json>
          response?: NonNullable<Json>
          sku_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "inv_product_content_ops_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      inv_sku_classifications: {
        Row: {
          alternative_categories: NonNullable<Json>
          attribute_confidence: NonNullable<Json>
          attributes: NonNullable<Json>
          brand_candidate_text: string | null
          brand_id: string | null
          category_code: string
          clarification_requests: NonNullable<Json>
          confidence: number | null
          corrected_at: string | null
          corrected_by: string | null
          corrected_category_code: string | null
          created_at: string
          created_by: string | null
          evidence: NonNullable<Json>
          facet_predictions: NonNullable<Json>
          id: string
          image_count: number
          ip_candidate_text: string | null
          ip_id: string | null
          model: string
          normalized_result: NonNullable<Json>
          predicted_category_code: string | null
          prompt_version: string
          raw_result: NonNullable<Json>
          sku_id: string | null
          source: string
          status: string
          taxonomy_version: string
          unmatched_facets: NonNullable<Json>
          updated_at: string
          warning: string | null
        }
        ComputedFields: never
        Insert: {
          alternative_categories?: NonNullable<Json>
          attribute_confidence?: NonNullable<Json>
          attributes?: NonNullable<Json>
          brand_candidate_text?: string | null
          brand_id?: string | null
          category_code: string
          clarification_requests?: NonNullable<Json>
          confidence?: number | null
          corrected_at?: string | null
          corrected_by?: string | null
          corrected_category_code?: string | null
          created_at?: string
          created_by?: string | null
          evidence?: NonNullable<Json>
          facet_predictions?: NonNullable<Json>
          id?: string
          image_count?: number
          ip_candidate_text?: string | null
          ip_id?: string | null
          model: string
          normalized_result?: NonNullable<Json>
          predicted_category_code?: string | null
          prompt_version: string
          raw_result?: NonNullable<Json>
          sku_id?: string | null
          source?: string
          status?: string
          taxonomy_version: string
          unmatched_facets?: NonNullable<Json>
          updated_at?: string
          warning?: string | null
        }
        Update: {
          alternative_categories?: NonNullable<Json>
          attribute_confidence?: NonNullable<Json>
          attributes?: NonNullable<Json>
          brand_candidate_text?: string | null
          brand_id?: string | null
          category_code?: string
          clarification_requests?: NonNullable<Json>
          confidence?: number | null
          corrected_at?: string | null
          corrected_by?: string | null
          corrected_category_code?: string | null
          created_at?: string
          created_by?: string | null
          evidence?: NonNullable<Json>
          facet_predictions?: NonNullable<Json>
          id?: string
          image_count?: number
          ip_candidate_text?: string | null
          ip_id?: string | null
          model?: string
          normalized_result?: NonNullable<Json>
          predicted_category_code?: string | null
          prompt_version?: string
          raw_result?: NonNullable<Json>
          sku_id?: string | null
          source?: string
          status?: string
          taxonomy_version?: string
          unmatched_facets?: NonNullable<Json>
          updated_at?: string
          warning?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inv_sku_classifications_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "inv_brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inv_sku_classifications_ip_id_fkey"
            columns: ["ip_id"]
            isOneToOne: false
            referencedRelation: "inv_brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inv_sku_classifications_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      inv_sku_duplicate_revocations: {
        Row: {
          after_snapshot: Json | null
          before_snapshot: NonNullable<Json>
          created_at: string
          duplicate_sku_id: string
          id: string
          kept_sku_id: string
          location_id: string
          reason: string
        }
        ComputedFields: never
        Insert: {
          after_snapshot?: Json | null
          before_snapshot: NonNullable<Json>
          created_at?: string
          duplicate_sku_id: string
          id?: string
          kept_sku_id: string
          location_id: string
          reason: string
        }
        Update: {
          after_snapshot?: Json | null
          before_snapshot?: NonNullable<Json>
          created_at?: string
          duplicate_sku_id?: string
          id?: string
          kept_sku_id?: string
          location_id?: string
          reason?: string
        }
        Relationships: [
          {
            foreignKeyName: "inv_sku_duplicate_revocations_duplicate_sku_id_fkey"
            columns: ["duplicate_sku_id"]
            isOneToOne: true
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inv_sku_duplicate_revocations_kept_sku_id_fkey"
            columns: ["kept_sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      inv_sku_facets: {
        Row: {
          confidence: number | null
          created_at: string
          created_by: string | null
          facet_id: string
          sku_id: string
          source: string
        }
        ComputedFields: never
        Insert: {
          confidence?: number | null
          created_at?: string
          created_by?: string | null
          facet_id: string
          sku_id: string
          source?: string
        }
        Update: {
          confidence?: number | null
          created_at?: string
          created_by?: string | null
          facet_id?: string
          sku_id?: string
          source?: string
        }
        Relationships: [
          {
            foreignKeyName: "inv_sku_facets_facet_id_fkey"
            columns: ["facet_id"]
            isOneToOne: false
            referencedRelation: "inv_facets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inv_sku_facets_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      inv_skus: {
        Row: {
          ai_suggested_price: number | null
          attribute_confidence: NonNullable<Json>
          attributes: NonNullable<Json>
          barcode: string | null
          brand_candidate_text: string | null
          brand_id: string | null
          bundle_items: NonNullable<Json>
          category: string
          category_confidence: number | null
          category_source: string
          clarification_requests: NonNullable<Json>
          classification_status: string
          created_at: string
          default_shop_ids: string[]
          defect_annotations: NonNullable<Json>
          discount_eligible: boolean
          epc: string
          fankuang_override: boolean | null
          featured_stamp: string | null
          grade: string | null
          id: string
          image_paths: string[]
          image_processing_status: string
          image_processing_updated_at: string | null
          image_url: string | null
          inventory_policy: string
          inventory_version: number
          ip_candidate_text: string | null
          ip_id: string | null
          is_custom_price: boolean
          is_display: boolean
          keywords: string[]
          kind: string
          measured_at: string | null
          measured_by: string | null
          measurement_depth_cm: number | null
          measurement_diameter_cm: number | null
          measurement_height_cm: number | null
          measurement_revision: number
          measurement_width_cm: number | null
          name: string
          notes: string | null
          notice_tags: string[]
          pack_pieces: number | null
          price_tier: number
          recognition_request_id: string | null
          sale_ownership: string
          sales_state: string
          settlement_party_ref: string | null
          sku_code: string | null
          sku_scope: string
          status: string
          stock_qty: number
          updated_at: string
          weight_g: number | null
        }
        ComputedFields: never
        Insert: {
          ai_suggested_price?: number | null
          attribute_confidence?: NonNullable<Json>
          attributes?: NonNullable<Json>
          barcode?: string | null
          brand_candidate_text?: string | null
          brand_id?: string | null
          bundle_items?: NonNullable<Json>
          category: string
          category_confidence?: number | null
          category_source?: string
          clarification_requests?: NonNullable<Json>
          classification_status?: string
          created_at?: string
          default_shop_ids?: string[]
          defect_annotations?: NonNullable<Json>
          discount_eligible?: boolean
          epc: string
          fankuang_override?: boolean | null
          featured_stamp?: string | null
          grade?: string | null
          id?: string
          image_paths?: string[]
          image_processing_status?: string
          image_processing_updated_at?: string | null
          image_url?: string | null
          inventory_policy?: string
          inventory_version?: number
          ip_candidate_text?: string | null
          ip_id?: string | null
          is_custom_price?: boolean
          is_display?: boolean
          keywords?: string[]
          kind?: string
          measured_at?: string | null
          measured_by?: string | null
          measurement_depth_cm?: number | null
          measurement_diameter_cm?: number | null
          measurement_height_cm?: number | null
          measurement_revision?: number
          measurement_width_cm?: number | null
          name: string
          notes?: string | null
          notice_tags?: string[]
          pack_pieces?: number | null
          price_tier: number
          recognition_request_id?: string | null
          sale_ownership?: string
          sales_state?: string
          settlement_party_ref?: string | null
          sku_code?: string | null
          sku_scope?: string
          status?: string
          stock_qty?: number
          updated_at?: string
          weight_g?: number | null
        }
        Update: {
          ai_suggested_price?: number | null
          attribute_confidence?: NonNullable<Json>
          attributes?: NonNullable<Json>
          barcode?: string | null
          brand_candidate_text?: string | null
          brand_id?: string | null
          bundle_items?: NonNullable<Json>
          category?: string
          category_confidence?: number | null
          category_source?: string
          clarification_requests?: NonNullable<Json>
          classification_status?: string
          created_at?: string
          default_shop_ids?: string[]
          defect_annotations?: NonNullable<Json>
          discount_eligible?: boolean
          epc?: string
          fankuang_override?: boolean | null
          featured_stamp?: string | null
          grade?: string | null
          id?: string
          image_paths?: string[]
          image_processing_status?: string
          image_processing_updated_at?: string | null
          image_url?: string | null
          inventory_policy?: string
          inventory_version?: number
          ip_candidate_text?: string | null
          ip_id?: string | null
          is_custom_price?: boolean
          is_display?: boolean
          keywords?: string[]
          kind?: string
          measured_at?: string | null
          measured_by?: string | null
          measurement_depth_cm?: number | null
          measurement_diameter_cm?: number | null
          measurement_height_cm?: number | null
          measurement_revision?: number
          measurement_width_cm?: number | null
          name?: string
          notes?: string | null
          notice_tags?: string[]
          pack_pieces?: number | null
          price_tier?: number
          recognition_request_id?: string | null
          sale_ownership?: string
          sales_state?: string
          settlement_party_ref?: string | null
          sku_code?: string | null
          sku_scope?: string
          status?: string
          stock_qty?: number
          updated_at?: string
          weight_g?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "inv_skus_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "inv_brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inv_skus_ip_id_fkey"
            columns: ["ip_id"]
            isOneToOne: false
            referencedRelation: "inv_brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inv_skus_recognition_request_id_fkey"
            columns: ["recognition_request_id"]
            isOneToOne: false
            referencedRelation: "inv_sku_classifications"
            referencedColumns: ["id"]
          },
        ]
      }
      inv_stock_movements: {
        Row: {
          balance_after: number
          created_at: string
          created_by: string | null
          delta: number
          epc: string | null
          id: string
          location_id: string
          note: string | null
          ref_id: string | null
          ref_type: string
          sku_id: string
        }
        ComputedFields: never
        Insert: {
          balance_after: number
          created_at?: string
          created_by?: string | null
          delta: number
          epc?: string | null
          id?: string
          location_id: string
          note?: string | null
          ref_id?: string | null
          ref_type: string
          sku_id: string
        }
        Update: {
          balance_after?: number
          created_at?: string
          created_by?: string | null
          delta?: number
          epc?: string | null
          id?: string
          location_id?: string
          note?: string | null
          ref_id?: string | null
          ref_type?: string
          sku_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "inv_stock_movements_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inv_stock_movements_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      inv_stocks: {
        Row: {
          location_id: string
          qty: number
          sku_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          location_id: string
          qty?: number
          sku_id: string
          updated_at?: string
        }
        Update: {
          location_id?: string
          qty?: number
          sku_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "inv_stocks_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inv_stocks_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      inv_unclaimed_epcs: {
        Row: {
          created_at: string
          epc: string
          hits: number
          last_seen_at: string
          last_seen_location_id: string | null
          note: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          epc: string
          hits?: number
          last_seen_at?: string
          last_seen_location_id?: string | null
          note?: string | null
        }
        Update: {
          created_at?: string
          epc?: string
          hits?: number
          last_seen_at?: string
          last_seen_location_id?: string | null
          note?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inv_unclaimed_epcs_last_seen_location_id_fkey"
            columns: ["last_seen_location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_reservation_lines: {
        Row: {
          created_at: string
          id: string
          location_id: string
          order_item_id: string
          quantity: number
          reservation_id: string
          stock_sku_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          location_id: string
          order_item_id: string
          quantity: number
          reservation_id: string
          stock_sku_id: string
        }
        Update: {
          created_at?: string
          id?: string
          location_id?: string
          order_item_id?: string
          quantity?: number
          reservation_id?: string
          stock_sku_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "inventory_reservation_lines_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_reservation_lines_order_item_id_fkey"
            columns: ["order_item_id"]
            isOneToOne: false
            referencedRelation: "commerce_order_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_reservation_lines_reservation_id_fkey"
            columns: ["reservation_id"]
            isOneToOne: false
            referencedRelation: "inventory_reservations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_reservation_lines_stock_sku_id_fkey"
            columns: ["stock_sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_reservations: {
        Row: {
          consumed_at: string | null
          created_at: string
          expires_at: string
          id: string
          listing_id: string
          location_id: string
          order_id: string
          quantity: number
          released_at: string | null
          sku_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          consumed_at?: string | null
          created_at?: string
          expires_at: string
          id?: string
          listing_id: string
          location_id: string
          order_id: string
          quantity?: number
          released_at?: string | null
          sku_id: string
          status?: string
        }
        Update: {
          consumed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          listing_id?: string
          location_id?: string
          order_id?: string
          quantity?: number
          released_at?: string | null
          sku_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "inventory_reservations_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "commerce_listings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_reservations_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "storefront_ready_listings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_reservations_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_reservations_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "commerce_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_reservations_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_sale_events: {
        Row: {
          epc: string | null
          error: string | null
          event_type: string
          event_version: number
          id: string
          processed_at: string | null
          raw_payload: NonNullable<Json>
          received_at: string
          sku_id: string | null
          source_channel: string
          source_order_id: string
          source_shop_id: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          epc?: string | null
          error?: string | null
          event_type: string
          event_version?: number
          id?: string
          processed_at?: string | null
          raw_payload?: NonNullable<Json>
          received_at?: string
          sku_id?: string | null
          source_channel: string
          source_order_id: string
          source_shop_id?: string | null
          status?: string
        }
        Update: {
          epc?: string | null
          error?: string | null
          event_type?: string
          event_version?: number
          id?: string
          processed_at?: string | null
          raw_payload?: NonNullable<Json>
          received_at?: string
          sku_id?: string | null
          source_channel?: string
          source_order_id?: string
          source_shop_id?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "inventory_sale_events_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      japan_parcel_items: {
        Row: {
          addon_service: string | null
          arrival_photo_urls: NonNullable<Json>
          condition: string | null
          created_at: string
          created_by: string | null
          domestic_freight_jpy: number | null
          exchange_rate: number | null
          freight_diff_jpy: number | null
          id: string
          item_image_url: string | null
          item_price_jpy: number | null
          item_title: string | null
          item_title_cn: string | null
          item_total_cny: number | null
          item_total_jpy: number | null
          merchant_order_no: string | null
          notes: string | null
          pack_pieces: number | null
          pack_pieces_source: string | null
          pack_unit_note: string | null
          parent_id: string
          pay_at: string | null
          pay_method: string | null
          position: number
          quantity: number | null
          raw_payload: Json | null
          service_fee_jpy: number | null
          source_platform: string | null
          sub_order_no: string | null
          system_code: string | null
          tariff_category: string | null
          tariff_rate: number | null
          unit_price_jpy: number | null
          updated_at: string
          weight_g: number | null
        }
        ComputedFields: never
        Insert: {
          addon_service?: string | null
          arrival_photo_urls?: NonNullable<Json>
          condition?: string | null
          created_at?: string
          created_by?: string | null
          domestic_freight_jpy?: number | null
          exchange_rate?: number | null
          freight_diff_jpy?: number | null
          id?: string
          item_image_url?: string | null
          item_price_jpy?: number | null
          item_title?: string | null
          item_title_cn?: string | null
          item_total_cny?: number | null
          item_total_jpy?: number | null
          merchant_order_no?: string | null
          notes?: string | null
          pack_pieces?: number | null
          pack_pieces_source?: string | null
          pack_unit_note?: string | null
          parent_id: string
          pay_at?: string | null
          pay_method?: string | null
          position?: number
          quantity?: number | null
          raw_payload?: Json | null
          service_fee_jpy?: number | null
          source_platform?: string | null
          sub_order_no?: string | null
          system_code?: string | null
          tariff_category?: string | null
          tariff_rate?: number | null
          unit_price_jpy?: number | null
          updated_at?: string
          weight_g?: number | null
        }
        Update: {
          addon_service?: string | null
          arrival_photo_urls?: NonNullable<Json>
          condition?: string | null
          created_at?: string
          created_by?: string | null
          domestic_freight_jpy?: number | null
          exchange_rate?: number | null
          freight_diff_jpy?: number | null
          id?: string
          item_image_url?: string | null
          item_price_jpy?: number | null
          item_title?: string | null
          item_title_cn?: string | null
          item_total_cny?: number | null
          item_total_jpy?: number | null
          merchant_order_no?: string | null
          notes?: string | null
          pack_pieces?: number | null
          pack_pieces_source?: string | null
          pack_unit_note?: string | null
          parent_id?: string
          pay_at?: string | null
          pay_method?: string | null
          position?: number
          quantity?: number | null
          raw_payload?: Json | null
          service_fee_jpy?: number | null
          source_platform?: string | null
          sub_order_no?: string | null
          system_code?: string | null
          tariff_category?: string | null
          tariff_rate?: number | null
          unit_price_jpy?: number | null
          updated_at?: string
          weight_g?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "japan_parcel_items_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "japan_parcels"
            referencedColumns: ["id"]
          },
        ]
      }
      japan_parcels: {
        Row: {
          account_id: string | null
          category: string | null
          completeness: number
          created_at: string
          created_by: string | null
          deleted_at: string | null
          domestic_freight_jpy: number | null
          eta: string | null
          exchange_rate: number | null
          grand_total_cny: number | null
          grand_total_jpy: number | null
          id: string
          intl_charge_method: string | null
          intl_exchange_rate: number | null
          intl_freight_jpy: number | null
          intl_keep_packaging_jpy: number | null
          intl_merchant_order_no: string | null
          intl_merge_fee_jpy: number | null
          intl_pay_at: string | null
          intl_pay_method: string | null
          intl_photo_fee_jpy: number | null
          intl_points_used: number | null
          intl_reinforce_jpy: number | null
          intl_send_fee_jpy: number | null
          intl_ship_method: string | null
          intl_total_cny: number | null
          intl_total_jpy: number | null
          is_problem: boolean
          item_image_url: string | null
          item_title: string | null
          item_title_cn: string | null
          max_side_cm: number | null
          notes: string | null
          price_jpy: number | null
          purchased_at: string | null
          raw_payload: Json | null
          received_at: string | null
          receiver_address: string | null
          receiver_name: string | null
          receiver_phone: string | null
          seller: string | null
          service_fee_jpy: number | null
          source: string
          source_order_no: string | null
          status: string
          status_text: string | null
          status_timeline: Json | null
          storage_days: number | null
          system_code: string | null
          tariff_cny: number | null
          tariff_jpy: number | null
          total_cny: number | null
          total_jpy: number | null
          total_weight_g: number | null
          tracking_no: string | null
          updated_at: string
          volume_cm3: number | null
          warehouse_location: string | null
          weight_g: number | null
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          category?: string | null
          completeness?: number
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          domestic_freight_jpy?: number | null
          eta?: string | null
          exchange_rate?: number | null
          grand_total_cny?: number | null
          grand_total_jpy?: number | null
          id?: string
          intl_charge_method?: string | null
          intl_exchange_rate?: number | null
          intl_freight_jpy?: number | null
          intl_keep_packaging_jpy?: number | null
          intl_merchant_order_no?: string | null
          intl_merge_fee_jpy?: number | null
          intl_pay_at?: string | null
          intl_pay_method?: string | null
          intl_photo_fee_jpy?: number | null
          intl_points_used?: number | null
          intl_reinforce_jpy?: number | null
          intl_send_fee_jpy?: number | null
          intl_ship_method?: string | null
          intl_total_cny?: number | null
          intl_total_jpy?: number | null
          is_problem?: boolean
          item_image_url?: string | null
          item_title?: string | null
          item_title_cn?: string | null
          max_side_cm?: number | null
          notes?: string | null
          price_jpy?: number | null
          purchased_at?: string | null
          raw_payload?: Json | null
          received_at?: string | null
          receiver_address?: string | null
          receiver_name?: string | null
          receiver_phone?: string | null
          seller?: string | null
          service_fee_jpy?: number | null
          source?: string
          source_order_no?: string | null
          status?: string
          status_text?: string | null
          status_timeline?: Json | null
          storage_days?: number | null
          system_code?: string | null
          tariff_cny?: number | null
          tariff_jpy?: number | null
          total_cny?: number | null
          total_jpy?: number | null
          total_weight_g?: number | null
          tracking_no?: string | null
          updated_at?: string
          volume_cm3?: number | null
          warehouse_location?: string | null
          weight_g?: number | null
        }
        Update: {
          account_id?: string | null
          category?: string | null
          completeness?: number
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          domestic_freight_jpy?: number | null
          eta?: string | null
          exchange_rate?: number | null
          grand_total_cny?: number | null
          grand_total_jpy?: number | null
          id?: string
          intl_charge_method?: string | null
          intl_exchange_rate?: number | null
          intl_freight_jpy?: number | null
          intl_keep_packaging_jpy?: number | null
          intl_merchant_order_no?: string | null
          intl_merge_fee_jpy?: number | null
          intl_pay_at?: string | null
          intl_pay_method?: string | null
          intl_photo_fee_jpy?: number | null
          intl_points_used?: number | null
          intl_reinforce_jpy?: number | null
          intl_send_fee_jpy?: number | null
          intl_ship_method?: string | null
          intl_total_cny?: number | null
          intl_total_jpy?: number | null
          is_problem?: boolean
          item_image_url?: string | null
          item_title?: string | null
          item_title_cn?: string | null
          max_side_cm?: number | null
          notes?: string | null
          price_jpy?: number | null
          purchased_at?: string | null
          raw_payload?: Json | null
          received_at?: string | null
          receiver_address?: string | null
          receiver_name?: string | null
          receiver_phone?: string | null
          seller?: string | null
          service_fee_jpy?: number | null
          source?: string
          source_order_no?: string | null
          status?: string
          status_text?: string | null
          status_timeline?: Json | null
          storage_days?: number | null
          system_code?: string | null
          tariff_cny?: number | null
          tariff_jpy?: number | null
          total_cny?: number | null
          total_jpy?: number | null
          total_weight_g?: number | null
          tracking_no?: string | null
          updated_at?: string
          volume_cm3?: number | null
          warehouse_location?: string | null
          weight_g?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "japan_parcels_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "meruki_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      listing_readiness: {
        Row: {
          auto_content_version: number | null
          content_mode: string | null
          content_revision: number | null
          content_sources: NonNullable<Json>
          content_status: string
          created_at: string
          image_ai_actor: string | null
          image_ai_policy: string | null
          image_input_revision: number
          image_plan: string | null
          image_plan_at: string | null
          image_revision: number | null
          image_status: string
          images_settled: boolean
          input_revision: number
          last_error: string | null
          recognition_revision: number | null
          recognition_status: string
          sku_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auto_content_version?: number | null
          content_mode?: string | null
          content_revision?: number | null
          content_sources?: NonNullable<Json>
          content_status?: string
          created_at?: string
          image_ai_actor?: string | null
          image_ai_policy?: string | null
          image_input_revision?: number
          image_plan?: string | null
          image_plan_at?: string | null
          image_revision?: number | null
          image_status?: string
          images_settled?: boolean
          input_revision?: number
          last_error?: string | null
          recognition_revision?: number | null
          recognition_status?: string
          sku_id: string
          updated_at?: string
        }
        Update: {
          auto_content_version?: number | null
          content_mode?: string | null
          content_revision?: number | null
          content_sources?: NonNullable<Json>
          content_status?: string
          created_at?: string
          image_ai_actor?: string | null
          image_ai_policy?: string | null
          image_input_revision?: number
          image_plan?: string | null
          image_plan_at?: string | null
          image_revision?: number | null
          image_status?: string
          images_settled?: boolean
          input_revision?: number
          last_error?: string | null
          recognition_revision?: number | null
          recognition_status?: string
          sku_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "listing_readiness_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: true
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      measurement_mutations: {
        Row: {
          actor_id: string
          client_op_id: string
          created_at: string
          expected_revision: number
          fingerprint: NonNullable<Json>
          id: string
          location_id: string | null
          result: NonNullable<Json>
          sku_id: string
        }
        ComputedFields: never
        Insert: {
          actor_id: string
          client_op_id: string
          created_at?: string
          expected_revision: number
          fingerprint: NonNullable<Json>
          id?: string
          location_id?: string | null
          result: NonNullable<Json>
          sku_id: string
        }
        Update: {
          actor_id?: string
          client_op_id?: string
          created_at?: string
          expected_revision?: number
          fingerprint?: NonNullable<Json>
          id?: string
          location_id?: string | null
          result?: NonNullable<Json>
          sku_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "measurement_mutations_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      measurement_task_dismissals: {
        Row: {
          created_at: string
          id: string
          location_id: string
          request_version: string
          task_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          location_id: string
          request_version: string
          task_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          location_id?: string
          request_version?: string
          task_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "measurement_task_dismissals_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "measurement_task_dismissals_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "product_measurement_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      member_onboarding_jobs: {
        Row: {
          attempts: number
          checks: NonNullable<Json>
          claim_token: string | null
          created_at: string
          kdt_id: number
          last_notice_key: string | null
          lease_until: string | null
          parent_kdt_id: number | null
          reason: string | null
          retry_after: string | null
          revision: number
          shop_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          checks?: NonNullable<Json>
          claim_token?: string | null
          created_at?: string
          kdt_id: number
          last_notice_key?: string | null
          lease_until?: string | null
          parent_kdt_id?: number | null
          reason?: string | null
          retry_after?: string | null
          revision?: number
          shop_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          checks?: NonNullable<Json>
          claim_token?: string | null
          created_at?: string
          kdt_id?: number
          last_notice_key?: string | null
          lease_until?: string | null
          parent_kdt_id?: number | null
          reason?: string | null
          retry_after?: string | null
          revision?: number
          shop_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "member_onboarding_jobs_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: true
            referencedRelation: "youzan_shops"
            referencedColumns: ["id"]
          },
        ]
      }
      meruki_accounts: {
        Row: {
          cookie_expires_at: string | null
          created_at: string
          display_name: string | null
          id: string
          ingest_token: string
          last_error: string | null
          last_login_at: string | null
          last_login_status: string | null
          password_encrypted: string
          session_cookie: string | null
          updated_at: string
          username: string
        }
        ComputedFields: never
        Insert: {
          cookie_expires_at?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          ingest_token?: string
          last_error?: string | null
          last_login_at?: string | null
          last_login_status?: string | null
          password_encrypted: string
          session_cookie?: string | null
          updated_at?: string
          username: string
        }
        Update: {
          cookie_expires_at?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          ingest_token?: string
          last_error?: string | null
          last_login_at?: string | null
          last_login_status?: string | null
          password_encrypted?: string
          session_cookie?: string | null
          updated_at?: string
          username?: string
        }
        Relationships: []
      }
      meruki_raw_captures: {
        Row: {
          account_id: string | null
          captured_at: string
          id: string
          payload: NonNullable<Json>
          recognized: boolean
          source_url: string
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          captured_at?: string
          id?: string
          payload: NonNullable<Json>
          recognized?: boolean
          source_url: string
        }
        Update: {
          account_id?: string | null
          captured_at?: string
          id?: string
          payload?: NonNullable<Json>
          recognized?: boolean
          source_url?: string
        }
        Relationships: [
          {
            foreignKeyName: "meruki_raw_captures_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "meruki_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      meruki_sync_runs: {
        Row: {
          account_id: string | null
          fetched_count: number
          finished_at: string | null
          id: string
          inserted_count: number
          message: string | null
          started_at: string
          status: string
          updated_count: number
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          fetched_count?: number
          finished_at?: string | null
          id?: string
          inserted_count?: number
          message?: string | null
          started_at?: string
          status?: string
          updated_count?: number
        }
        Update: {
          account_id?: string | null
          fetched_count?: number
          finished_at?: string | null
          id?: string
          inserted_count?: number
          message?: string | null
          started_at?: string
          status?: string
          updated_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "meruki_sync_runs_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "meruki_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      official_knowledge_entries: {
        Row: {
          care_advice: string[]
          cover_url: string | null
          created_at: string
          created_by: string | null
          evidence: string[]
          id: string
          keywords: string[]
          published_at: string | null
          reviewed_by: string | null
          slug: string
          status: Database["public"]["Enums"]["editorial_content_status"]
          story: string
          summary: string
          title: string
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          care_advice?: string[]
          cover_url?: string | null
          created_at?: string
          created_by?: string | null
          evidence?: string[]
          id?: string
          keywords?: string[]
          published_at?: string | null
          reviewed_by?: string | null
          slug: string
          status?: Database["public"]["Enums"]["editorial_content_status"]
          story: string
          summary: string
          title: string
          type: string
          updated_at?: string
        }
        Update: {
          care_advice?: string[]
          cover_url?: string | null
          created_at?: string
          created_by?: string | null
          evidence?: string[]
          id?: string
          keywords?: string[]
          published_at?: string | null
          reviewed_by?: string | null
          slug?: string
          status?: Database["public"]["Enums"]["editorial_content_status"]
          story?: string
          summary?: string
          title?: string
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      official_knowledge_relations: {
        Row: {
          created_at: string
          entity_key: string
          entity_type: string
          id: string
          is_primary: boolean
          knowledge_id: string
          label: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          entity_key: string
          entity_type: string
          id?: string
          is_primary?: boolean
          knowledge_id: string
          label: string
        }
        Update: {
          created_at?: string
          entity_key?: string
          entity_type?: string
          id?: string
          is_primary?: boolean
          knowledge_id?: string
          label?: string
        }
        Relationships: [
          {
            foreignKeyName: "official_knowledge_relations_knowledge_id_fkey"
            columns: ["knowledge_id"]
            isOneToOne: false
            referencedRelation: "official_knowledge_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      org_addresses: {
        Row: {
          address: string
          created_at: string
          created_by: string | null
          id: string
          is_default: boolean
          label: string
          receiver_name: string | null
          receiver_phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_default?: boolean
          label: string
          receiver_name?: string | null
          receiver_phone?: string | null
          updated_at?: string
        }
        Update: {
          address?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_default?: boolean
          label?: string
          receiver_name?: string | null
          receiver_phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      package_evidence: {
        Row: {
          captured_at: string
          captured_by: string | null
          device_id: string | null
          id: string
          kind: string
          package_id: string
          storage_path: string
        }
        ComputedFields: never
        Insert: {
          captured_at?: string
          captured_by?: string | null
          device_id?: string | null
          id?: string
          kind: string
          package_id: string
          storage_path: string
        }
        Update: {
          captured_at?: string
          captured_by?: string | null
          device_id?: string | null
          id?: string
          kind?: string
          package_id?: string
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "package_evidence_device_id_fkey"
            columns: ["device_id"]
            isOneToOne: false
            referencedRelation: "inv_handheld_devices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "package_evidence_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "packages"
            referencedColumns: ["id"]
          },
        ]
      }
      packages: {
        Row: {
          created_at: string
          created_by: string | null
          fulfillment_id: string
          height_cm: number | null
          id: string
          length_cm: number | null
          packaging_material: string | null
          sealed_at: string | null
          updated_at: string
          weight_g: number | null
          width_cm: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          fulfillment_id: string
          height_cm?: number | null
          id?: string
          length_cm?: number | null
          packaging_material?: string | null
          sealed_at?: string | null
          updated_at?: string
          weight_g?: number | null
          width_cm?: number | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          fulfillment_id?: string
          height_cm?: number | null
          id?: string
          length_cm?: number | null
          packaging_material?: string | null
          sealed_at?: string | null
          updated_at?: string
          weight_g?: number | null
          width_cm?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "packages_fulfillment_id_fkey"
            columns: ["fulfillment_id"]
            isOneToOne: true
            referencedRelation: "fulfillments"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_subject_applications: {
        Row: {
          application_snapshot: NonNullable<Json>
          created_at: string
          id: string
          note: string | null
          provider: string
          provider_application_id: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          subject_id: string
          submitted_at: string | null
          submitted_by: string | null
        }
        ComputedFields: never
        Insert: {
          application_snapshot?: NonNullable<Json>
          created_at?: string
          id?: string
          note?: string | null
          provider?: string
          provider_application_id?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status: string
          subject_id: string
          submitted_at?: string | null
          submitted_by?: string | null
        }
        Update: {
          application_snapshot?: NonNullable<Json>
          created_at?: string
          id?: string
          note?: string | null
          provider?: string
          provider_application_id?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          subject_id?: string
          submitted_at?: string | null
          submitted_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payment_subject_applications_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "payment_subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_subjects: {
        Row: {
          business_license_storage_path: string | null
          contact_name: string
          contact_phone: string
          created_at: string
          created_by: string | null
          erp_verification_note: string | null
          erp_verification_status: string
          id: string
          legal_name: string
          legal_representative_name: string
          provider_application_id: string | null
          provider_application_status: string
          provider_status_note: string | null
          subject_code: string
          subject_type: string
          unified_social_credit_code: string
          updated_at: string
          verified_at: string | null
          verified_by: string | null
          wechat_appid: string | null
          wechat_sub_mchid: string | null
        }
        ComputedFields: never
        Insert: {
          business_license_storage_path?: string | null
          contact_name: string
          contact_phone: string
          created_at?: string
          created_by?: string | null
          erp_verification_note?: string | null
          erp_verification_status?: string
          id?: string
          legal_name: string
          legal_representative_name: string
          provider_application_id?: string | null
          provider_application_status?: string
          provider_status_note?: string | null
          subject_code?: string
          subject_type: string
          unified_social_credit_code: string
          updated_at?: string
          verified_at?: string | null
          verified_by?: string | null
          wechat_appid?: string | null
          wechat_sub_mchid?: string | null
        }
        Update: {
          business_license_storage_path?: string | null
          contact_name?: string
          contact_phone?: string
          created_at?: string
          created_by?: string | null
          erp_verification_note?: string | null
          erp_verification_status?: string
          id?: string
          legal_name?: string
          legal_representative_name?: string
          provider_application_id?: string | null
          provider_application_status?: string
          provider_status_note?: string | null
          subject_code?: string
          subject_type?: string
          unified_social_credit_code?: string
          updated_at?: string
          verified_at?: string | null
          verified_by?: string | null
          wechat_appid?: string | null
          wechat_sub_mchid?: string | null
        }
        Relationships: []
      }
      pos_authorizations: {
        Row: {
          action: string
          approved_value: NonNullable<Json>
          authorizer_id: string
          created_at: string
          expires_at: string
          id: string
          location_id: string
          operator_id: string
          reason: string | null
          requested_value: NonNullable<Json>
          status: string
        }
        ComputedFields: never
        Insert: {
          action: string
          approved_value?: NonNullable<Json>
          authorizer_id: string
          created_at?: string
          expires_at?: string
          id?: string
          location_id: string
          operator_id: string
          reason?: string | null
          requested_value?: NonNullable<Json>
          status?: string
        }
        Update: {
          action?: string
          approved_value?: NonNullable<Json>
          authorizer_id?: string
          created_at?: string
          expires_at?: string
          id?: string
          location_id?: string
          operator_id?: string
          reason?: string | null
          requested_value?: NonNullable<Json>
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "pos_authorizations_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      pos_cash_movements: {
        Row: {
          amount: number
          created_at: string
          id: string
          operator_id: string
          order_id: string | null
          reason: string | null
          shift_id: string
          type: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          id?: string
          operator_id: string
          order_id?: string | null
          reason?: string | null
          shift_id: string
          type: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          operator_id?: string
          order_id?: string | null
          reason?: string | null
          shift_id?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "pos_cash_movements_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "commerce_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pos_cash_movements_shift_id_fkey"
            columns: ["shift_id"]
            isOneToOne: false
            referencedRelation: "pos_shifts"
            referencedColumns: ["id"]
          },
        ]
      }
      pos_customer_coupons: {
        Row: {
          code: string
          created_at: string
          customer_id: string
          definition_id: string | null
          discount_type: string
          expires_at: string | null
          external_id: string | null
          external_provider: string | null
          id: string
          idempotency_key: string | null
          location_id: string | null
          metadata: NonNullable<Json>
          min_spend: number
          name: string
          provider_status_checked_at: string | null
          reserved_order_id: string | null
          scope: string
          source: string
          starts_at: string | null
          status: string
          updated_at: string
          value: number
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          customer_id: string
          definition_id?: string | null
          discount_type: string
          expires_at?: string | null
          external_id?: string | null
          external_provider?: string | null
          id?: string
          idempotency_key?: string | null
          location_id?: string | null
          metadata?: NonNullable<Json>
          min_spend?: number
          name: string
          provider_status_checked_at?: string | null
          reserved_order_id?: string | null
          scope?: string
          source?: string
          starts_at?: string | null
          status?: string
          updated_at?: string
          value: number
        }
        Update: {
          code?: string
          created_at?: string
          customer_id?: string
          definition_id?: string | null
          discount_type?: string
          expires_at?: string | null
          external_id?: string | null
          external_provider?: string | null
          id?: string
          idempotency_key?: string | null
          location_id?: string | null
          metadata?: NonNullable<Json>
          min_spend?: number
          name?: string
          provider_status_checked_at?: string | null
          reserved_order_id?: string | null
          scope?: string
          source?: string
          starts_at?: string | null
          status?: string
          updated_at?: string
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: "pos_customer_coupons_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "commerce_customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pos_customer_coupons_definition_id_fkey"
            columns: ["definition_id"]
            isOneToOne: false
            referencedRelation: "commerce_coupon_definitions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pos_customer_coupons_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pos_customer_coupons_reserved_order_id_fkey"
            columns: ["reserved_order_id"]
            isOneToOne: false
            referencedRelation: "commerce_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      pos_customer_wallets: {
        Row: {
          customer_id: string
          entitlement_expires_at: string | null
          member_level: string
          membership_plan_code: string
          membership_policy_version: number
          metadata: NonNullable<Json>
          points: number
          points_debt: number
          store_credit: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          customer_id: string
          entitlement_expires_at?: string | null
          member_level?: string
          membership_plan_code?: string
          membership_policy_version?: number
          metadata?: NonNullable<Json>
          points?: number
          points_debt?: number
          store_credit?: number
          updated_at?: string
        }
        Update: {
          customer_id?: string
          entitlement_expires_at?: string | null
          member_level?: string
          membership_plan_code?: string
          membership_policy_version?: number
          metadata?: NonNullable<Json>
          points?: number
          points_debt?: number
          store_credit?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pos_customer_wallets_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: true
            referencedRelation: "commerce_customers"
            referencedColumns: ["id"]
          },
        ]
      }
      pos_discount_policies: {
        Row: {
          allowed_roles: string[]
          applies_to_ownership: string[]
          created_at: string
          discount_type: string
          id: string
          is_active: boolean
          location_id: string | null
          max_amount: number | null
          min_pay_rate: number
          name: string
          requires_reason: boolean
          scope: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          allowed_roles?: string[]
          applies_to_ownership?: string[]
          created_at?: string
          discount_type: string
          id?: string
          is_active?: boolean
          location_id?: string | null
          max_amount?: number | null
          min_pay_rate?: number
          name: string
          requires_reason?: boolean
          scope?: string
          updated_at?: string
        }
        Update: {
          allowed_roles?: string[]
          applies_to_ownership?: string[]
          created_at?: string
          discount_type?: string
          id?: string
          is_active?: boolean
          location_id?: string | null
          max_amount?: number | null
          min_pay_rate?: number
          name?: string
          requires_reason?: boolean
          scope?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pos_discount_policies_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      pos_held_cart_items: {
        Row: {
          brand_id: string | null
          brand_name_snapshot: string | null
          category_code: string | null
          category_name_snapshot: string | null
          character_id: string | null
          character_name_snapshot: string | null
          discount_eligible: boolean
          held_cart_id: string
          id: string
          ownership_snapshot: string
          price_snapshot: number
          quantity: number
          sku_id: string
          subcategory_code: string | null
          subcategory_name: string | null
          subcategory_name_snapshot: string | null
        }
        ComputedFields: never
        Insert: {
          brand_id?: string | null
          brand_name_snapshot?: string | null
          category_code?: string | null
          category_name_snapshot?: string | null
          character_id?: string | null
          character_name_snapshot?: string | null
          discount_eligible?: boolean
          held_cart_id: string
          id?: string
          ownership_snapshot?: string
          price_snapshot: number
          quantity: number
          sku_id: string
          subcategory_code?: string | null
          subcategory_name?: string | null
          subcategory_name_snapshot?: string | null
        }
        Update: {
          brand_id?: string | null
          brand_name_snapshot?: string | null
          category_code?: string | null
          category_name_snapshot?: string | null
          character_id?: string | null
          character_name_snapshot?: string | null
          discount_eligible?: boolean
          held_cart_id?: string
          id?: string
          ownership_snapshot?: string
          price_snapshot?: number
          quantity?: number
          sku_id?: string
          subcategory_code?: string | null
          subcategory_name?: string | null
          subcategory_name_snapshot?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pos_held_cart_items_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "inv_brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pos_held_cart_items_character_id_fkey"
            columns: ["character_id"]
            isOneToOne: false
            referencedRelation: "inv_facets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pos_held_cart_items_held_cart_id_fkey"
            columns: ["held_cart_id"]
            isOneToOne: false
            referencedRelation: "pos_held_carts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pos_held_cart_items_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      pos_held_carts: {
        Row: {
          benefit_snapshot: NonNullable<Json>
          client_op_id: string
          customer_id: string | null
          discount_snapshot: NonNullable<Json>
          held_at: string
          id: string
          location_id: string
          note: string | null
          operator_id: string
          resumed_at: string | null
          shift_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          benefit_snapshot?: NonNullable<Json>
          client_op_id: string
          customer_id?: string | null
          discount_snapshot?: NonNullable<Json>
          held_at?: string
          id?: string
          location_id: string
          note?: string | null
          operator_id: string
          resumed_at?: string | null
          shift_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          benefit_snapshot?: NonNullable<Json>
          client_op_id?: string
          customer_id?: string | null
          discount_snapshot?: NonNullable<Json>
          held_at?: string
          id?: string
          location_id?: string
          note?: string | null
          operator_id?: string
          resumed_at?: string | null
          shift_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pos_held_carts_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "commerce_customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pos_held_carts_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pos_held_carts_shift_id_fkey"
            columns: ["shift_id"]
            isOneToOne: false
            referencedRelation: "pos_shifts"
            referencedColumns: ["id"]
          },
        ]
      }
      pos_payment_attempts: {
        Row: {
          amount: number
          auth_code_hash: string | null
          auth_code_last4: string | null
          client_op_id: string
          closed_at: string | null
          code_url: string | null
          created_at: string
          currency: string
          customer_id: string | null
          error_code: string | null
          error_message: string | null
          expires_at: string | null
          id: string
          location_id: string
          mode: string
          operator_id: string
          order_id: string | null
          out_trade_no: string
          paid_at: string | null
          payment_profile_id: string | null
          provider: string
          provider_response: NonNullable<Json>
          provider_transaction_id: string | null
          qr_content: string | null
          request_fingerprint: string | null
          sale_payload: NonNullable<Json>
          settlement_subject_id: string | null
          shift_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          auth_code_hash?: string | null
          auth_code_last4?: string | null
          client_op_id: string
          closed_at?: string | null
          code_url?: string | null
          created_at?: string
          currency?: string
          customer_id?: string | null
          error_code?: string | null
          error_message?: string | null
          expires_at?: string | null
          id?: string
          location_id: string
          mode: string
          operator_id: string
          order_id?: string | null
          out_trade_no: string
          paid_at?: string | null
          payment_profile_id?: string | null
          provider: string
          provider_response?: NonNullable<Json>
          provider_transaction_id?: string | null
          qr_content?: string | null
          request_fingerprint?: string | null
          sale_payload?: NonNullable<Json>
          settlement_subject_id?: string | null
          shift_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          auth_code_hash?: string | null
          auth_code_last4?: string | null
          client_op_id?: string
          closed_at?: string | null
          code_url?: string | null
          created_at?: string
          currency?: string
          customer_id?: string | null
          error_code?: string | null
          error_message?: string | null
          expires_at?: string | null
          id?: string
          location_id?: string
          mode?: string
          operator_id?: string
          order_id?: string | null
          out_trade_no?: string
          paid_at?: string | null
          payment_profile_id?: string | null
          provider?: string
          provider_response?: NonNullable<Json>
          provider_transaction_id?: string | null
          qr_content?: string | null
          request_fingerprint?: string | null
          sale_payload?: NonNullable<Json>
          settlement_subject_id?: string | null
          shift_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pos_payment_attempts_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pos_payment_attempts_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "commerce_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pos_payment_attempts_payment_profile_id_fkey"
            columns: ["payment_profile_id"]
            isOneToOne: false
            referencedRelation: "store_payment_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pos_payment_attempts_settlement_subject_id_fkey"
            columns: ["settlement_subject_id"]
            isOneToOne: false
            referencedRelation: "payment_subjects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pos_payment_attempts_shift_id_fkey"
            columns: ["shift_id"]
            isOneToOne: false
            referencedRelation: "pos_shifts"
            referencedColumns: ["id"]
          },
        ]
      }
      pos_payment_op_tombstones: {
        Row: {
          cancelled_at: string
          client_op_id: string
          location_id: string
          operator_id: string
          shift_id: string
        }
        ComputedFields: never
        Insert: {
          cancelled_at?: string
          client_op_id: string
          location_id: string
          operator_id: string
          shift_id: string
        }
        Update: {
          cancelled_at?: string
          client_op_id?: string
          location_id?: string
          operator_id?: string
          shift_id?: string
        }
        Relationships: []
      }
      pos_points_intents: {
        Row: {
          client_op_id: string
          created_at: string
          customer_id: string
          debit_operation_id: string
          hq_kdt_id: number
          id: string
          location_id: string
          operator_id: string
          order_id: string | null
          payment_attempt_id: string | null
          points: number
          points_fen: number
          points_per_yuan: number
          quote: NonNullable<Json>
          request: NonNullable<Json>
          row_version: number
          rule_fingerprint: string
          shift_id: string
          source_kdt_id: number
          status: string
          tender_mode: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_op_id: string
          created_at?: string
          customer_id: string
          debit_operation_id: string
          hq_kdt_id: number
          id?: string
          location_id: string
          operator_id: string
          order_id?: string | null
          payment_attempt_id?: string | null
          points: number
          points_fen: number
          points_per_yuan: number
          quote: NonNullable<Json>
          request: NonNullable<Json>
          row_version?: number
          rule_fingerprint: string
          shift_id: string
          source_kdt_id: number
          status?: string
          tender_mode: string
          updated_at?: string
        }
        Update: {
          client_op_id?: string
          created_at?: string
          customer_id?: string
          debit_operation_id?: string
          hq_kdt_id?: number
          id?: string
          location_id?: string
          operator_id?: string
          order_id?: string | null
          payment_attempt_id?: string | null
          points?: number
          points_fen?: number
          points_per_yuan?: number
          quote?: NonNullable<Json>
          request?: NonNullable<Json>
          row_version?: number
          rule_fingerprint?: string
          shift_id?: string
          source_kdt_id?: number
          status?: string
          tender_mode?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pos_points_intents_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "commerce_customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pos_points_intents_debit_operation_id_fkey"
            columns: ["debit_operation_id"]
            isOneToOne: true
            referencedRelation: "youzan_points_operations"
            referencedColumns: ["id"]
          },
        ]
      }
      pos_points_refund_requests: {
        Row: {
          attempt: number
          created_at: string
          id: string
          intent_id: string
          kind: string
          operation_id: string | null
          points: number
          ref_key: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempt?: number
          created_at?: string
          id?: string
          intent_id: string
          kind: string
          operation_id?: string | null
          points: number
          ref_key: string
          status?: string
          updated_at?: string
        }
        Update: {
          attempt?: number
          created_at?: string
          id?: string
          intent_id?: string
          kind?: string
          operation_id?: string | null
          points?: number
          ref_key?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pos_points_refund_requests_intent_id_fkey"
            columns: ["intent_id"]
            isOneToOne: false
            referencedRelation: "pos_points_intents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pos_points_refund_requests_operation_id_fkey"
            columns: ["operation_id"]
            isOneToOne: true
            referencedRelation: "youzan_points_operations"
            referencedColumns: ["id"]
          },
        ]
      }
      pos_receipts: {
        Row: {
          created_at: string
          id: string
          last_printed_at: string | null
          order_id: string
          payload: NonNullable<Json>
          print_count: number
          receipt_no: string
          shift_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          last_printed_at?: string | null
          order_id: string
          payload?: NonNullable<Json>
          print_count?: number
          receipt_no: string
          shift_id: string
        }
        Update: {
          created_at?: string
          id?: string
          last_printed_at?: string | null
          order_id?: string
          payload?: NonNullable<Json>
          print_count?: number
          receipt_no?: string
          shift_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pos_receipts_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "commerce_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pos_receipts_shift_id_fkey"
            columns: ["shift_id"]
            isOneToOne: false
            referencedRelation: "pos_shifts"
            referencedColumns: ["id"]
          },
        ]
      }
      pos_registers: {
        Row: {
          code: string
          created_at: string
          device_id: string | null
          id: string
          is_active: boolean
          location_id: string
          name: string
          receipt_prefix: string
          settings: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          device_id?: string | null
          id?: string
          is_active?: boolean
          location_id: string
          name: string
          receipt_prefix?: string
          settings?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          device_id?: string | null
          id?: string
          is_active?: boolean
          location_id?: string
          name?: string
          receipt_prefix?: string
          settings?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pos_registers_device_id_fkey"
            columns: ["device_id"]
            isOneToOne: false
            referencedRelation: "inv_handheld_devices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pos_registers_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      pos_return_items: {
        Row: {
          id: string
          inspection_status: string
          order_item_id: string
          physical_status: string
          quantity: number
          refund_amount: number
          return_id: string
          sku_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          inspection_status?: string
          order_item_id: string
          physical_status?: string
          quantity: number
          refund_amount: number
          return_id: string
          sku_id: string
        }
        Update: {
          id?: string
          inspection_status?: string
          order_item_id?: string
          physical_status?: string
          quantity?: number
          refund_amount?: number
          return_id?: string
          sku_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pos_return_items_order_item_id_fkey"
            columns: ["order_item_id"]
            isOneToOne: false
            referencedRelation: "commerce_order_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pos_return_items_return_id_fkey"
            columns: ["return_id"]
            isOneToOne: false
            referencedRelation: "pos_returns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pos_return_items_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      pos_returns: {
        Row: {
          authorization_id: string | null
          client_op_id: string
          completed_at: string | null
          created_at: string
          id: string
          location_id: string
          operator_id: string
          order_id: string
          reason: string
          refund_total: number
          shift_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          authorization_id?: string | null
          client_op_id: string
          completed_at?: string | null
          created_at?: string
          id?: string
          location_id: string
          operator_id: string
          order_id: string
          reason: string
          refund_total?: number
          shift_id: string
          status?: string
        }
        Update: {
          authorization_id?: string | null
          client_op_id?: string
          completed_at?: string | null
          created_at?: string
          id?: string
          location_id?: string
          operator_id?: string
          order_id?: string
          reason?: string
          refund_total?: number
          shift_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "pos_returns_authorization_id_fkey"
            columns: ["authorization_id"]
            isOneToOne: false
            referencedRelation: "pos_authorizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pos_returns_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pos_returns_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "commerce_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pos_returns_shift_id_fkey"
            columns: ["shift_id"]
            isOneToOne: false
            referencedRelation: "pos_shifts"
            referencedColumns: ["id"]
          },
        ]
      }
      pos_sale_cancellations: {
        Row: {
          cancelled_at: string
          client_op_id: string
          location_id: string
          operator_id: string
          shift_id: string
        }
        ComputedFields: never
        Insert: {
          cancelled_at?: string
          client_op_id: string
          location_id: string
          operator_id: string
          shift_id: string
        }
        Update: {
          cancelled_at?: string
          client_op_id?: string
          location_id?: string
          operator_id?: string
          shift_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pos_sale_cancellations_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pos_sale_cancellations_shift_id_fkey"
            columns: ["shift_id"]
            isOneToOne: false
            referencedRelation: "pos_shifts"
            referencedColumns: ["id"]
          },
        ]
      }
      pos_shifts: {
        Row: {
          cash_difference: number | null
          close_note: string | null
          closed_at: string | null
          counted_cash: number | null
          created_at: string
          expected_cash: number | null
          id: string
          location_id: string
          opened_at: string
          opening_cash: number
          operator_id: string
          register_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cash_difference?: number | null
          close_note?: string | null
          closed_at?: string | null
          counted_cash?: number | null
          created_at?: string
          expected_cash?: number | null
          id?: string
          location_id: string
          opened_at?: string
          opening_cash?: number
          operator_id: string
          register_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          cash_difference?: number | null
          close_note?: string | null
          closed_at?: string | null
          counted_cash?: number | null
          created_at?: string
          expected_cash?: number | null
          id?: string
          location_id?: string
          opened_at?: string
          opening_cash?: number
          operator_id?: string
          register_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pos_shifts_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pos_shifts_register_id_fkey"
            columns: ["register_id"]
            isOneToOne: false
            referencedRelation: "pos_registers"
            referencedColumns: ["id"]
          },
        ]
      }
      print_events: {
        Row: {
          client_op_id: string | null
          copies: number
          created_at: string
          device_id: string | null
          document_type: string
          error_message: string | null
          fulfillment_id: string | null
          id: string
          operator_id: string | null
          result: string
          shipment_id: string | null
          template_version: string
        }
        ComputedFields: never
        Insert: {
          client_op_id?: string | null
          copies?: number
          created_at?: string
          device_id?: string | null
          document_type: string
          error_message?: string | null
          fulfillment_id?: string | null
          id?: string
          operator_id?: string | null
          result: string
          shipment_id?: string | null
          template_version: string
        }
        Update: {
          client_op_id?: string | null
          copies?: number
          created_at?: string
          device_id?: string | null
          document_type?: string
          error_message?: string | null
          fulfillment_id?: string | null
          id?: string
          operator_id?: string | null
          result?: string
          shipment_id?: string | null
          template_version?: string
        }
        Relationships: [
          {
            foreignKeyName: "print_events_device_id_fkey"
            columns: ["device_id"]
            isOneToOne: false
            referencedRelation: "inv_handheld_devices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "print_events_fulfillment_id_fkey"
            columns: ["fulfillment_id"]
            isOneToOne: false
            referencedRelation: "fulfillments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "print_events_shipment_id_fkey"
            columns: ["shipment_id"]
            isOneToOne: false
            referencedRelation: "shipments"
            referencedColumns: ["id"]
          },
        ]
      }
      print_jobs: {
        Row: {
          acked_at: string | null
          attempts: number
          created_at: string
          fulfillment_id: string
          id: string
          last_error: string | null
          lease_device_id: string | null
          lease_expires_at: string | null
          leased_at: string | null
          location_id: string | null
          order_id: string | null
          payload: NonNullable<Json>
          status: string
          ticket_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          acked_at?: string | null
          attempts?: number
          created_at?: string
          fulfillment_id: string
          id?: string
          last_error?: string | null
          lease_device_id?: string | null
          lease_expires_at?: string | null
          leased_at?: string | null
          location_id?: string | null
          order_id?: string | null
          payload?: NonNullable<Json>
          status?: string
          ticket_type: string
          updated_at?: string
        }
        Update: {
          acked_at?: string | null
          attempts?: number
          created_at?: string
          fulfillment_id?: string
          id?: string
          last_error?: string | null
          lease_device_id?: string | null
          lease_expires_at?: string | null
          leased_at?: string | null
          location_id?: string | null
          order_id?: string | null
          payload?: NonNullable<Json>
          status?: string
          ticket_type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "print_jobs_fulfillment_id_fkey"
            columns: ["fulfillment_id"]
            isOneToOne: false
            referencedRelation: "fulfillments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "print_jobs_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "print_jobs_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "commerce_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      product_measurement_assets: {
        Row: {
          bbox: Json | null
          created_at: string
          cutout_preview_path: string | null
          error: string | null
          front_height_px: number | null
          front_width_px: number | null
          height_cm: number | null
          px_per_cm: number | null
          revision: number
          sku_id: string
          status: string
          updated_at: string
          verified: boolean
          width_cm: number | null
        }
        ComputedFields: never
        Insert: {
          bbox?: Json | null
          created_at?: string
          cutout_preview_path?: string | null
          error?: string | null
          front_height_px?: number | null
          front_width_px?: number | null
          height_cm?: number | null
          px_per_cm?: number | null
          revision: number
          sku_id: string
          status?: string
          updated_at?: string
          verified?: boolean
          width_cm?: number | null
        }
        Update: {
          bbox?: Json | null
          created_at?: string
          cutout_preview_path?: string | null
          error?: string | null
          front_height_px?: number | null
          front_width_px?: number | null
          height_cm?: number | null
          px_per_cm?: number | null
          revision?: number
          sku_id?: string
          status?: string
          updated_at?: string
          verified?: boolean
          width_cm?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "product_measurement_assets_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      product_measurement_requesters: {
        Row: {
          conversation_id: string | null
          created_at: string
          customer_id: string
          id: string
          notified_at: string | null
          task_id: string
        }
        ComputedFields: never
        Insert: {
          conversation_id?: string | null
          created_at?: string
          customer_id: string
          id?: string
          notified_at?: string | null
          task_id: string
        }
        Update: {
          conversation_id?: string | null
          created_at?: string
          customer_id?: string
          id?: string
          notified_at?: string | null
          task_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_measurement_requesters_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "support_conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_measurement_requesters_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "commerce_customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_measurement_requesters_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "product_measurement_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      product_measurement_tasks: {
        Row: {
          claimed_at: string | null
          claimed_by: string | null
          client_op_id: string | null
          completed_at: string | null
          completed_by: string | null
          created_at: string
          id: string
          listing_id: string | null
          location_id: string | null
          sku_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          claimed_at?: string | null
          claimed_by?: string | null
          client_op_id?: string | null
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          id?: string
          listing_id?: string | null
          location_id?: string | null
          sku_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          claimed_at?: string | null
          claimed_by?: string | null
          client_op_id?: string | null
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          id?: string
          listing_id?: string | null
          location_id?: string | null
          sku_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_measurement_tasks_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "commerce_listings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_measurement_tasks_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "storefront_ready_listings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_measurement_tasks_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_measurement_tasks_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      return_inspections: {
        Row: {
          channel_restore_status: string
          completed_at: string | null
          created_at: string
          epc: string | null
          grade_changed: boolean
          id: string
          images_changed: boolean
          inspection_result: string | null
          inspector_id: string | null
          notes: string | null
          physical_status: string | null
          price_changed: boolean
          refund_source_channel: string | null
          refund_source_order_id: string | null
          refund_status: string | null
          restock_location_id: string | null
          restock_movement_id: string | null
          sale_event_id: string | null
          sku_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          channel_restore_status?: string
          completed_at?: string | null
          created_at?: string
          epc?: string | null
          grade_changed?: boolean
          id?: string
          images_changed?: boolean
          inspection_result?: string | null
          inspector_id?: string | null
          notes?: string | null
          physical_status?: string | null
          price_changed?: boolean
          refund_source_channel?: string | null
          refund_source_order_id?: string | null
          refund_status?: string | null
          restock_location_id?: string | null
          restock_movement_id?: string | null
          sale_event_id?: string | null
          sku_id: string
          updated_at?: string
        }
        Update: {
          channel_restore_status?: string
          completed_at?: string | null
          created_at?: string
          epc?: string | null
          grade_changed?: boolean
          id?: string
          images_changed?: boolean
          inspection_result?: string | null
          inspector_id?: string | null
          notes?: string | null
          physical_status?: string | null
          price_changed?: boolean
          refund_source_channel?: string | null
          refund_source_order_id?: string | null
          refund_status?: string | null
          restock_location_id?: string | null
          restock_movement_id?: string | null
          sale_event_id?: string | null
          sku_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "return_inspections_restock_location_id_fkey"
            columns: ["restock_location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "return_inspections_sale_event_id_fkey"
            columns: ["sale_event_id"]
            isOneToOne: false
            referencedRelation: "inventory_sale_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "return_inspections_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      shipment_events: {
        Row: {
          created_at: string
          description: string | null
          event_code: string
          event_time: string
          id: string
          provider_event_id: string | null
          raw_payload: Json | null
          shipment_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          event_code: string
          event_time: string
          id?: string
          provider_event_id?: string | null
          raw_payload?: Json | null
          shipment_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          event_code?: string
          event_time?: string
          id?: string
          provider_event_id?: string | null
          raw_payload?: Json | null
          shipment_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shipment_events_shipment_id_fkey"
            columns: ["shipment_id"]
            isOneToOne: false
            referencedRelation: "shipments"
            referencedColumns: ["id"]
          },
        ]
      }
      shipments: {
        Row: {
          booked_at: string | null
          carrier_label: string | null
          created_at: string
          delivered_at: string | null
          fulfillment_id: string
          id: string
          idempotency_key: string
          label_payload: Json | null
          last_error: string | null
          package_id: string | null
          picked_up_at: string | null
          pickup_window: Json | null
          provider: string
          provider_order_no: string | null
          request_fingerprint: string | null
          service_code: string
          status: string
          tracking_no: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          booked_at?: string | null
          carrier_label?: string | null
          created_at?: string
          delivered_at?: string | null
          fulfillment_id: string
          id?: string
          idempotency_key: string
          label_payload?: Json | null
          last_error?: string | null
          package_id?: string | null
          picked_up_at?: string | null
          pickup_window?: Json | null
          provider: string
          provider_order_no?: string | null
          request_fingerprint?: string | null
          service_code: string
          status?: string
          tracking_no?: string | null
          updated_at?: string
        }
        Update: {
          booked_at?: string | null
          carrier_label?: string | null
          created_at?: string
          delivered_at?: string | null
          fulfillment_id?: string
          id?: string
          idempotency_key?: string
          label_payload?: Json | null
          last_error?: string | null
          package_id?: string | null
          picked_up_at?: string | null
          pickup_window?: Json | null
          provider?: string
          provider_order_no?: string | null
          request_fingerprint?: string | null
          service_code?: string
          status?: string
          tracking_no?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "shipments_fulfillment_id_fkey"
            columns: ["fulfillment_id"]
            isOneToOne: true
            referencedRelation: "fulfillments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shipments_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "packages"
            referencedColumns: ["id"]
          },
        ]
      }
      sku_channel_listings: {
        Row: {
          channel: string
          created_at: string
          external_item_id: string | null
          external_sku_id: string | null
          external_spu_id: string | null
          extra: NonNullable<Json>
          id: string
          last_error: string | null
          last_pushed_at: string | null
          last_stock: number | null
          last_stock_pushed: number | null
          last_verified_at: string | null
          listing_status: string
          sell_channel_id: string | null
          shop_id: string | null
          sku_id: string
          stock_mode: string | null
          updated_at: string
          verified_inventory_version: number
        }
        ComputedFields: never
        Insert: {
          channel: string
          created_at?: string
          external_item_id?: string | null
          external_sku_id?: string | null
          external_spu_id?: string | null
          extra?: NonNullable<Json>
          id?: string
          last_error?: string | null
          last_pushed_at?: string | null
          last_stock?: number | null
          last_stock_pushed?: number | null
          last_verified_at?: string | null
          listing_status?: string
          sell_channel_id?: string | null
          shop_id?: string | null
          sku_id: string
          stock_mode?: string | null
          updated_at?: string
          verified_inventory_version?: number
        }
        Update: {
          channel?: string
          created_at?: string
          external_item_id?: string | null
          external_sku_id?: string | null
          external_spu_id?: string | null
          extra?: NonNullable<Json>
          id?: string
          last_error?: string | null
          last_pushed_at?: string | null
          last_stock?: number | null
          last_stock_pushed?: number | null
          last_verified_at?: string | null
          listing_status?: string
          sell_channel_id?: string | null
          shop_id?: string | null
          sku_id?: string
          stock_mode?: string | null
          updated_at?: string
          verified_inventory_version?: number
        }
        Relationships: [
          {
            foreignKeyName: "sku_channel_listings_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      sku_sales_channel_intents: {
        Row: {
          channel: string
          created_at: string
          enabled: boolean
          location_id: string
          op_id: string
          sku_id: string
          updated_at: string
          updated_by: string
          version: number
        }
        ComputedFields: never
        Insert: {
          channel: string
          created_at?: string
          enabled: boolean
          location_id: string
          op_id: string
          sku_id: string
          updated_at?: string
          updated_by: string
          version?: number
        }
        Update: {
          channel?: string
          created_at?: string
          enabled?: boolean
          location_id?: string
          op_id?: string
          sku_id?: string
          updated_at?: string
          updated_by?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "sku_sales_channel_intents_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sku_sales_channel_intents_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      sku_sales_channel_ops: {
        Row: {
          actor_user_id: string
          created_at: string
          kind: string
          location_id: string
          op_id: string
          request_hash: string
          result: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          actor_user_id: string
          created_at?: string
          kind: string
          location_id: string
          op_id: string
          request_hash: string
          result: NonNullable<Json>
        }
        Update: {
          actor_user_id?: string
          created_at?: string
          kind?: string
          location_id?: string
          op_id?: string
          request_hash?: string
          result?: NonNullable<Json>
        }
        Relationships: []
      }
      sku_sales_channel_previews: {
        Row: {
          actor_user_id: string
          add_channels: string[]
          consumed_op_id: string | null
          created_at: string
          expires_at: string
          items: NonNullable<Json>
          location_id: string
          remove_channels: string[]
          skipped: NonNullable<Json>
          sku_ids: string[] | null
          token: string
        }
        ComputedFields: never
        Insert: {
          actor_user_id: string
          add_channels: string[]
          consumed_op_id?: string | null
          created_at?: string
          expires_at: string
          items: NonNullable<Json>
          location_id: string
          remove_channels: string[]
          skipped?: NonNullable<Json>
          sku_ids?: string[] | null
          token?: string
        }
        Update: {
          actor_user_id?: string
          add_channels?: string[]
          consumed_op_id?: string | null
          created_at?: string
          expires_at?: string
          items?: NonNullable<Json>
          location_id?: string
          remove_channels?: string[]
          skipped?: NonNullable<Json>
          sku_ids?: string[] | null
          token?: string
        }
        Relationships: []
      }
      sku_youzan_links: {
        Row: {
          created_at: string
          id: string
          last_error: string | null
          last_pull_at: string | null
          last_pull_stock: number | null
          last_pushed_at: string | null
          last_pushed_stock: number | null
          role: string
          shop_id: string
          sku_id: string
          status: string
          sync_stock: boolean
          updated_at: string
          yz_item_id: number
          yz_sku_id: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          last_error?: string | null
          last_pull_at?: string | null
          last_pull_stock?: number | null
          last_pushed_at?: string | null
          last_pushed_stock?: number | null
          role?: string
          shop_id: string
          sku_id: string
          status?: string
          sync_stock?: boolean
          updated_at?: string
          yz_item_id: number
          yz_sku_id?: number | null
        }
        Update: {
          created_at?: string
          id?: string
          last_error?: string | null
          last_pull_at?: string | null
          last_pull_stock?: number | null
          last_pushed_at?: string | null
          last_pushed_stock?: number | null
          role?: string
          shop_id?: string
          sku_id?: string
          status?: string
          sync_stock?: boolean
          updated_at?: string
          yz_item_id?: number
          yz_sku_id?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "sku_youzan_links_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "youzan_shops"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sku_youzan_links_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      stock_transfer_epcs: {
        Row: {
          epc: string
          receive_scanned_at: string | null
          ship_scanned_at: string | null
          sku_id: string | null
          transfer_id: string
        }
        ComputedFields: never
        Insert: {
          epc: string
          receive_scanned_at?: string | null
          ship_scanned_at?: string | null
          sku_id?: string | null
          transfer_id: string
        }
        Update: {
          epc?: string
          receive_scanned_at?: string | null
          ship_scanned_at?: string | null
          sku_id?: string | null
          transfer_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "stock_transfer_epcs_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_transfer_epcs_transfer_id_fkey"
            columns: ["transfer_id"]
            isOneToOne: false
            referencedRelation: "stock_transfers"
            referencedColumns: ["id"]
          },
        ]
      }
      stock_transfer_lines: {
        Row: {
          created_at: string
          expected_qty: number
          id: string
          received_qty: number
          shipped_qty: number
          sku_id: string
          source_sync_id: string | null
          transfer_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expected_qty?: number
          id?: string
          received_qty?: number
          shipped_qty?: number
          sku_id: string
          source_sync_id?: string | null
          transfer_id: string
        }
        Update: {
          created_at?: string
          expected_qty?: number
          id?: string
          received_qty?: number
          shipped_qty?: number
          sku_id?: string
          source_sync_id?: string | null
          transfer_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "stock_transfer_lines_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_transfer_lines_source_sync_id_fkey"
            columns: ["source_sync_id"]
            isOneToOne: false
            referencedRelation: "youzan_stock_sync_queue"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_transfer_lines_transfer_id_fkey"
            columns: ["transfer_id"]
            isOneToOne: false
            referencedRelation: "stock_transfers"
            referencedColumns: ["id"]
          },
        ]
      }
      stock_transfer_receipts: {
        Row: {
          created_at: string
          id: string
          storage_path: string
          transfer_id: string
          uploaded_by: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          storage_path: string
          transfer_id: string
          uploaded_by: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          storage_path?: string
          transfer_id?: string
          uploaded_by?: string
          used_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "stock_transfer_receipts_transfer_id_fkey"
            columns: ["transfer_id"]
            isOneToOne: false
            referencedRelation: "stock_transfers"
            referencedColumns: ["id"]
          },
        ]
      }
      stock_transfers: {
        Row: {
          client_op_id: string | null
          code: string
          created_at: string
          from_location_id: string | null
          from_shop_id: string | null
          from_sku_id: string | null
          from_youzan_item_id: number | null
          id: string
          kind: string
          notes: string | null
          operator: string | null
          posted_at: string | null
          qty: number
          reason: string | null
          received_at: string | null
          received_by: string | null
          request_snapshot: Json | null
          shipped_at: string | null
          shipped_by: string | null
          status: string
          to_location_id: string | null
          to_shop_id: string | null
          to_sku_id: string | null
          to_youzan_item_id: number | null
          updated_at: string
          youzan_error_msg: string | null
          youzan_sync_status: string
        }
        ComputedFields: never
        Insert: {
          client_op_id?: string | null
          code?: string
          created_at?: string
          from_location_id?: string | null
          from_shop_id?: string | null
          from_sku_id?: string | null
          from_youzan_item_id?: number | null
          id?: string
          kind: string
          notes?: string | null
          operator?: string | null
          posted_at?: string | null
          qty: number
          reason?: string | null
          received_at?: string | null
          received_by?: string | null
          request_snapshot?: Json | null
          shipped_at?: string | null
          shipped_by?: string | null
          status?: string
          to_location_id?: string | null
          to_shop_id?: string | null
          to_sku_id?: string | null
          to_youzan_item_id?: number | null
          updated_at?: string
          youzan_error_msg?: string | null
          youzan_sync_status?: string
        }
        Update: {
          client_op_id?: string | null
          code?: string
          created_at?: string
          from_location_id?: string | null
          from_shop_id?: string | null
          from_sku_id?: string | null
          from_youzan_item_id?: number | null
          id?: string
          kind?: string
          notes?: string | null
          operator?: string | null
          posted_at?: string | null
          qty?: number
          reason?: string | null
          received_at?: string | null
          received_by?: string | null
          request_snapshot?: Json | null
          shipped_at?: string | null
          shipped_by?: string | null
          status?: string
          to_location_id?: string | null
          to_shop_id?: string | null
          to_sku_id?: string | null
          to_youzan_item_id?: number | null
          updated_at?: string
          youzan_error_msg?: string | null
          youzan_sync_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "stock_transfers_from_location_id_fkey"
            columns: ["from_location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_transfers_from_shop_id_fkey"
            columns: ["from_shop_id"]
            isOneToOne: false
            referencedRelation: "youzan_shops"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_transfers_from_sku_id_fkey"
            columns: ["from_sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_transfers_to_location_id_fkey"
            columns: ["to_location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_transfers_to_shop_id_fkey"
            columns: ["to_shop_id"]
            isOneToOne: false
            referencedRelation: "youzan_shops"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_transfers_to_sku_id_fkey"
            columns: ["to_sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      stocktake_lines: {
        Row: {
          counted_qty: number
          diff: number
          id: string
          reason: string | null
          sku_id: string
          stocktake_id: string
          system_qty: number
        }
        ComputedFields: never
        Insert: {
          counted_qty?: number
          diff?: number
          id?: string
          reason?: string | null
          sku_id: string
          stocktake_id: string
          system_qty?: number
        }
        Update: {
          counted_qty?: number
          diff?: number
          id?: string
          reason?: string | null
          sku_id?: string
          stocktake_id?: string
          system_qty?: number
        }
        Relationships: [
          {
            foreignKeyName: "stocktake_lines_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stocktake_lines_stocktake_id_fkey"
            columns: ["stocktake_id"]
            isOneToOne: false
            referencedRelation: "stocktakes"
            referencedColumns: ["id"]
          },
        ]
      }
      stocktake_scans: {
        Row: {
          device_id: string | null
          epc: string
          id: string
          scanned_at: string
          sku_id: string | null
          stocktake_id: string
        }
        ComputedFields: never
        Insert: {
          device_id?: string | null
          epc: string
          id?: string
          scanned_at?: string
          sku_id?: string | null
          stocktake_id: string
        }
        Update: {
          device_id?: string | null
          epc?: string
          id?: string
          scanned_at?: string
          sku_id?: string | null
          stocktake_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "stocktake_scans_device_id_fkey"
            columns: ["device_id"]
            isOneToOne: false
            referencedRelation: "inv_handheld_devices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stocktake_scans_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stocktake_scans_stocktake_id_fkey"
            columns: ["stocktake_id"]
            isOneToOne: false
            referencedRelation: "stocktakes"
            referencedColumns: ["id"]
          },
        ]
      }
      stocktakes: {
        Row: {
          code: string
          created_at: string
          id: string
          location_id: string
          notes: string | null
          opened_at: string
          opened_by: string | null
          review_note: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          submitted_at: string | null
          submitted_by: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          id?: string
          location_id: string
          notes?: string | null
          opened_at?: string
          opened_by?: string | null
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          submitted_at?: string | null
          submitted_by?: string | null
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          location_id?: string
          notes?: string | null
          opened_at?: string
          opened_by?: string | null
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          submitted_at?: string | null
          submitted_by?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "stocktakes_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      store_daily_targets: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          is_locked: boolean
          location_id: string
          note: string | null
          plan_id: string | null
          plan_version: number | null
          source: string
          target_amount_fen: number
          target_date: string
          updated_at: string
          updated_by: string | null
          weight: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_locked?: boolean
          location_id: string
          note?: string | null
          plan_id?: string | null
          plan_version?: number | null
          source?: string
          target_amount_fen: number
          target_date: string
          updated_at?: string
          updated_by?: string | null
          weight?: number | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_locked?: boolean
          location_id?: string
          note?: string | null
          plan_id?: string | null
          plan_version?: number | null
          source?: string
          target_amount_fen?: number
          target_date?: string
          updated_at?: string
          updated_by?: string | null
          weight?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "store_daily_targets_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "store_daily_targets_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "store_monthly_target_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      store_monthly_target_plans: {
        Row: {
          closed_dates: NonNullable<Json>
          created_at: string
          created_by: string | null
          date_weight_overrides: NonNullable<Json>
          id: string
          location_id: string
          note: string | null
          period_month: string
          published_at: string | null
          status: string
          target_amount_fen: number
          updated_at: string
          updated_by: string | null
          version: number
          weekday_weights: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          closed_dates?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          date_weight_overrides?: NonNullable<Json>
          id?: string
          location_id: string
          note?: string | null
          period_month: string
          published_at?: string | null
          status?: string
          target_amount_fen: number
          updated_at?: string
          updated_by?: string | null
          version?: number
          weekday_weights?: NonNullable<Json>
        }
        Update: {
          closed_dates?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          date_weight_overrides?: NonNullable<Json>
          id?: string
          location_id?: string
          note?: string | null
          period_month?: string
          published_at?: string | null
          status?: string
          target_amount_fen?: number
          updated_at?: string
          updated_by?: string | null
          version?: number
          weekday_weights?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "store_monthly_target_plans_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      store_offline_sales_audit_logs: {
        Row: {
          action: string
          actor_id: string | null
          actor_role: string | null
          after_snapshot: Json | null
          before_snapshot: Json | null
          business_date: string | null
          client_op_id: string | null
          created_at: string
          entry_id: string | null
          id: string
          location_id: string | null
          reason: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          actor_role?: string | null
          after_snapshot?: Json | null
          before_snapshot?: Json | null
          business_date?: string | null
          client_op_id?: string | null
          created_at?: string
          entry_id?: string | null
          id?: string
          location_id?: string | null
          reason?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          actor_role?: string | null
          after_snapshot?: Json | null
          before_snapshot?: Json | null
          business_date?: string | null
          client_op_id?: string | null
          created_at?: string
          entry_id?: string | null
          id?: string
          location_id?: string | null
          reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "store_offline_sales_audit_logs_entry_id_fkey"
            columns: ["entry_id"]
            isOneToOne: false
            referencedRelation: "store_offline_sales_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      store_offline_sales_entries: {
        Row: {
          amount_fen: number
          business_date: string
          channel: string
          client_op_id: string
          created_at: string
          created_by: string | null
          evidence_ref: string | null
          evidence_type: string
          evidence_url: string | null
          id: string
          location_id: string
          note: string | null
          occurred_at: string | null
          order_count: number
          status: string
          updated_at: string
          updated_by: string | null
          void_reason: string | null
          voided_at: string | null
          voided_by: string | null
          youzan_excluded_tids: string[]
          youzan_exclusion_basis: string
        }
        ComputedFields: never
        Insert: {
          amount_fen: number
          business_date: string
          channel: string
          client_op_id: string
          created_at?: string
          created_by?: string | null
          evidence_ref?: string | null
          evidence_type: string
          evidence_url?: string | null
          id?: string
          location_id: string
          note?: string | null
          occurred_at?: string | null
          order_count?: number
          status?: string
          updated_at?: string
          updated_by?: string | null
          void_reason?: string | null
          voided_at?: string | null
          voided_by?: string | null
          youzan_excluded_tids?: string[]
          youzan_exclusion_basis?: string
        }
        Update: {
          amount_fen?: number
          business_date?: string
          channel?: string
          client_op_id?: string
          created_at?: string
          created_by?: string | null
          evidence_ref?: string | null
          evidence_type?: string
          evidence_url?: string | null
          id?: string
          location_id?: string
          note?: string | null
          occurred_at?: string | null
          order_count?: number
          status?: string
          updated_at?: string
          updated_by?: string | null
          void_reason?: string | null
          voided_at?: string | null
          voided_by?: string | null
          youzan_excluded_tids?: string[]
          youzan_exclusion_basis?: string
        }
        Relationships: [
          {
            foreignKeyName: "store_offline_sales_entries_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      store_payment_profiles: {
        Row: {
          channel: string
          created_at: string
          created_by: string | null
          id: string
          is_enabled: boolean
          location_id: string
          payment_code: string
          qr_mode: string
          status: string
          subject_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          channel?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_enabled?: boolean
          location_id: string
          payment_code?: string
          qr_mode?: string
          status?: string
          subject_id?: string | null
          updated_at?: string
        }
        Update: {
          channel?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_enabled?: boolean
          location_id?: string
          payment_code?: string
          qr_mode?: string
          status?: string
          subject_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "store_payment_profiles_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: true
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "store_payment_profiles_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "payment_subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      store_qr_configs: {
        Row: {
          created_at: string
          id: string
          image_bucket: string | null
          image_path: string | null
          location_id: string
          purpose: string
          status: string
          target_url: string | null
          updated_at: string
          updated_by: string | null
          version: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          image_bucket?: string | null
          image_path?: string | null
          location_id: string
          purpose: string
          status?: string
          target_url?: string | null
          updated_at?: string
          updated_by?: string | null
          version?: number
        }
        Update: {
          created_at?: string
          id?: string
          image_bucket?: string | null
          image_path?: string | null
          location_id?: string
          purpose?: string
          status?: string
          target_url?: string | null
          updated_at?: string
          updated_by?: string | null
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "store_qr_configs_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      store_target_audit_logs: {
        Row: {
          action: string
          actor_id: string | null
          actor_role: string | null
          after_snapshot: Json | null
          before_snapshot: Json | null
          created_at: string
          entity_id: string | null
          entity_type: string
          id: string
          location_id: string | null
          period_month: string | null
          reason: string | null
          target_date: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          actor_role?: string | null
          after_snapshot?: Json | null
          before_snapshot?: Json | null
          created_at?: string
          entity_id?: string | null
          entity_type: string
          id?: string
          location_id?: string | null
          period_month?: string | null
          reason?: string | null
          target_date?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          actor_role?: string | null
          after_snapshot?: Json | null
          before_snapshot?: Json | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string
          id?: string
          location_id?: string | null
          period_month?: string | null
          reason?: string | null
          target_date?: string | null
        }
        Relationships: []
      }
      storefront_engagement_quota: {
        Row: {
          customer_id: string
          event_count: number
          quota_day: string
        }
        ComputedFields: never
        Insert: {
          customer_id: string
          event_count?: number
          quota_day: string
        }
        Update: {
          customer_id?: string
          event_count?: number
          quota_day?: string
        }
        Relationships: [
          {
            foreignKeyName: "storefront_engagement_quota_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "commerce_customers"
            referencedColumns: ["id"]
          },
        ]
      }
      storefront_product_favorites: {
        Row: {
          created_at: string
          customer_id: string
          listing_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id: string
          listing_id: string
        }
        Update: {
          created_at?: string
          customer_id?: string
          listing_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "storefront_product_favorites_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "commerce_customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "storefront_product_favorites_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "commerce_listings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "storefront_product_favorites_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "storefront_ready_listings"
            referencedColumns: ["id"]
          },
        ]
      }
      storefront_product_opens: {
        Row: {
          created_at: string
          customer_id: string
          listing_id: string
          open_day: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id: string
          listing_id: string
          open_day: string
        }
        Update: {
          created_at?: string
          customer_id?: string
          listing_id?: string
          open_day?: string
        }
        Relationships: [
          {
            foreignKeyName: "storefront_product_opens_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "commerce_customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "storefront_product_opens_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "commerce_listings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "storefront_product_opens_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "storefront_ready_listings"
            referencedColumns: ["id"]
          },
        ]
      }
      storefront_search_term_hits: {
        Row: {
          created_at: string
          hit_day: string
          label: string
          term_key: string
          visitor_key: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          hit_day: string
          label: string
          term_key: string
          visitor_key: string
        }
        Update: {
          created_at?: string
          hit_day?: string
          label?: string
          term_key?: string
          visitor_key?: string
        }
        Relationships: []
      }
      support_agents: {
        Row: {
          created_at: string
          display_name: string | null
          id: string
          is_active: boolean
          location_id: string | null
          scope: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string | null
          id?: string
          is_active?: boolean
          location_id?: string | null
          scope?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          id?: string
          is_active?: boolean
          location_id?: string | null
          scope?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_agents_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      support_conversations: {
        Row: {
          assignment_version: number
          channel: string
          context: Json | null
          context_key: string | null
          created_at: string
          customer_id: string | null
          escalated_at: string | null
          escalation_reason: string | null
          id: string
          last_message_at: string | null
          last_message_preview: string | null
          location_id: string | null
          order_id: string | null
          primary_agent_id: string | null
          status: string
          title: string | null
          topic: string
          updated_at: string
          waiting_since: string | null
        }
        ComputedFields: never
        Insert: {
          assignment_version?: number
          channel?: string
          context?: Json | null
          context_key?: string | null
          created_at?: string
          customer_id?: string | null
          escalated_at?: string | null
          escalation_reason?: string | null
          id?: string
          last_message_at?: string | null
          last_message_preview?: string | null
          location_id?: string | null
          order_id?: string | null
          primary_agent_id?: string | null
          status?: string
          title?: string | null
          topic?: string
          updated_at?: string
          waiting_since?: string | null
        }
        Update: {
          assignment_version?: number
          channel?: string
          context?: Json | null
          context_key?: string | null
          created_at?: string
          customer_id?: string | null
          escalated_at?: string | null
          escalation_reason?: string | null
          id?: string
          last_message_at?: string | null
          last_message_preview?: string | null
          location_id?: string | null
          order_id?: string | null
          primary_agent_id?: string | null
          status?: string
          title?: string | null
          topic?: string
          updated_at?: string
          waiting_since?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "support_conversations_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "commerce_customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_conversations_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_conversations_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "commerce_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      support_customer_reads: {
        Row: {
          conversation_id: string
          customer_id: string
          last_read_at: string
        }
        ComputedFields: never
        Insert: {
          conversation_id: string
          customer_id: string
          last_read_at: string
        }
        Update: {
          conversation_id?: string
          customer_id?: string
          last_read_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_customer_reads_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "support_conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_customer_reads_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "commerce_customers"
            referencedColumns: ["id"]
          },
        ]
      }
      support_messages: {
        Row: {
          assignment_version: number | null
          body: string
          card_kind: string | null
          client_op_id: string | null
          conversation_id: string
          created_at: string
          delivery_status: string
          id: string
          internal: boolean
          measurement_task_id: string | null
          sender_customer_id: string | null
          sender_name: string
          sender_type: string
          sender_user_id: string | null
        }
        ComputedFields: never
        Insert: {
          assignment_version?: number | null
          body: string
          card_kind?: string | null
          client_op_id?: string | null
          conversation_id: string
          created_at?: string
          delivery_status?: string
          id?: string
          internal?: boolean
          measurement_task_id?: string | null
          sender_customer_id?: string | null
          sender_name: string
          sender_type: string
          sender_user_id?: string | null
        }
        Update: {
          assignment_version?: number | null
          body?: string
          card_kind?: string | null
          client_op_id?: string | null
          conversation_id?: string
          created_at?: string
          delivery_status?: string
          id?: string
          internal?: boolean
          measurement_task_id?: string | null
          sender_customer_id?: string | null
          sender_name?: string
          sender_type?: string
          sender_user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "support_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "support_conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_messages_measurement_task_id_fkey"
            columns: ["measurement_task_id"]
            isOneToOne: false
            referencedRelation: "product_measurement_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_messages_sender_customer_id_fkey"
            columns: ["sender_customer_id"]
            isOneToOne: false
            referencedRelation: "commerce_customers"
            referencedColumns: ["id"]
          },
        ]
      }
      support_participants: {
        Row: {
          conversation_id: string
          display_name: string | null
          id: string
          joined_at: string
          last_read_at: string | null
          participant_role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          conversation_id: string
          display_name?: string | null
          id?: string
          joined_at?: string
          last_read_at?: string | null
          participant_role?: string
          user_id: string
        }
        Update: {
          conversation_id?: string
          display_name?: string | null
          id?: string
          joined_at?: string
          last_read_at?: string | null
          participant_role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_participants_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "support_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      user_location_perms: {
        Row: {
          created_at: string
          location_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          location_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          location_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_location_perms_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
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
        Relationships: []
      }
      user_scope_audit_logs: {
        Row: {
          action: string
          actor_id: string | null
          actor_role: string | null
          after_snapshot: Json | null
          before_snapshot: Json | null
          created_at: string
          id: string
          location_id: string | null
          reason: string | null
          role: string | null
          target_user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          actor_role?: string | null
          after_snapshot?: Json | null
          before_snapshot?: Json | null
          created_at?: string
          id?: string
          location_id?: string | null
          reason?: string | null
          role?: string | null
          target_user_id: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          actor_role?: string | null
          after_snapshot?: Json | null
          before_snapshot?: Json | null
          created_at?: string
          id?: string
          location_id?: string | null
          reason?: string | null
          role?: string | null
          target_user_id?: string
        }
        Relationships: []
      }
      warehouse_totes: {
        Row: {
          code: string
          created_at: string
          current_fulfillment_id: string | null
          id: string
          location_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          current_fulfillment_id?: string | null
          id?: string
          location_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          current_fulfillment_id?: string | null
          id?: string
          location_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "warehouse_totes_current_fulfillment_id_fkey"
            columns: ["current_fulfillment_id"]
            isOneToOne: false
            referencedRelation: "fulfillments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "warehouse_totes_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      youzan_category_group_links: {
        Row: {
          category_id: string
          channel: number
          created_at: string
          group_name: string
          hq_shop_id: string
          id: string
          last_error: string | null
          parent_youzan_group_id: number | null
          status: string
          synced_at: string
          updated_at: string
          youzan_group_id: number
        }
        ComputedFields: never
        Insert: {
          category_id: string
          channel: number
          created_at?: string
          group_name: string
          hq_shop_id: string
          id?: string
          last_error?: string | null
          parent_youzan_group_id?: number | null
          status?: string
          synced_at?: string
          updated_at?: string
          youzan_group_id: number
        }
        Update: {
          category_id?: string
          channel?: number
          created_at?: string
          group_name?: string
          hq_shop_id?: string
          id?: string
          last_error?: string | null
          parent_youzan_group_id?: number | null
          status?: string
          synced_at?: string
          updated_at?: string
          youzan_group_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "youzan_category_group_links_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "inv_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "youzan_category_group_links_hq_shop_id_fkey"
            columns: ["hq_shop_id"]
            isOneToOne: false
            referencedRelation: "youzan_shops"
            referencedColumns: ["id"]
          },
        ]
      }
      youzan_category_group_sync_runs: {
        Row: {
          category_codes: string[]
          channels: number[]
          completed_at: string | null
          dry_run: boolean
          error: string | null
          hq_kdt_id: number | null
          hq_shop_id: string | null
          id: string
          result: NonNullable<Json>
          source_snapshot: NonNullable<Json>
          started_at: string
          status: string
        }
        ComputedFields: never
        Insert: {
          category_codes?: string[]
          channels?: number[]
          completed_at?: string | null
          dry_run?: boolean
          error?: string | null
          hq_kdt_id?: number | null
          hq_shop_id?: string | null
          id?: string
          result?: NonNullable<Json>
          source_snapshot?: NonNullable<Json>
          started_at?: string
          status: string
        }
        Update: {
          category_codes?: string[]
          channels?: number[]
          completed_at?: string | null
          dry_run?: boolean
          error?: string | null
          hq_kdt_id?: number | null
          hq_shop_id?: string | null
          id?: string
          result?: NonNullable<Json>
          source_snapshot?: NonNullable<Json>
          started_at?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "youzan_category_group_sync_runs_hq_shop_id_fkey"
            columns: ["hq_shop_id"]
            isOneToOne: false
            referencedRelation: "youzan_shops"
            referencedColumns: ["id"]
          },
        ]
      }
      youzan_image_refresh_outbox: {
        Row: {
          attempts: number
          claim_token: string | null
          completed_claim_token: string | null
          id: string
          last_error: string | null
          lease_until: string | null
          next_run_at: string
          result: Json | null
          revision: number
          shop_id: string
          sku_id: string
          stale_claim_token: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          claim_token?: string | null
          completed_claim_token?: string | null
          id?: string
          last_error?: string | null
          lease_until?: string | null
          next_run_at?: string
          result?: Json | null
          revision?: number
          shop_id: string
          sku_id: string
          stale_claim_token?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          claim_token?: string | null
          completed_claim_token?: string | null
          id?: string
          last_error?: string | null
          lease_until?: string | null
          next_run_at?: string
          result?: Json | null
          revision?: number
          shop_id?: string
          sku_id?: string
          stale_claim_token?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "youzan_image_refresh_outbox_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "youzan_shops"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "youzan_image_refresh_outbox_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      youzan_items: {
        Row: {
          created_at: string
          id: string
          is_listed: boolean
          item_id: number
          kdt_id: number
          pic_url: string | null
          price: number | null
          raw: Json | null
          shop_id: string
          stock_qty: number
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_listed?: boolean
          item_id: number
          kdt_id: number
          pic_url?: string | null
          price?: number | null
          raw?: Json | null
          shop_id: string
          stock_qty?: number
          title?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_listed?: boolean
          item_id?: number
          kdt_id?: number
          pic_url?: string | null
          price?: number | null
          raw?: Json | null
          shop_id?: string
          stock_qty?: number
          title?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "youzan_items_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "youzan_shops"
            referencedColumns: ["id"]
          },
        ]
      }
      youzan_member_asset_inbox: {
        Row: {
          attempts: number
          biz_id: string | null
          claim_token: string | null
          conflict_count: number
          envelope: Json | null
          event_id: string
          id: string
          kdt_id: number
          last_conflict_at: string | null
          last_conflict_hash: string | null
          lease_until: string | null
          msg_type: string
          msg_version: number | null
          next_attempt_at: string
          payload: NonNullable<Json>
          payload_hash: string
          reason: string | null
          received_at: string
          redelivery_count: number
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          biz_id?: string | null
          claim_token?: string | null
          conflict_count?: number
          envelope?: Json | null
          event_id: string
          id?: string
          kdt_id: number
          last_conflict_at?: string | null
          last_conflict_hash?: string | null
          lease_until?: string | null
          msg_type: string
          msg_version?: number | null
          next_attempt_at?: string
          payload: NonNullable<Json>
          payload_hash: string
          reason?: string | null
          received_at?: string
          redelivery_count?: number
          status?: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          biz_id?: string | null
          claim_token?: string | null
          conflict_count?: number
          envelope?: Json | null
          event_id?: string
          id?: string
          kdt_id?: number
          last_conflict_at?: string | null
          last_conflict_hash?: string | null
          lease_until?: string | null
          msg_type?: string
          msg_version?: number | null
          next_attempt_at?: string
          payload?: NonNullable<Json>
          payload_hash?: string
          reason?: string | null
          received_at?: string
          redelivery_count?: number
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      youzan_member_asset_observations: {
        Row: {
          asset_key: string
          asset_kind: string
          created_at: string
          customer_id: string
          id: string
          kdt_id: number
          last_inbox_id: string | null
          observed: NonNullable<Json>
          observed_at: string
          query_source: string
          row_version: number
          updated_at: string
          yz_open_id: string
        }
        ComputedFields: never
        Insert: {
          asset_key?: string
          asset_kind: string
          created_at?: string
          customer_id: string
          id?: string
          kdt_id: number
          last_inbox_id?: string | null
          observed: NonNullable<Json>
          observed_at: string
          query_source: string
          row_version?: number
          updated_at?: string
          yz_open_id: string
        }
        Update: {
          asset_key?: string
          asset_kind?: string
          created_at?: string
          customer_id?: string
          id?: string
          kdt_id?: number
          last_inbox_id?: string | null
          observed?: NonNullable<Json>
          observed_at?: string
          query_source?: string
          row_version?: number
          updated_at?: string
          yz_open_id?: string
        }
        Relationships: []
      }
      youzan_order_sync_cursors: {
        Row: {
          attempts: number
          created_at: string
          id: string
          last_completed_at: string | null
          last_completed_scan_end: string | null
          last_error: string | null
          last_progress_at: string | null
          lease_expires_at: string | null
          lease_owner: string | null
          method_label: string | null
          next_page: number
          next_run_at: string
          scan_end: string | null
          shop_id: string
          status: string
          total_upserted: number
          updated_at: string
          window_end: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string
          id?: string
          last_completed_at?: string | null
          last_completed_scan_end?: string | null
          last_error?: string | null
          last_progress_at?: string | null
          lease_expires_at?: string | null
          lease_owner?: string | null
          method_label?: string | null
          next_page?: number
          next_run_at?: string
          scan_end?: string | null
          shop_id: string
          status?: string
          total_upserted?: number
          updated_at?: string
          window_end: string
          window_start: string
        }
        Update: {
          attempts?: number
          created_at?: string
          id?: string
          last_completed_at?: string | null
          last_completed_scan_end?: string | null
          last_error?: string | null
          last_progress_at?: string | null
          lease_expires_at?: string | null
          lease_owner?: string | null
          method_label?: string | null
          next_page?: number
          next_run_at?: string
          scan_end?: string | null
          shop_id?: string
          status?: string
          total_upserted?: number
          updated_at?: string
          window_end?: string
          window_start?: string
        }
        Relationships: [
          {
            foreignKeyName: "youzan_order_sync_cursors_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "youzan_shops"
            referencedColumns: ["id"]
          },
        ]
      }
      youzan_orders: {
        Row: {
          buyer_nick: string | null
          buyer_open_id: string | null
          created_time: string | null
          first_item_image: string | null
          id: string
          inserted_at: string
          item_count: number | null
          item_titles: string | null
          kdt_id: number
          num: number | null
          outer_transaction_no: string | null
          pay_time: string | null
          pay_type: number | null
          payment: number | null
          post_fee: number | null
          raw: Json | null
          receiver_address: string | null
          receiver_name: string | null
          receiver_tel: string | null
          shop_id: string
          sku_count: number | null
          source_updated_at: string | null
          status: string | null
          status_text: string | null
          tid: string
          total_fee: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          buyer_nick?: string | null
          buyer_open_id?: string | null
          created_time?: string | null
          first_item_image?: string | null
          id?: string
          inserted_at?: string
          item_count?: number | null
          item_titles?: string | null
          kdt_id: number
          num?: number | null
          outer_transaction_no?: string | null
          pay_time?: string | null
          pay_type?: number | null
          payment?: number | null
          post_fee?: number | null
          raw?: Json | null
          receiver_address?: string | null
          receiver_name?: string | null
          receiver_tel?: string | null
          shop_id: string
          sku_count?: number | null
          source_updated_at?: string | null
          status?: string | null
          status_text?: string | null
          tid: string
          total_fee?: number | null
          updated_at?: string
        }
        Update: {
          buyer_nick?: string | null
          buyer_open_id?: string | null
          created_time?: string | null
          first_item_image?: string | null
          id?: string
          inserted_at?: string
          item_count?: number | null
          item_titles?: string | null
          kdt_id?: number
          num?: number | null
          outer_transaction_no?: string | null
          pay_time?: string | null
          pay_type?: number | null
          payment?: number | null
          post_fee?: number | null
          raw?: Json | null
          receiver_address?: string | null
          receiver_name?: string | null
          receiver_tel?: string | null
          shop_id?: string
          sku_count?: number | null
          source_updated_at?: string | null
          status?: string | null
          status_text?: string | null
          tid?: string
          total_fee?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "youzan_orders_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "youzan_shops"
            referencedColumns: ["id"]
          },
        ]
      }
      youzan_points_log_entries: {
        Row: {
          amount: number
          balance_after: number | null
          biz_value: string | null
          customer_id: string
          description: string | null
          entry_key: string
          expires_at: string | null
          first_synced_at: string
          id: string
          kdt_id: number
          occurred_at: string
          yz_open_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          balance_after?: number | null
          biz_value?: string | null
          customer_id: string
          description?: string | null
          entry_key: string
          expires_at?: string | null
          first_synced_at?: string
          id?: string
          kdt_id: number
          occurred_at: string
          yz_open_id: string
        }
        Update: {
          amount?: number
          balance_after?: number | null
          biz_value?: string | null
          customer_id?: string
          description?: string | null
          entry_key?: string
          expires_at?: string | null
          first_synced_at?: string
          id?: string
          kdt_id?: number
          occurred_at?: string
          yz_open_id?: string
        }
        Relationships: []
      }
      youzan_points_operations: {
        Row: {
          attempts: number
          claim_token: string | null
          created_at: string
          customer_id: string
          id: string
          kdt_id: number
          kind: string
          lease_until: string | null
          operation_key: string
          parent_id: string | null
          points: number
          reason: string | null
          reconcile_evidence: Json | null
          remote_sent_at: string | null
          resolution: string | null
          source_kdt_id: number
          status: string
          updated_at: string
          yz_open_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          claim_token?: string | null
          created_at?: string
          customer_id: string
          id?: string
          kdt_id: number
          kind: string
          lease_until?: string | null
          operation_key: string
          parent_id?: string | null
          points: number
          reason?: string | null
          reconcile_evidence?: Json | null
          remote_sent_at?: string | null
          resolution?: string | null
          source_kdt_id: number
          status?: string
          updated_at?: string
          yz_open_id: string
        }
        Update: {
          attempts?: number
          claim_token?: string | null
          created_at?: string
          customer_id?: string
          id?: string
          kdt_id?: number
          kind?: string
          lease_until?: string | null
          operation_key?: string
          parent_id?: string | null
          points?: number
          reason?: string | null
          reconcile_evidence?: Json | null
          remote_sent_at?: string | null
          resolution?: string | null
          source_kdt_id?: number
          status?: string
          updated_at?: string
          yz_open_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "youzan_points_operations_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "commerce_customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "youzan_points_operations_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "youzan_points_operations"
            referencedColumns: ["id"]
          },
        ]
      }
      youzan_points_projection: {
        Row: {
          balance: number | null
          balance_failed_at: string | null
          balance_failure: string | null
          balance_synced_at: string | null
          created_at: string
          customer_id: string
          kdt_id: number | null
          log_failed_at: string | null
          log_failure: string | null
          log_synced_at: string | null
          log_window_start: string | null
          points_account_version: number | null
          row_version: number
          updated_at: string
          yz_open_id: string | null
        }
        ComputedFields: never
        Insert: {
          balance?: number | null
          balance_failed_at?: string | null
          balance_failure?: string | null
          balance_synced_at?: string | null
          created_at?: string
          customer_id: string
          kdt_id?: number | null
          log_failed_at?: string | null
          log_failure?: string | null
          log_synced_at?: string | null
          log_window_start?: string | null
          points_account_version?: number | null
          row_version?: number
          updated_at?: string
          yz_open_id?: string | null
        }
        Update: {
          balance?: number | null
          balance_failed_at?: string | null
          balance_failure?: string | null
          balance_synced_at?: string | null
          created_at?: string
          customer_id?: string
          kdt_id?: number | null
          log_failed_at?: string | null
          log_failure?: string | null
          log_synced_at?: string | null
          log_window_start?: string | null
          points_account_version?: number | null
          row_version?: number
          updated_at?: string
          yz_open_id?: string | null
        }
        Relationships: []
      }
      youzan_shops: {
        Row: {
          access_token: string | null
          address: string | null
          area_sqm: number | null
          authorized_at: string | null
          chain_probe_at: string | null
          chain_probe_result: Json | null
          chain_probe_status: string
          coord_system: string | null
          coord_updated_at: string | null
          created_at: string
          expires_at: string | null
          id: string
          image_url: string | null
          kdt_id: number
          last_ping_at: string | null
          last_ping_msg: string | null
          last_ping_ok: boolean | null
          latitude: number | null
          longitude: number | null
          manager: string | null
          notes: string | null
          offline_sell_channel_id: number | null
          opened_at: string | null
          ownership: string
          parent_kdt_id: number | null
          phone: string | null
          refresh_token: string | null
          role: string
          sell_channel_id: number | null
          sell_channel_ids: number[]
          shop_name: string
          status: string
          store_format: string
          token_expires_at: string | null
          updated_at: string
          warehouse_code: string | null
          warehouse_name: string | null
        }
        ComputedFields: never
        Insert: {
          access_token?: string | null
          address?: string | null
          area_sqm?: number | null
          authorized_at?: string | null
          chain_probe_at?: string | null
          chain_probe_result?: Json | null
          chain_probe_status?: string
          coord_system?: string | null
          coord_updated_at?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          image_url?: string | null
          kdt_id: number
          last_ping_at?: string | null
          last_ping_msg?: string | null
          last_ping_ok?: boolean | null
          latitude?: number | null
          longitude?: number | null
          manager?: string | null
          notes?: string | null
          offline_sell_channel_id?: number | null
          opened_at?: string | null
          ownership?: string
          parent_kdt_id?: number | null
          phone?: string | null
          refresh_token?: string | null
          role?: string
          sell_channel_id?: number | null
          sell_channel_ids?: number[]
          shop_name: string
          status?: string
          store_format?: string
          token_expires_at?: string | null
          updated_at?: string
          warehouse_code?: string | null
          warehouse_name?: string | null
        }
        Update: {
          access_token?: string | null
          address?: string | null
          area_sqm?: number | null
          authorized_at?: string | null
          chain_probe_at?: string | null
          chain_probe_result?: Json | null
          chain_probe_status?: string
          coord_system?: string | null
          coord_updated_at?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          image_url?: string | null
          kdt_id?: number
          last_ping_at?: string | null
          last_ping_msg?: string | null
          last_ping_ok?: boolean | null
          latitude?: number | null
          longitude?: number | null
          manager?: string | null
          notes?: string | null
          offline_sell_channel_id?: number | null
          opened_at?: string | null
          ownership?: string
          parent_kdt_id?: number | null
          phone?: string | null
          refresh_token?: string | null
          role?: string
          sell_channel_id?: number | null
          sell_channel_ids?: number[]
          shop_name?: string
          status?: string
          store_format?: string
          token_expires_at?: string | null
          updated_at?: string
          warehouse_code?: string | null
          warehouse_name?: string | null
        }
        Relationships: []
      }
      youzan_stock_sync_queue: {
        Row: {
          action: string
          attempts: number
          created_at: string
          id: string
          last_error: string | null
          location_id: string | null
          next_run_at: string
          operation_id: string
          reason: string
          shop_id: string | null
          sku_id: string
          status: string
          target_is_display: boolean | null
          target_stock: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          action?: string
          attempts?: number
          created_at?: string
          id?: string
          last_error?: string | null
          location_id?: string | null
          next_run_at?: string
          operation_id?: string
          reason?: string
          shop_id?: string | null
          sku_id: string
          status?: string
          target_is_display?: boolean | null
          target_stock: number
          updated_at?: string
        }
        Update: {
          action?: string
          attempts?: number
          created_at?: string
          id?: string
          last_error?: string | null
          location_id?: string | null
          next_run_at?: string
          operation_id?: string
          reason?: string
          shop_id?: string | null
          sku_id?: string
          status?: string
          target_is_display?: boolean | null
          target_stock?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "youzan_stock_sync_queue_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "youzan_stock_sync_queue_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "youzan_shops"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "youzan_stock_sync_queue_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      youzan_sync_logs: {
        Row: {
          action: string
          count_in: number
          count_out: number
          error: string | null
          finished_at: string | null
          id: string
          kdt_id: number | null
          message: string | null
          shop_id: string | null
          started_at: string
          status: string
        }
        ComputedFields: never
        Insert: {
          action: string
          count_in?: number
          count_out?: number
          error?: string | null
          finished_at?: string | null
          id?: string
          kdt_id?: number | null
          message?: string | null
          shop_id?: string | null
          started_at?: string
          status?: string
        }
        Update: {
          action?: string
          count_in?: number
          count_out?: number
          error?: string | null
          finished_at?: string | null
          id?: string
          kdt_id?: number | null
          message?: string | null
          shop_id?: string | null
          started_at?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "youzan_sync_logs_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "youzan_shops"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      storefront_ready_listings: {
        Row: {
          category: string | null
          compare_at_price: number | null
          condition_grade: string | null
          cover_url: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          epc: string | null
          id: string | null
          image_paths: Json | null
          image_urls: Json | null
          location_id: string | null
          pending_display: Json | null
          price: number | null
          product_type: string | null
          published_at: string | null
          readiness_hold: boolean | null
          sku_id: string | null
          sold_at: string | null
          status: string | null
          title: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          compare_at_price?: number | null
          condition_grade?: string | null
          cover_url?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          epc?: string | null
          id?: string | null
          image_paths?: Json | null
          image_urls?: Json | null
          location_id?: string | null
          pending_display?: Json | null
          price?: number | null
          product_type?: string | null
          published_at?: string | null
          readiness_hold?: boolean | null
          sku_id?: string | null
          sold_at?: string | null
          status?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          category?: string | null
          compare_at_price?: number | null
          condition_grade?: string | null
          cover_url?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          epc?: string | null
          id?: string | null
          image_paths?: Json | null
          image_urls?: Json | null
          location_id?: string | null
          pending_display?: Json | null
          price?: number | null
          product_type?: string | null
          published_at?: string | null
          readiness_hold?: boolean | null
          sku_id?: string | null
          sold_at?: string | null
          status?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "commerce_listings_epc_fkey"
            columns: ["epc"]
            isOneToOne: false
            referencedRelation: "inv_epcs"
            referencedColumns: ["epc"]
          },
          {
            foreignKeyName: "commerce_listings_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "inv_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commerce_listings_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "inv_skus"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      aigc_sso_cleanup_expired: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      channel_sync_outbox_row_visible: {
        Args: { p_payload: Json }
        Returns: boolean
      }
      claim_channel_sync_tasks: {
        Args: {
          p_lease_seconds?: number
          p_limit?: number
          p_worker_id: string
        }
        Returns: {
          action: string
          attempts: number
          channel: string
          channel_listing_id: string | null
          claimed_at: string | null
          completed_at: string | null
          created_at: string
          dedupe_key: string
          id: string
          inventory_version: number
          last_error: string | null
          lease_expires_at: string | null
          max_attempts: number
          next_run_at: string
          priority: number
          request_payload: NonNullable<Json>
          response_preview: string | null
          shop_id: string | null
          sku_id: string
          status: string
          target_stock: number | null
          trace_id: string | null
          updated_at: string
          worker_id: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "channel_sync_outbox"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      claim_channel_sync_tasks_v2: {
        Args: {
          p_action?: string
          p_lease_seconds?: number
          p_limit?: number
          p_sku_id?: string
          p_worker_id: string
        }
        Returns: {
          action: string
          attempts: number
          channel: string
          channel_listing_id: string | null
          claimed_at: string | null
          completed_at: string | null
          created_at: string
          dedupe_key: string
          id: string
          inventory_version: number
          last_error: string | null
          lease_expires_at: string | null
          max_attempts: number
          next_run_at: string
          priority: number
          request_payload: NonNullable<Json>
          response_preview: string | null
          shop_id: string | null
          sku_id: string
          status: string
          target_stock: number | null
          trace_id: string | null
          updated_at: string
          worker_id: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "channel_sync_outbox"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      commerce_admin_adjust_membership: {
        Args: {
          p_action: string
          p_customer_id: string
          p_idempotency_key: string
          p_operator_id: string
          p_payload: Json
          p_reason: string
          p_reference: string
        }
        Returns: Json
      }
      commerce_apply_ordinary_payment: {
        Args: { p_event: Json }
        Returns: Json
      }
      commerce_apply_ordinary_refund: { Args: { p_event: Json }; Returns: Json }
      commerce_capture_payment_allocation: {
        Args: {
          p_item_snapshots: Json
          p_order_id: string
          p_payment_id: string
          p_suborders: Json
        }
        Returns: undefined
      }
      commerce_claim_refund_intent: {
        Args: { p_intent_id: string; p_lease_seconds: number }
        Returns: Json
      }
      commerce_claim_refund_intents: {
        Args: { p_lease_seconds: number; p_limit: number }
        Returns: Json
      }
      commerce_close_order_if_fully_refunded: {
        Args: { p_evidence: Json; p_order_id: string; p_reason: string }
        Returns: boolean
      }
      commerce_close_ordinary_payment: {
        Args: { p_close_evidence: Json; p_payment_id: string }
        Returns: Json
      }
      commerce_create_after_sale: {
        Args: {
          p_evidence_urls?: Json
          p_order_item_id: string
          p_reason_code: string
          p_reason_text?: string
          p_requested_amount?: number
          p_type: string
          p_user_id: string
        }
        Returns: {
          after_sale_no: string
          approved_amount: number | null
          assigned_to: string | null
          closed_at: string | null
          created_at: string
          evidence_urls: NonNullable<Json>
          id: string
          inspected_at: string | null
          location_id: string
          order_id: string
          order_item_id: string
          reason_code: string
          reason_text: string | null
          received_at: string | null
          refund_requested_at: string | null
          refunded_at: string | null
          rejection_reason: string | null
          requested_amount: number
          requested_at: string
          return_carrier: string | null
          return_tracking_no: string | null
          reviewed_at: string | null
          status: string
          store_note: string | null
          type: string
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "commerce_after_sales"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      commerce_create_order: {
        Args: {
          p_courier_provider: string
          p_courier_service_code: string
          p_courier_service_name?: string
          p_customer_note?: string
          p_idempotency_key: string
          p_listing_ids: string[]
          p_quote_snapshot?: Json
          p_recipient_name: string
          p_recipient_phone: string
          p_shipping_address: Json
          p_shipping_fee?: number
          p_user_id: string
        }
        Returns: {
          authorization_id: string | null
          benefit_snapshot: NonNullable<Json>
          cancelled_at: string | null
          completed_at: string | null
          courier_provider: string | null
          courier_quote_snapshot: Json | null
          courier_service_code: string | null
          courier_service_name: string | null
          created_at: string
          currency: string
          customer_id: string | null
          customer_note: string | null
          discount_snapshot: NonNullable<Json>
          discount_total: number
          fulfillment_method: string
          id: string
          idempotency_key: string
          metadata: NonNullable<Json>
          operator_id: string | null
          order_no: string
          order_status: string
          paid_at: string | null
          payment_route: Json | null
          payment_status: string
          pos_shift_id: string | null
          provider_transaction_id: string | null
          recipient_name: string | null
          recipient_phone: string | null
          reservation_expires_at: string
          sale_location_id: string | null
          shipping_address: Json | null
          shipping_fee: number
          source_channel: string
          subtotal: number
          total_amount: number
          updated_at: string
          user_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "commerce_orders"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      commerce_create_order_in_channel: {
        Args: { p_args: Json; p_channel: string; p_function: string }
        Returns: Json
      }
      commerce_create_order_v2: {
        Args: {
          p_courier_provider: string
          p_courier_service_code: string
          p_courier_service_name?: string
          p_customer_note?: string
          p_idempotency_key: string
          p_items: Json
          p_quote_snapshot?: Json
          p_recipient_name: string
          p_recipient_phone: string
          p_shipping_address: Json
          p_shipping_fee?: number
          p_user_id: string
        }
        Returns: {
          authorization_id: string | null
          benefit_snapshot: NonNullable<Json>
          cancelled_at: string | null
          completed_at: string | null
          courier_provider: string | null
          courier_quote_snapshot: Json | null
          courier_service_code: string | null
          courier_service_name: string | null
          created_at: string
          currency: string
          customer_id: string | null
          customer_note: string | null
          discount_snapshot: NonNullable<Json>
          discount_total: number
          fulfillment_method: string
          id: string
          idempotency_key: string
          metadata: NonNullable<Json>
          operator_id: string | null
          order_no: string
          order_status: string
          paid_at: string | null
          payment_route: Json | null
          payment_status: string
          pos_shift_id: string | null
          provider_transaction_id: string | null
          recipient_name: string | null
          recipient_phone: string | null
          reservation_expires_at: string
          sale_location_id: string | null
          shipping_address: Json | null
          shipping_fee: number
          source_channel: string
          subtotal: number
          total_amount: number
          updated_at: string
          user_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "commerce_orders"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      commerce_create_ordinary_flash_order: {
        Args: {
          p_app_id: string
          p_customer_id: string
          p_customer_note: string
          p_idempotency_key: string
          p_items: Json
          p_merchant_id: string
          p_owned_location_ids: string[]
          p_quote_snapshot: Json
          p_recipient_name: string
          p_recipient_phone: string
          p_shipping_address: Json
        }
        Returns: Json
      }
      commerce_create_ordinary_order: {
        Args: {
          p_app_id: string
          p_courier_provider: string
          p_courier_service_code: string
          p_courier_service_name: string
          p_customer_id: string
          p_customer_note: string
          p_idempotency_key: string
          p_items: Json
          p_merchant_id: string
          p_owned_location_ids: string[]
          p_quote_snapshot: Json
          p_recipient_name: string
          p_recipient_phone: string
          p_shipping_address: Json
          p_shipping_fee: number
        }
        Returns: Json
      }
      commerce_create_ordinary_pickup_order: {
        Args: {
          p_app_id: string
          p_customer_id: string
          p_customer_note: string
          p_idempotency_key: string
          p_items: Json
          p_merchant_id: string
          p_owned_location_ids: string[]
          p_quote_snapshot: Json
          p_recipient_name: string
          p_recipient_phone: string
        }
        Returns: Json
      }
      commerce_flash_deliver_fulfillment: {
        Args: {
          p_actor_user_id: string
          p_fulfillment_id: string
          p_idempotency_key: string
          p_lines: Json
          p_location_id: string
          p_note?: string
        }
        Returns: Json
      }
      commerce_fulfillment_block: {
        Args: { p_fulfillment_id: string }
        Returns: string
      }
      commerce_fulfillment_pick_facts: {
        Args: { p_fulfillment_id: string }
        Returns: Json
      }
      commerce_item_cleared_shortage_qty: {
        Args: { p_fulfillment_item_id: string }
        Returns: number
      }
      commerce_listing_availability: {
        Args: { p_listing_ids: string[] }
        Returns: {
          available_qty: number
          listing_id: string
          product_type: string
        }[]
      }
      commerce_manual_ship_fulfillment:
        | {
            Args: {
              p_actor_user_id: string
              p_fulfillment_id: string
              p_idempotency_key: string
              p_lines: Json
              p_location_id: string
              p_provider: string
              p_tracking_no: string
            }
            Returns: Json
          }
        | {
            Args: {
              p_actor_user_id: string
              p_carrier_label: string
              p_fulfillment_id: string
              p_idempotency_key: string
              p_lines: Json
              p_location_id: string
              p_provider: string
              p_tracking_no: string
            }
            Returns: Json
          }
      commerce_mark_order_paid: {
        Args: {
          p_order_id: string
          p_paid_at?: string
          p_provider_transaction_id: string
        }
        Returns: {
          authorization_id: string | null
          benefit_snapshot: NonNullable<Json>
          cancelled_at: string | null
          completed_at: string | null
          courier_provider: string | null
          courier_quote_snapshot: Json | null
          courier_service_code: string | null
          courier_service_name: string | null
          created_at: string
          currency: string
          customer_id: string | null
          customer_note: string | null
          discount_snapshot: NonNullable<Json>
          discount_total: number
          fulfillment_method: string
          id: string
          idempotency_key: string
          metadata: NonNullable<Json>
          operator_id: string | null
          order_no: string
          order_status: string
          paid_at: string | null
          payment_route: Json | null
          payment_status: string
          pos_shift_id: string | null
          provider_transaction_id: string | null
          recipient_name: string | null
          recipient_phone: string | null
          reservation_expires_at: string
          sale_location_id: string | null
          shipping_address: Json | null
          shipping_fee: number
          source_channel: string
          subtotal: number
          total_amount: number
          updated_at: string
          user_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "commerce_orders"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      commerce_mark_ordinary_order_paid: {
        Args: {
          p_order_id: string
          p_paid_at: string
          p_provider_transaction_id: string
        }
        Returns: {
          authorization_id: string | null
          benefit_snapshot: NonNullable<Json>
          cancelled_at: string | null
          completed_at: string | null
          courier_provider: string | null
          courier_quote_snapshot: Json | null
          courier_service_code: string | null
          courier_service_name: string | null
          created_at: string
          currency: string
          customer_id: string | null
          customer_note: string | null
          discount_snapshot: NonNullable<Json>
          discount_total: number
          fulfillment_method: string
          id: string
          idempotency_key: string
          metadata: NonNullable<Json>
          operator_id: string | null
          order_no: string
          order_status: string
          paid_at: string | null
          payment_route: Json | null
          payment_status: string
          pos_shift_id: string | null
          provider_transaction_id: string | null
          recipient_name: string | null
          recipient_phone: string | null
          reservation_expires_at: string
          sale_location_id: string | null
          shipping_address: Json | null
          shipping_fee: number
          source_channel: string
          subtotal: number
          total_amount: number
          updated_at: string
          user_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "commerce_orders"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      commerce_newcomer_backfill: {
        Args: { p_limit?: number }
        Returns: number
      }
      commerce_newcomer_backfill_scoped: {
        Args: { p_customer_ids: string[]; p_limit: number }
        Returns: number
      }
      commerce_newcomer_claim: {
        Args: { p_lease_seconds: number; p_limit: number }
        Returns: {
          amount_fen: number
          attempts: number
          claim_token: string
          customer_id: string
          mode: string
          request_key: string
          slot_id: string
          threshold_fen: number
          validity_days: number
          youzan_coupon_group_id: string
        }[]
      }
      commerce_newcomer_claim_scoped: {
        Args: {
          p_customer_ids: string[]
          p_lease_seconds: number
          p_limit: number
        }
        Returns: {
          amount_fen: number
          attempts: number
          claim_token: string
          customer_id: string
          mode: string
          request_key: string
          slot_id: string
          threshold_fen: number
          validity_days: number
          youzan_coupon_group_id: string
        }[]
      }
      commerce_newcomer_enroll: {
        Args: { p_customer: string; p_location: string }
        Returns: Json
      }
      commerce_newcomer_finish: {
        Args: {
          p_coupon_id: string
          p_error: string
          p_outcome: string
          p_slot: string
          p_token: string
        }
        Returns: string
      }
      commerce_newcomer_finish_success: {
        Args: {
          p_activity_id: string
          p_amount_fen: number
          p_coupon_id: string
          p_slot: string
          p_threshold_fen: number
          p_token: string
          p_valid_end: string
          p_valid_start: string
          p_verify_code: string
        }
        Returns: string
      }
      commerce_newcomer_identity_check: {
        Args: { p_slot: string; p_token: string }
        Returns: Json
      }
      commerce_newcomer_retry: { Args: { p_grant: string }; Returns: number }
      commerce_newcomer_summary: { Args: { p_customer: string }; Returns: Json }
      commerce_newcomer_verify_code: {
        Args: { p_request_key: string }
        Returns: string
      }
      commerce_order_is_refund_closed: {
        Args: { p_order_id: string }
        Returns: boolean
      }
      commerce_order_item_reserved_fen: {
        Args: { p_order_item_id: string; p_payment_id: string }
        Returns: number
      }
      commerce_order_settlement_block: {
        Args: { p_order_id: string }
        Returns: string
      }
      commerce_payment_reserved_fen: {
        Args: { p_payment_id: string }
        Returns: number
      }
      commerce_pickup_actor_can: {
        Args: { p_actor: string; p_location_id: string }
        Returns: boolean
      }
      commerce_pickup_block_reason: {
        Args: { p_fulfillment_id: string; p_order_id: string }
        Returns: string
      }
      commerce_pickup_issue_codes: {
        Args: { p_order_id: string }
        Returns: number
      }
      commerce_pickup_mark_ready: {
        Args: {
          p_actor_user_id: string
          p_fulfillment_id: string
          p_idempotency_key: string
          p_location_id: string
        }
        Returns: Json
      }
      commerce_pickup_redeem: {
        Args: {
          p_actor_user_id: string
          p_code: string
          p_expected_fulfillment_id?: string
          p_idempotency_key: string
          p_location_id: string
          p_qr_payload: string
        }
        Returns: Json
      }
      commerce_points_earning_enabled: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      commerce_points_earning_lock_order: {
        Args: { p_alias_keys: string[]; p_canonical_key: string }
        Returns: {
          canonical_key: string
          created_at: string
          customer_id: string | null
          goods_paid_fen: number | null
          granted_points: number
          hold_reason: string | null
          id: string
          paid_at: string | null
          rule_version: string | null
          source: string | null
          status: string
          updated_at: string
          version: number
        }
        SetofOptions: {
          from: "*"
          to: "commerce_points_earning_orders"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      commerce_points_earning_settle: {
        Args: { p_order_id: string }
        Returns: Json
      }
      commerce_points_record_order_paid: {
        Args: {
          p_alias_keys: string[]
          p_canonical_key: string
          p_customer_id: string
          p_discount_detail_complete: boolean
          p_goods_paid_fen: number
          p_paid_at: string
          p_points_coupon_used: boolean
          p_rule_version: string
          p_source: string
        }
        Returns: Json
      }
      commerce_points_record_order_refund: {
        Args: {
          p_alias_keys: string[]
          p_canonical_key: string
          p_goods_refund_fen: number
          p_refund_key: string
        }
        Returns: Json
      }
      commerce_prepare_ordinary_payment: {
        Args: {
          p_customer_id: string
          p_idempotency_key: string
          p_openid: string
          p_order_id: string
        }
        Returns: Json
      }
      commerce_prepare_ordinary_refund: {
        Args: {
          p_after_sale_id: string
          p_idempotency_key: string
          p_operator_id: string
          p_payment_id: string
        }
        Returns: Json
      }
      commerce_quote_checkout: {
        Args: { p_coupon_id: string; p_customer_id: string; p_items: Json }
        Returns: Json
      }
      commerce_quote_checkout_v2: {
        Args: {
          p_coupon_id: string
          p_customer_id: string
          p_fulfillment_method?: string
          p_items: Json
        }
        Returns: Json
      }
      commerce_quote_store_shipping: { Args: { p_items: Json }; Returns: Json }
      commerce_record_order_origin: {
        Args: {
          p_customer_id: string
          p_evidence: string
          p_order_id: string
          p_platform: string
        }
        Returns: Json
      }
      commerce_record_ordinary_prepay: {
        Args: {
          p_expires_at: string
          p_lease_token: string
          p_payment_id: string
          p_payment_payload: Json
          p_prepay_id: string
        }
        Returns: Json
      }
      commerce_record_ordinary_refund: {
        Args: {
          p_lease_token: string
          p_provider_refund_id: string
          p_refund_id: string
        }
        Returns: Json
      }
      commerce_release_expired_reservations: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      commerce_reserve_recognition_quota: {
        Args: {
          p_customer_id: string
          p_request_id: string
          p_usage_date?: string
        }
        Returns: Json
      }
      commerce_settle_refund_intent: {
        Args: {
          p_error: string
          p_intent_id: string
          p_lease_token: string
          p_refund_id: string
          p_retry_delay_seconds: number
          p_state: string
        }
        Returns: Json
      }
      commerce_shortage_refund_cleared: {
        Args: { p_shortage_id: string }
        Returns: boolean
      }
      commerce_storefront_coupon_options: {
        Args: { p_customer_id: string; p_items: Json }
        Returns: Json
      }
      commerce_storefront_pickup_eligibility: {
        Args: { p_order_ids: string[] }
        Returns: {
          block_reason: string
          fulfillment_id: string
          order_id: string
        }[]
      }
      commerce_transition_after_sale: {
        Args: {
          p_after_sale_id: string
          p_approved_amount?: number
          p_next_status: string
          p_operator_id?: string
          p_rejection_reason?: string
          p_store_note?: string
        }
        Returns: {
          after_sale_no: string
          approved_amount: number | null
          assigned_to: string | null
          closed_at: string | null
          created_at: string
          evidence_urls: NonNullable<Json>
          id: string
          inspected_at: string | null
          location_id: string
          order_id: string
          order_item_id: string
          reason_code: string
          reason_text: string | null
          received_at: string | null
          refund_requested_at: string | null
          refunded_at: string | null
          rejection_reason: string | null
          requested_amount: number
          requested_at: string
          return_carrier: string | null
          return_tracking_no: string | null
          reviewed_at: string | null
          status: string
          store_note: string | null
          type: string
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "commerce_after_sales"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      commerce_youzan_mirror_apply_status: {
        Args: { p_external_id: string; p_mirror: string; p_status: string }
        Returns: string
      }
      commit_sale: {
        Args: {
          p_epc?: string
          p_event_type?: string
          p_location_id?: string
          p_raw_payload?: Json
          p_sku_id: string
          p_source_channel: string
          p_source_order_id: string
          p_source_shop_id?: string
        }
        Returns: Json
      }
      commit_youzan_sale_line: {
        Args: {
          p_legacy_order_id?: string
          p_location_id?: string
          p_raw_payload?: Json
          p_sku_id: string
          p_source_channel: string
          p_source_order_id: string
          p_source_shop_id?: string
        }
        Returns: Json
      }
      content_system_actor: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      custom_print_card_claim: {
        Args: { p_lease_seconds?: number; p_limit: number }
        Returns: {
          ai_actor_user_id: string | null
          ai_policy_version: string | null
          attempts: number
          client_op_id: string
          content: Json | null
          created_at: string
          created_by: string
          error: string | null
          formats: string[]
          id: string
          instructions: string
          job_token: string | null
          lease_until: string | null
          location_id: string
          published_at: string | null
          published_by: string | null
          reference_device_id: string | null
          reference_image_path: string | null
          state: string
          status: string
          topic: string
          updated_at: string
          version: number
        }[]
        SetofOptions: {
          from: "*"
          to: "custom_print_cards"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      custom_transfer_can_access: {
        Args: { p_location: string; p_user: string }
        Returns: boolean
      }
      custom_transfer_create: {
        Args: {
          p_from: string
          p_lines: Json
          p_note: string
          p_operation: string
          p_to: string
          p_user: string
        }
        Returns: Json
      }
      custom_transfer_is_hq: { Args: { p_user: string }; Returns: boolean }
      custom_transfer_is_legacy: { Args: { p_id: string }; Returns: boolean }
      custom_transfer_products: {
        Args: { p_location: string; p_query?: string; p_user: string }
        Returns: Json
      }
      custom_transfer_queue_is_unlinked: {
        Args: { p_id: string }
        Returns: boolean
      }
      custom_transfer_receive: {
        Args: { p_photos: string[]; p_transfer: string; p_user: string }
        Returns: Json
      }
      custom_transfer_reserved: {
        Args: { p_location: string; p_sku: string }
        Returns: number
      }
      erp_ai_budget_finish: {
        Args: {
          p_actor: string
          p_actual_nano: number
          p_attempt: string
          p_budget: string
          p_location: string
          p_receipt: Json
        }
        Returns: Json
      }
      erp_ai_budget_open: {
        Args: { p_actor: string; p_budget: string; p_location: string }
        Returns: Json
      }
      erp_ai_budget_reserve: {
        Args: {
          p_actor: string
          p_attempt: string
          p_budget: string
          p_location: string
          p_quote_nano: number
          p_request_sha: string
          p_stage: string
        }
        Returns: Json
      }
      erp_ai_content_job_budget: { Args: { p_job_id: string }; Returns: Json }
      erp_ai_image_cost_pro_plan_begin: {
        Args: {
          p_image: string
          p_image_attempt: string
          p_plan: string
          p_request_sha: string
          p_scope: Json
        }
        Returns: Json
      }
      erp_ai_image_cost_pro_plan_quality: {
        Args: {
          p_attempt: string
          p_plan: string
          p_quote_nano: number
          p_request_sha: string
          p_scope: Json
        }
        Returns: Json
      }
      erp_ai_image_cost_reserve: {
        Args: {
          p_attempt: string
          p_images: string[]
          p_quote_nano: number
          p_request_sha: string
          p_scope: Json
          p_stage: string
        }
        Returns: Json
      }
      erp_ai_image_cost_snapshot: { Args: { p_scope: Json }; Returns: Json }
      erp_ai_image_cost_v2_finish: {
        Args: {
          p_actual_nano: number
          p_attempt: string
          p_receipt: Json
          p_scope: Json
        }
        Returns: Json
      }
      erp_ai_image_cost_v2_open: { Args: { p_scope: Json }; Returns: Json }
      erp_ai_image_cost_v2_plan_begin: {
        Args: {
          p_image: string
          p_image_attempt: string
          p_plan: string
          p_request_sha: string
          p_scope: Json
        }
        Returns: Json
      }
      erp_ai_image_cost_v2_plan_cancel: {
        Args: { p_plan: string; p_scope: Json }
        Returns: Json
      }
      erp_ai_image_cost_v2_plan_quality: {
        Args: {
          p_attempt: string
          p_plan: string
          p_quote_nano: number
          p_request_sha: string
          p_scope: Json
        }
        Returns: Json
      }
      erp_ai_image_cost_v2_reserve: {
        Args: {
          p_attempt: string
          p_images: string[]
          p_quote_nano: number
          p_request_sha: string
          p_scope: Json
          p_stage: string
        }
        Returns: Json
      }
      erp_ai_image_plan_begin: {
        Args: {
          p_image_attempt: string
          p_image_sha: string
          p_plan: string
          p_scope: Json
        }
        Returns: Json
      }
      erp_ai_image_plan_cancel: {
        Args: { p_plan: string; p_scope: Json }
        Returns: Json
      }
      erp_ai_image_plan_quality: {
        Args: {
          p_attempt: string
          p_plan: string
          p_quote_nano: number
          p_request_sha: string
          p_scope: Json
        }
        Returns: Json
      }
      erp_ai_listing_job_budget: { Args: { p_job_id: string }; Returns: Json }
      erp_ai_pro_image_plan_begin: {
        Args: {
          p_image_attempt: string
          p_image_sha: string
          p_plan: string
          p_scope: Json
        }
        Returns: Json
      }
      erp_ai_pro_image_plan_quality: {
        Args: {
          p_attempt: string
          p_plan: string
          p_quote_nano: number
          p_request_sha: string
          p_scope: Json
        }
        Returns: Json
      }
      erp_ai_product_budget_finish: {
        Args: {
          p_actor: string
          p_actual_nano: number
          p_attempt: string
          p_budget: string
          p_location: string
          p_operation: string
          p_operation_location: string
          p_operator: string
          p_receipt: Json
        }
        Returns: Json
      }
      erp_ai_product_budget_open: {
        Args: {
          p_actor: string
          p_budget: string
          p_location: string
          p_operation: string
          p_operation_location: string
          p_operator: string
        }
        Returns: Json
      }
      erp_ai_product_budget_reserve: {
        Args: {
          p_actor: string
          p_attempt: string
          p_budget: string
          p_location: string
          p_operation: string
          p_operation_location: string
          p_operator: string
          p_quote_nano: number
          p_request_sha: string
          p_stage: string
        }
        Returns: Json
      }
      erp_ai_product_content_save: {
        Args: {
          p_device: string
          p_location: string
          p_operation: string
          p_operator: string
          p_policy: string
          p_request: Json
          p_sku: string
        }
        Returns: Json
      }
      erp_ai_product_operation_open: {
        Args: {
          p_device: string
          p_kind: string
          p_location: string
          p_operation: string
          p_operator: string
          p_policy: string
          p_sku: string
          p_source_path: string
        }
        Returns: Json
      }
      erp_ai_shared_cost_finish: {
        Args: {
          p_actual_nano: number
          p_attempt: string
          p_receipt: Json
          p_scope: Json
        }
        Returns: Json
      }
      erp_ai_shared_cost_open: { Args: { p_scope: Json }; Returns: Json }
      erp_ai_shared_cost_reserve: {
        Args: {
          p_attempt: string
          p_quote_nano: number
          p_request_sha: string
          p_scope: Json
          p_stage: string
        }
        Returns: Json
      }
      erp_ai_web_budget_finish: {
        Args: {
          p_actor: string
          p_actual_nano: number
          p_attempt: string
          p_budget: string
          p_draft: string
          p_receipt: Json
        }
        Returns: Json
      }
      erp_ai_web_budget_open: {
        Args: { p_actor: string; p_budget: string; p_draft: string }
        Returns: Json
      }
      erp_ai_web_budget_reserve: {
        Args: {
          p_actor: string
          p_attempt: string
          p_budget: string
          p_draft: string
          p_quote_nano: number
          p_request_sha: string
          p_stage: string
        }
        Returns: Json
      }
      erp_ai_web_draft_finish_save: {
        Args: { p_actor: string; p_draft: string; p_fingerprint: string }
        Returns: Json
      }
      erp_ai_web_draft_open: {
        Args: { p_actor: string; p_draft: string; p_policy: string }
        Returns: Json
      }
      erp_ai_web_draft_prepare_save: {
        Args: {
          p_actor: string
          p_draft: string
          p_fingerprint: string
          p_payload: Json
        }
        Returns: Json
      }
      erp_ai_web_product_budget_finish: {
        Args: {
          p_actor: string
          p_actual_nano: number
          p_attempt: string
          p_budget: string
          p_draft: string
          p_operation: string
          p_operation_location: string
          p_operator: string
          p_receipt: Json
        }
        Returns: Json
      }
      erp_ai_web_product_budget_open: {
        Args: {
          p_actor: string
          p_budget: string
          p_draft: string
          p_operation: string
          p_operation_location: string
          p_operator: string
        }
        Returns: Json
      }
      erp_ai_web_product_budget_reserve: {
        Args: {
          p_actor: string
          p_attempt: string
          p_budget: string
          p_draft: string
          p_operation: string
          p_operation_location: string
          p_operator: string
          p_quote_nano: number
          p_request_sha: string
          p_stage: string
        }
        Returns: Json
      }
      erp_ai_web_retouch_operation_open: {
        Args: {
          p_location: string
          p_operation: string
          p_operator: string
          p_policy: string
          p_sku: string
          p_source_path: string
        }
        Returns: Json
      }
      erp_push_can_deliver: {
        Args: { p_event: string; p_install: string }
        Returns: boolean
      }
      erp_push_claim: {
        Args: { p_limit?: number }
        Returns: {
          attempts: number
          event_id: string
          install_id: string
          last_reason: string | null
          last_status: number | null
          lease_id: string | null
          retry_at: string
          revision: string | null
          sent_at: string | null
          state: string
        }[]
        SetofOptions: {
          from: "*"
          to: "erp_push_deliveries"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      erp_push_finish: {
        Args: {
          p_disable: boolean
          p_event: string
          p_install: string
          p_lease: string
          p_reason: string
          p_revision: string
          p_state: string
          p_status: number
        }
        Returns: undefined
      }
      erp_push_location_allowed: {
        Args: { p_location: string; p_support?: boolean; p_user: string }
        Returns: boolean
      }
      erp_push_register: {
        Args: {
          p_device: string
          p_enabled: boolean
          p_install: string
          p_location: string
          p_sequence: number
          p_session: string
          p_token: string
          p_user: string
        }
        Returns: boolean
      }
      erp_push_target: {
        Args: {
          p_event: string
          p_install: string
          p_lease: string
          p_revision: string
        }
        Returns: Json
      }
      erp_rapid_listing_cancel: {
        Args: {
          p_actor: string
          p_batch: string
          p_capture: string
          p_device: string
          p_location: string
        }
        Returns: Json
      }
      erp_rapid_listing_check:
        | { Args: { p_claim: string; p_job: string }; Returns: boolean }
        | {
            Args: { p_claim: string; p_job: string; p_run_revision: number }
            Returns: boolean
          }
      erp_rapid_listing_claim: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      erp_rapid_listing_discard: {
        Args: {
          p_actor: string
          p_batch: string
          p_captures: string[]
          p_device: string
          p_location: string
        }
        Returns: Json
      }
      erp_rapid_listing_drain_v1: { Args: { p_nonce: string }; Returns: Json }
      erp_rapid_listing_enqueue: {
        Args: {
          p_actor: string
          p_batch: string
          p_budget: string
          p_capture: string
          p_device: string
          p_location: string
          p_ordinal: number
          p_policy: string
          p_source: string
        }
        Returns: Json
      }
      erp_rapid_listing_finish:
        | {
            Args: {
              p_claim: string
              p_error: string
              p_job: string
              p_result: Json
              p_status: string
            }
            Returns: boolean
          }
        | {
            Args: {
              p_claim: string
              p_error: string
              p_job: string
              p_result: Json
              p_run_revision: number
              p_status: string
            }
            Returns: boolean
          }
      erp_rapid_listing_intake: {
        Args: {
          p_actor: string
          p_batch: string
          p_budget: string
          p_capture: string
          p_device: string
          p_location: string
          p_md5: string
          p_ordinal: number
          p_sha256: string
          p_size: number
        }
        Returns: Json
      }
      erp_rapid_listing_list: {
        Args: {
          p_actor: string
          p_batch: string
          p_device: string
          p_location: string
        }
        Returns: Json
      }
      erp_rapid_listing_retry: {
        Args: {
          p_actor: string
          p_batch: string
          p_capture: string
          p_device: string
          p_expected_job: string
          p_expected_revision: number
          p_location: string
          p_request: string
          p_sha256: string
        }
        Returns: Json
      }
      finish_channel_sync_task: {
        Args: {
          p_error?: string
          p_id: string
          p_next_run_at?: string
          p_status: string
          p_worker_id: string
        }
        Returns: boolean
      }
      fulfillment_bind_tote: {
        Args: {
          p_fulfillment_id: string
          p_location_id: string
          p_tote_code: string
        }
        Returns: {
          claimed_at: string | null
          claimed_by: string | null
          claimed_device_id: string | null
          code: string
          created_at: string
          handed_over_at: string | null
          id: string
          location_id: string
          order_id: string
          packed_at: string | null
          packing_started_at: string | null
          picked_at: string | null
          picking_started_at: string | null
          priority: number
          status: string
          tote_id: string | null
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "fulfillments"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      fulfillment_claim_task: {
        Args: {
          p_device_id: string
          p_fulfillment_id: string
          p_location_id: string
          p_operator_id?: string
        }
        Returns: {
          claimed_at: string | null
          claimed_by: string | null
          claimed_device_id: string | null
          code: string
          created_at: string
          handed_over_at: string | null
          id: string
          location_id: string
          order_id: string
          packed_at: string | null
          packing_started_at: string | null
          picked_at: string | null
          picking_started_at: string | null
          priority: number
          status: string
          tote_id: string | null
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "fulfillments"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      fulfillment_complete_pick: {
        Args: {
          p_device_id: string
          p_fulfillment_id: string
          p_location_id: string
        }
        Returns: {
          claimed_at: string | null
          claimed_by: string | null
          claimed_device_id: string | null
          code: string
          created_at: string
          handed_over_at: string | null
          id: string
          location_id: string
          order_id: string
          packed_at: string | null
          packing_started_at: string | null
          picked_at: string | null
          picking_started_at: string | null
          priority: number
          status: string
          tote_id: string | null
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "fulfillments"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      fulfillment_pick_scan:
        | {
            Args: {
              p_client_op_id?: string
              p_code: string
              p_device_id: string
              p_fulfillment_id: string
              p_location_id: string
              p_operator_id?: string
            }
            Returns: Json
          }
        | {
            Args: {
              p_client_op_id: string
              p_code: string
              p_device_id: string
              p_fulfillment_id: string
              p_fulfillment_item_id: string
              p_location_id: string
              p_operator_id: string
            }
            Returns: Json
          }
      gen_commerce_after_sale_no: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      gen_commerce_order_no: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      gen_ean13: { Args: Record<PropertyKey, never>; Returns: string }
      gen_stock_transfer_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      go_authorization_ack: {
        Args: {
          p_erp_user_id: string
          p_link_status: string
          p_version: number
        }
        Returns: Json
      }
      go_authorization_facts: {
        Args: {
          p_erp_user_id: string
          p_go_user_id: string
          p_permission_rev: number
        }
        Returns: Json
      }
      go_authorization_snapshot: {
        Args: {
          p_erp_user_id: string
          p_go_user_id: string
          p_permission_rev: number
        }
        Returns: Json
      }
      go_scope_enqueue_sync: {
        Args: {
          p_change_kind: string
          p_go_project_ref: string
          p_payload?: Json
          p_subject_key: string
          p_subject_type: string
          p_target_user_id?: string
        }
        Returns: string
      }
      handheld_apply_listing_image_result: {
        Args: { p_sku_id: string; p_source_key: string; p_target_key: string }
        Returns: boolean
      }
      handheld_item_actor: {
        Args: { p_location_id: string; p_user_id: string }
        Returns: Json
      }
      handheld_item_delete: {
        Args: {
          p_client_op_id: string
          p_device_id: string
          p_fingerprint: string
          p_location_id: string
          p_sku_id: string
          p_user_id: string
        }
        Returns: Json
      }
      handheld_item_fail: {
        Args: { p_code: string; p_detail: string }
        Returns: undefined
      }
      handheld_item_replay: {
        Args: {
          p_client_op_id: string
          p_device_id: string
          p_fingerprint: string
          p_location_id: string
          p_op_type: string
          p_sku_id: string
          p_user_id: string
        }
        Returns: Json
      }
      handheld_item_sync_outbox_claim: {
        Args: { p_lease_seconds: number; p_limit: number }
        Returns: {
          attempts: number
          claim_token: string | null
          created_at: string
          id: string
          last_error: string | null
          lease_until: string | null
          next_attempt_at: string
          result: Json | null
          shop_id: string
          sku_id: string
          source_op_id: string | null
          status: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "handheld_youzan_item_sync_outbox"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      handheld_item_sync_outbox_finish: {
        Args: {
          p_cancel?: boolean
          p_claim_token: string
          p_error: string
          p_id: string
          p_ok: boolean
          p_result: Json
        }
        Returns: string
      }
      handheld_item_update: {
        Args: {
          p_client_op_id: string
          p_device_id: string
          p_expected_updated_at: string
          p_fingerprint: string
          p_location_id: string
          p_patch: Json
          p_sku_id: string
          p_user_id: string
        }
        Returns: Json
      }
      handheld_listing_image_claim: {
        Args: { p_limit?: number }
        Returns: {
          ai_actor_user_id: string | null
          ai_policy_version: string | null
          attempts: number
          claim_token: string | null
          completed_at: string | null
          created_at: string
          id: string
          last_error: string | null
          lease_until: string | null
          locked_at: string | null
          locked_by: string | null
          next_run_at: string
          readiness_revision: number | null
          sku_id: string
          source_bucket: string
          source_index: number
          source_path: string
          status: string
          target_bucket: string
          target_path: string | null
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "inv_listing_image_jobs"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      handheld_listing_image_finish: {
        Args: {
          p_claim_token: string
          p_error?: string
          p_id: string
          p_target_path: string
        }
        Returns: string
      }
      handheld_listing_image_refresh_status: {
        Args: { p_sku_id: string }
        Returns: undefined
      }
      handheld_listing_image_sla_overdue: {
        Args: { p_minutes?: number }
        Returns: {
          age_seconds: number
          attempts: number
          job_id: string
          last_error: string
          sku_id: string
          status: string
        }[]
      }
      handheld_mask_error: { Args: { p: string }; Returns: string }
      handheld_notification_category: {
        Args: { p_kind: string }
        Returns: string
      }
      handheld_notification_kinds: {
        Args: Record<PropertyKey, never>
        Returns: string[]
      }
      handheld_notifications_changes: {
        Args: {
          p_after_seq: number
          p_after_xid: string
          p_device_id: string
          p_limit?: number
          p_location_ids: string[]
          p_user_id: string
        }
        Returns: {
          action_status: string
          change_seq: number
          change_xid: string
          device_id: string
          id: string
          kind: string
          location_id: string
          payload: Json
          ref_id: string
          ref_type: string
          safe_xmin: string
          title: string
          ts: string
          user_id: string
        }[]
      }
      handheld_notifications_watermark: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      handheld_notify_order_paid: {
        Args: { p_order_id: string }
        Returns: number
      }
      handheld_notify_reconcile: {
        Args: { p_days?: number; p_limit?: number }
        Returns: number
      }
      handheld_pending_counts: {
        Args: {
          p_include_unlocated?: boolean
          p_location_ids: string[]
          p_user_id: string
        }
        Returns: Json
      }
      handheld_pending_counts_scoped: {
        Args: {
          p_include_unlocated?: boolean
          p_location_ids: string[]
          p_support_include_unlocated?: boolean
          p_support_location_ids?: string[]
          p_user_id: string
        }
        Returns: Json
      }
      handheld_product_content:
        | {
            Args: {
              p_device_id: string
              p_location_id: string
              p_request: Json
              p_sku_id: string
              p_user_id: string
            }
            Returns: Json
          }
        | {
            Args: {
              p_ai_policy_version: string
              p_device_id: string
              p_location_id: string
              p_request: Json
              p_sku_id: string
              p_user_id: string
            }
            Returns: Json
          }
      handheld_release_outbox_claim: {
        Args: { p_lease_seconds: number; p_limit: number }
        Returns: {
          attempts: number
          claim_token: string | null
          created_at: string
          id: string
          last_error: string | null
          lease_until: string | null
          location_id: string
          next_attempt_at: string
          result: Json | null
          shop_id: string
          sku_id: string
          source_op_id: string | null
          status: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "handheld_youzan_release_outbox"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      handheld_release_outbox_finish: {
        Args: {
          p_cancel?: boolean
          p_claim_token: string
          p_error: string
          p_id: string
          p_ok: boolean
          p_result: Json
        }
        Returns: string
      }
      handheld_search_fulfillment_ids: {
        Args: {
          p_limit?: number
          p_location_ids?: string[]
          p_offset?: number
          p_q?: string
          p_status?: string
        }
        Returns: {
          fulfillment_id: string
          has_pending_customer: boolean
          order_cancelled: boolean
          total_count: number
        }[]
      }
      handheld_search_order_ids: {
        Args: {
          p_limit?: number
          p_location_id?: string
          p_offset?: number
          p_q?: string
          p_status?: string
        }
        Returns: {
          derived_status: string
          fulfillment_count: number
          handed_over_count: number
          order_id: string
          total_count: number
        }[]
      }
      handheld_smart_create_cancel: {
        Args: {
          p_client_op_id: string
          p_device_id: string
          p_fingerprint: string
          p_location_id: string
          p_user_id: string
        }
        Returns: Json
      }
      handheld_smart_create_commit: {
        Args: {
          p_client_op_id: string
          p_device_id: string
          p_epcs: string[]
          p_fingerprint: string
          p_location_id: string
          p_note: string
          p_release_shop_id: string
          p_reuse: boolean
          p_sku: Json
          p_user_id: string
        }
        Returns: Json
      }
      handheld_smart_create_commit_v2: {
        Args: {
          p_ai_policy: string
          p_client_op_id: string
          p_device_id: string
          p_epcs: string[]
          p_fingerprint: string
          p_image_plan: string
          p_location_id: string
          p_note: string
          p_release_shop_id: string
          p_reuse: boolean
          p_sku: Json
          p_user_id: string
        }
        Returns: Json
      }
      handheld_smart_create_commit_v3: {
        Args: {
          p_ai_policy: string
          p_client_op_id: string
          p_device_id: string
          p_epcs: string[]
          p_fingerprint: string
          p_image_plan: string
          p_location_id: string
          p_marks?: Json
          p_note: string
          p_release_shop_id: string
          p_reuse: boolean
          p_sku: Json
          p_user_id: string
        }
        Returns: Json
      }
      handheld_smart_create_commit_v4: {
        Args: {
          p_ai_budget_id: string
          p_ai_policy: string
          p_client_op_id: string
          p_device_id: string
          p_epcs: string[]
          p_fingerprint: string
          p_image_plan: string
          p_location_id: string
          p_marks?: Json
          p_note: string
          p_release_shop_id: string
          p_reuse: boolean
          p_sku: Json
          p_user_id: string
        }
        Returns: Json
      }
      handheld_smart_create_commit_v5: {
        Args: {
          p_ai_budget_id: string
          p_ai_policy: string
          p_client_op_id: string
          p_device_id: string
          p_epcs: string[]
          p_fingerprint: string
          p_image_plan: string
          p_location_id: string
          p_marks?: Json
          p_note: string
          p_release_shop_id: string
          p_reuse: boolean
          p_sku: Json
          p_user_id: string
        }
        Returns: Json
      }
      handheld_smart_create_complete: {
        Args: { p_op_id: string; p_response: Json }
        Returns: undefined
      }
      handheld_sync_failure_project: {
        Args: { p_queue: string; p_row_id: string }
        Returns: undefined
      }
      handheld_sync_failure_reconcile: {
        Args: { p_days?: number; p_limit?: number }
        Returns: number
      }
      handheld_unread_counts: {
        Args: {
          p_device_id: string
          p_include_unlocated?: boolean
          p_location_ids: string[]
          p_user_id: string
        }
        Returns: Json
      }
      handheld_work_items: {
        Args: {
          p_cursor_id?: string
          p_cursor_ts?: string
          p_ignored_only?: boolean
          p_include_ignored?: boolean
          p_include_unlocated?: boolean
          p_limit?: number
          p_location_ids: string[]
          p_user_id: string
        }
        Returns: Json
      }
      handheld_work_items_scoped: {
        Args: {
          p_cursor_id?: string
          p_cursor_ts?: string
          p_ignored_only?: boolean
          p_include_ignored?: boolean
          p_include_unlocated?: boolean
          p_limit?: number
          p_location_ids: string[]
          p_support_include_unlocated?: boolean
          p_support_location_ids?: string[]
          p_user_id: string
        }
        Returns: Json
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      image_job_permanent_error: { Args: { p_error: string }; Returns: boolean }
      image_retry_delay: {
        Args: { p_attempts: number; p_error?: string }
        Returns: string
      }
      increment_editorial_content_share: {
        Args: { p_content_id: string }
        Returns: number
      }
      inv_apply_inbound_stock: {
        Args: { p_delta: number; p_sku_id: string }
        Returns: undefined
      }
      inv_apply_movement:
        | {
            Args: {
              p_delta: number
              p_epc: string
              p_location_id: string
              p_note: string
              p_ref_type: string
              p_sku_id: string
            }
            Returns: number
          }
        | {
            Args: {
              p_delta: number
              p_epc?: string
              p_location_id: string
              p_note?: string
              p_ref_id: string
              p_ref_type: string
              p_sku_id: string
            }
            Returns: number
          }
      inv_apply_stock_delta: {
        Args: { p_delta: number; p_sku_id: string }
        Returns: undefined
      }
      inv_defect_presets_save: {
        Args: { p_location_id: string; p_texts: Json; p_user_id: string }
        Returns: undefined
      }
      inv_defects_validate: {
        Args: { p_images: string[]; p_require_ready?: boolean; p_value: Json }
        Returns: Json
      }
      inv_notice_tags_normalize: { Args: { p: string[] }; Returns: string[] }
      inv_notice_tags_valid: { Args: { p: string[] }; Returns: boolean }
      inv_revoke_duplicate_sku: {
        Args: {
          p_duplicate_sku_id: string
          p_kept_sku_id: string
          p_location_id: string
          p_reason: string
        }
        Returns: Json
      }
      inv_sku_delete_blocker: { Args: { p_sku_id: string }; Returns: string }
      inv_sku_is_hq_actor: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      inventory_defects_update: {
        Args: {
          p_expected_updated_at: string
          p_location_id: string
          p_patch: Json
          p_sku_id: string
          p_user_id: string
        }
        Returns: Json
      }
      inventory_delete_unused_sku: { Args: { p_sku_id: string }; Returns: Json }
      listing_detail_image_has_success_receipt: {
        Args: { p_block: string; p_path: string; p_sku: string }
        Returns: boolean
      }
      listing_image_has_success_receipt: {
        Args: { p_path: string; p_sku: string }
        Returns: boolean
      }
      listing_readiness_append_reuse_photos: {
        Args: {
          p_actor: string
          p_image_url: string
          p_paths: string[]
          p_plan: string
          p_policy: string
          p_sku: string
        }
        Returns: number
      }
      listing_readiness_apply_image_plan: {
        Args: {
          p_actor: string
          p_plan: string
          p_policy: string
          p_sku: string
        }
        Returns: Json
      }
      listing_readiness_apply_pending_display: {
        Args: { p_listing: string }
        Returns: undefined
      }
      listing_readiness_bump: {
        Args: { p_images: boolean; p_paths: string[]; p_sku: string }
        Returns: undefined
      }
      listing_readiness_detail_images_state: {
        Args: { p_sku: string }
        Returns: string
      }
      listing_readiness_has_raw: {
        Args: { p_paths: string[] }
        Returns: boolean
      }
      listing_readiness_is_ready: { Args: { p_sku: string }; Returns: boolean }
      listing_readiness_mark_images_settled: {
        Args: { p_sku: string }
        Returns: undefined
      }
      listing_readiness_pending_consent: {
        Args: { p_limit?: number }
        Returns: {
          actor: string
          policy: string
          sku_id: string
        }[]
      }
      listing_readiness_publish_content: {
        Args: {
          p_blocks: Json
          p_mode: string
          p_revision: number
          p_sku: string
          p_sources: Json
        }
        Returns: Json
      }
      listing_readiness_refresh: { Args: { p_sku: string }; Returns: Json }
      listing_readiness_release: { Args: { p_sku: string }; Returns: number }
      listing_readiness_resolve_consent: {
        Args: {
          p_actor: string
          p_decision: string
          p_policy: string
          p_sku: string
        }
        Returns: Json
      }
      listing_readiness_retry: { Args: { p_sku: string }; Returns: Json }
      measurement_asset_register: {
        Args: {
          p_actor_id: string
          p_bbox: Json
          p_client_op_id: string
          p_content_hash: string
          p_front_height_px: number
          p_front_width_px: number
          p_height_cm: number
          p_location_id: string
          p_preview_path: string
          p_px_per_cm: number
          p_revision: number
          p_sku_id: string
          p_width_cm: number
        }
        Returns: Json
      }
      measurement_asset_replay: {
        Args: {
          p_actor_id: string
          p_client_op_id: string
          p_content_hash: string
          p_location_id: string
          p_revision: number
          p_sku_id: string
        }
        Returns: Json
      }
      measurement_attach_support: {
        Args: {
          p_backfill_at?: string
          p_customer_id: string
          p_task_id: string
        }
        Returns: string
      }
      measurement_claim: {
        Args: { p_actor_id: string; p_task_id: string }
        Returns: Json
      }
      measurement_location_has_stock: {
        Args: { p_location_id: string; p_sku_id: string }
        Returns: boolean
      }
      measurement_pick_location: {
        Args: { p_keep: string; p_listing_location: string; p_sku_id: string }
        Returns: string
      }
      measurement_request: {
        Args: { p_customer_id: string; p_listing_id: string }
        Returns: Json
      }
      measurement_routing_lock: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      measurement_save: {
        Args: {
          p_actor_id: string
          p_client_op_id: string
          p_depth: number
          p_diameter: number
          p_expected_revision: number
          p_height: number
          p_location_id: string
          p_sku_id: string
          p_task_id: string
          p_width: number
        }
        Returns: Json
      }
      measurement_save_replay:
        | {
            Args: {
              p_actor_id: string
              p_client_op_id: string
              p_depth: number
              p_diameter: number
              p_expected_revision: number
              p_height: number
              p_sku_id: string
              p_width: number
            }
            Returns: Json
          }
        | {
            Args: {
              p_actor_id: string
              p_client_op_id: string
              p_depth: number
              p_diameter: number
              p_expected_revision: number
              p_height: number
              p_location_id: string
              p_sku_id: string
              p_task_id: string
              p_width: number
            }
            Returns: Json
          }
      measurement_sku_advisory_lock: {
        Args: { p_sku_id: string }
        Returns: undefined
      }
      measurement_task_dismiss: {
        Args: {
          p_location_id: string
          p_request_version: string
          p_task_id: string
          p_user_id: string
        }
        Returns: Json
      }
      measurement_task_rebalance: {
        Args: { p_sku_id: string }
        Returns: string
      }
      measurement_task_request_version: {
        Args: { p_task_id: string }
        Returns: string
      }
      measurement_task_undismiss: {
        Args: {
          p_location_id: string
          p_request_version: string
          p_task_id: string
          p_user_id: string
        }
        Returns: Json
      }
      member_onboarding_claim: { Args: { p_shop_id: string }; Returns: Json }
      member_onboarding_enqueue: {
        Args: { p_force?: boolean; p_shop_id: string }
        Returns: undefined
      }
      member_onboarding_finish: {
        Args: {
          p_checks: Json
          p_reason: string
          p_revision: number
          p_shop_id: string
          p_status: string
          p_token: string
        }
        Returns: boolean
      }
      pos_complete_return: {
        Args: {
          p_authorization_id?: string
          p_client_op_id: string
          p_items: Json
          p_operator_id: string
          p_order_id: string
          p_reason: string
          p_shift_id: string
        }
        Returns: Json
      }
      pos_complete_return_v2: {
        Args: {
          p_authorization_id?: string
          p_client_op_id: string
          p_items: Json
          p_operator_id: string
          p_order_id: string
          p_reason: string
          p_shift_id: string
        }
        Returns: Json
      }
      pos_complete_return_without_points: {
        Args: {
          p_authorization_id?: string
          p_client_op_id: string
          p_items: Json
          p_operator_id: string
          p_order_id: string
          p_reason: string
          p_shift_id: string
        }
        Returns: Json
      }
      pos_complete_sale: {
        Args: {
          p_client_op_id: string
          p_customer_id?: string
          p_items: Json
          p_note?: string
          p_operator_id: string
          p_shift_id: string
          p_tenders: Json
        }
        Returns: Json
      }
      pos_complete_sale_v2: {
        Args: {
          p_authorization_id?: string
          p_benefit_snapshot?: Json
          p_client_op_id: string
          p_customer_id?: string
          p_discount_snapshot?: Json
          p_items: Json
          p_note?: string
          p_operator_id: string
          p_shift_id: string
          p_tenders: Json
        }
        Returns: Json
      }
      pos_complete_sale_v3: {
        Args: {
          p_authorization_id?: string
          p_benefit_snapshot?: Json
          p_client_op_id: string
          p_customer_id?: string
          p_discount_snapshot?: Json
          p_items: Json
          p_note?: string
          p_operator_id: string
          p_points_to_redeem?: number
          p_shift_id: string
          p_tenders: Json
        }
        Returns: Json
      }
      pos_complete_sale_v4: {
        Args: { p_intent_id: string; p_operator_id: string; p_tenders: Json }
        Returns: Json
      }
      pos_complete_sale_without_points: {
        Args: {
          p_authorization_id?: string
          p_benefit_snapshot?: Json
          p_client_op_id: string
          p_customer_id?: string
          p_discount_snapshot?: Json
          p_items: Json
          p_note?: string
          p_operator_id: string
          p_shift_id: string
          p_tenders: Json
        }
        Returns: Json
      }
      pos_payment_attempt_reserve: { Args: { p: Json }; Returns: Json }
      pos_payment_op_recover: {
        Args: {
          p_cancel_if_absent: boolean
          p_client_op_id: string
          p_location_id: string
          p_operator_id: string
          p_shift_id: string
        }
        Returns: Json
      }
      pos_points_check_combined_authorization: {
        Args: {
          p_authorization_id: string
          p_eligible_fen: number
          p_location_id: string
          p_operator_id: string
          p_saving_fen: number
        }
        Returns: undefined
      }
      pos_points_intent_attach_attempt: {
        Args: { p_attempt_id: string; p_intent_id: string }
        Returns: Json
      }
      pos_points_intent_cancel: {
        Args: {
          p_intent_id: string
          p_operator_id: string
          p_provider_final?: boolean
        }
        Returns: Json
      }
      pos_points_intent_freeze: {
        Args: {
          p_authorization_id?: string
          p_client_op_id: string
          p_customer_id: string
          p_discount: Json
          p_items: Json
          p_note?: string
          p_operator_id: string
          p_points: number
          p_rule: Json
          p_shift_id: string
          p_tender_mode: string
          p_yz_open_id: string
        }
        Returns: Json
      }
      pos_points_intent_json: {
        Args: {
          i: Omit<
            Database["public"]["Tables"]["pos_points_intents"]["Row"],
            Database["public"]["Tables"]["pos_points_intents"]["ComputedFields"]
          >
          p_replayed: boolean
        }
        Returns: Json
      }
      pos_points_intent_sync: { Args: { p_intent_id: string }; Returns: Json }
      pos_points_quote: {
        Args: { p_discount: Json; p_items: Json; p_lock: boolean }
        Returns: Json
      }
      pos_points_refund_submit: {
        Args: { p_request_id: string }
        Returns: Json
      }
      pos_points_rules: { Args: { p_customer_id: string }; Returns: Json }
      pos_record_cash_adjustment: {
        Args: {
          p_amount: number
          p_operator_id: string
          p_reason: string
          p_shift_id: string
          p_type: string
        }
        Returns: Json
      }
      pos_recover_sale_cancel: {
        Args: {
          p_client_op_id: string
          p_operator_id: string
          p_shift_id: string
        }
        Returns: Json
      }
      pos_recover_sale_cancel_v2: {
        Args: {
          p_client_op_id: string
          p_operator_id: string
          p_shift_id: string
        }
        Returns: Json
      }
      print_jobs_lease: {
        Args: {
          p_device_id: string
          p_lease_seconds?: number
          p_limit?: number
          p_location_id: string
        }
        Returns: {
          acked_at: string | null
          attempts: number
          created_at: string
          fulfillment_id: string
          id: string
          last_error: string | null
          lease_device_id: string | null
          lease_expires_at: string | null
          leased_at: string | null
          location_id: string | null
          order_id: string | null
          payload: NonNullable<Json>
          status: string
          ticket_type: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "print_jobs"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      product_content_backfill_apply: {
        Args: {
          p_blocks: Json
          p_builder_version: string
          p_expected_version: number
          p_sku: string
          p_sources: Json
        }
        Returns: Json
      }
      product_content_backfill_block_reason: {
        Args: { p_sku: string }
        Returns: string
      }
      product_content_backfill_restore: {
        Args: { p_sku: string }
        Returns: Json
      }
      product_content_image_claim: {
        Args: { p_limit: number }
        Returns: {
          ai_actor_user_id: string | null
          ai_policy_version: string | null
          attempts: number
          block_id: string
          claim_token: string | null
          created_at: string
          id: string
          last_error: string | null
          lease_until: string | null
          next_run_at: string
          sku_id: string
          source_path: string
          status: string
          target_path: string | null
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "inv_product_content_image_jobs"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      product_content_image_finish: {
        Args: {
          p_claim_token: string
          p_error: string
          p_id: string
          p_target_path: string
        }
        Returns: string
      }
      product_content_validate_blocks: {
        Args: { p_blocks: Json }
        Returns: undefined
      }
      published_product_content: { Args: { p_sku_id: string }; Returns: Json }
      restore_after_return_inspection: {
        Args: {
          p_inspection_id: string
          p_location_id: string
          p_notes?: string
        }
        Returns: Json
      }
      sales_channel_allowed: {
        Args: { p_channel: string; p_location: string; p_sku: string }
        Returns: boolean
      }
      sales_channel_apply: {
        Args: {
          p_actor: string
          p_changes: Json
          p_kind: string
          p_location: string
          p_op_id: string
          p_request_hash: string
        }
        Returns: Json
      }
      sales_channel_apply_preview: {
        Args: {
          p_actor: string
          p_location: string
          p_op_id: string
          p_token: string
        }
        Returns: Json
      }
      sales_channel_youzan_item_shared: {
        Args: { p_item: string; p_shop: string; p_sku: string }
        Returns: boolean
      }
      sales_dashboard_report: {
        Args: {
          p_end: string
          p_include_unassigned: boolean
          p_location_ids: string[]
          p_shop_ids: string[]
          p_start: string
          p_trend_start: string
        }
        Returns: Json
      }
      sales_sku_available_qty: {
        Args: { p_location_id: string; p_sku_id: string }
        Returns: number
      }
      search_inv_skus: {
        Args: {
          p_brand_ids?: string[]
          p_facet_codes?: string[]
          p_limit?: number
          p_offset?: number
          p_primary_category?: string
          p_query?: string
        }
        Returns: {
          search_rank: number
          sku_id: string
        }[]
      }
      set_user_scope_atomic: {
        Args: {
          p_actor_id: string
          p_actor_role: string
          p_location_ids: string[]
          p_reason?: string
          p_roles: string[]
          p_target_user_id: string
        }
        Returns: Json
      }
      set_user_scope_atomic_v2: {
        Args: {
          p_actor_id: string
          p_actor_role: string
          p_go_project_ref?: string
          p_location_ids?: string[]
          p_reason?: string
          p_roles?: string[]
          p_target_user_id: string
        }
        Returns: Json
      }
      shortage_attach_quote_v1: {
        Args: {
          p_customer_id: string
          p_location_id: string
          p_order_item_id: string
          p_quote: Json
          p_shortage_id: string
        }
        Returns: Json
      }
      shortage_confirm_refund_v1: {
        Args: {
          p_customer_id: string
          p_idempotency_key: string
          p_quote_version: string
          p_shortage_id: string
        }
        Returns: Json
      }
      shortage_report_v1: {
        Args: {
          p_client_op_id: string
          p_device_id: string
          p_fulfillment_id: string
          p_fulfillment_item_id: string
          p_quantity: number
          p_quote: Json
          p_reason: string
          p_reported_by: string
        }
        Returns: Json
      }
      storefront_hot_search_terms: {
        Args: { p_limit?: number; p_window_days?: number }
        Returns: {
          label: string
          searchers: number
          term_key: string
        }[]
      }
      storefront_image_ready: { Args: { p_sku: string }; Returns: boolean }
      storefront_legacy_image_ready: {
        Args: { p_sku: string }
        Returns: boolean
      }
      storefront_product_engagement_counts: {
        Args: { p_listing_ids: string[] }
        Returns: {
          favorite_count: number
          listing_id: string
          view_count: number
        }[]
      }
      storefront_ready_skus: {
        Args: { p_ids: string[] }
        Returns: {
          sku_id: string
        }[]
      }
      storefront_record_engagement: {
        Args: {
          p_action: string
          p_customer_id: string
          p_label: string
          p_listing_id: string
          p_term_key: string
          p_visitor_key: string
        }
        Returns: Json
      }
      support_actor_can_access: {
        Args: { p_actor: string; p_location_id: string; p_require_hq?: boolean }
        Returns: boolean
      }
      support_actor_is_hq: { Args: { p_actor: string }; Returns: boolean }
      support_conversation_pending: {
        Args: { p_conversation_ids: string[] }
        Returns: {
          conversation_id: string
          needs_reply: boolean
          pending_action: boolean
          pending_measurement_count: number
        }[]
      }
      support_conversation_stats: {
        Args: {
          p_conversation_ids: string[]
          p_read_at?: string
          p_user_id: string
        }
        Returns: {
          conversation_id: string
          last_customer_message_at: string
          unread_count: number
        }[]
      }
      support_customer_conversation_list: {
        Args: { p_customer_id: string }
        Returns: Json
      }
      support_customer_mark_read: {
        Args: {
          p_conversation_id: string
          p_customer_id: string
          p_last_read_at: string
        }
        Returns: undefined
      }
      support_customer_post_message: {
        Args: {
          p_body: string
          p_client_op_id: string
          p_conversation_id: string
          p_customer_id: string
          p_customer_name: string
        }
        Returns: Json
      }
      support_escalate_overdue: {
        Args: { p_reply_seconds?: number; p_unclaimed_seconds?: number }
        Returns: Json
      }
      support_mark_read: {
        Args: {
          p_conversation_id: string
          p_display_name: string
          p_participant_role: string
          p_read_at: string
          p_user_id: string
        }
        Returns: string
      }
      support_needs_reply: {
        Args: { p_conversation_id: string }
        Returns: boolean
      }
      support_pending_state: {
        Args: { p_conversation_id: string }
        Returns: Json
      }
      support_staff_post_message: {
        Args: {
          p_actor: string
          p_actor_name: string
          p_body: string
          p_client_op_id: string
          p_conversation_id: string
          p_expected_version: number
          p_internal: boolean
          p_participant_role: string
        }
        Returns: Json
      }
      support_update_assignment: {
        Args: {
          p_action: string
          p_actor: string
          p_conversation_id: string
          p_expected_version: number
        }
        Returns: Json
      }
      sync_handheld_custom_listing: {
        Args: {
          p_delta: number
          p_location_id: string
          p_ref_type: string
          p_sku_id: string
        }
        Returns: undefined
      }
      youzan_advance_order_sync_cursor: {
        Args: {
          p_attempts: number
          p_cursor_id: string
          p_error: string
          p_method_label: string
          p_next_page: number
          p_status: string
          p_upserted: number
          p_worker_id: string
        }
        Returns: boolean
      }
      youzan_asset_inbox_claim: {
        Args: { p_limit: number }
        Returns: {
          attempts: number
          biz_id: string | null
          claim_token: string | null
          conflict_count: number
          envelope: Json | null
          event_id: string
          id: string
          kdt_id: number
          last_conflict_at: string | null
          last_conflict_hash: string | null
          lease_until: string | null
          msg_type: string
          msg_version: number | null
          next_attempt_at: string
          payload: NonNullable<Json>
          payload_hash: string
          reason: string | null
          received_at: string
          redelivery_count: number
          status: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "youzan_member_asset_inbox"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      youzan_asset_inbox_finish: {
        Args: {
          p_claim_token: string
          p_id: string
          p_next_attempt_at: string
          p_reason: string
          p_status: string
        }
        Returns: boolean
      }
      youzan_asset_inbox_ingest: {
        Args: {
          p_biz_id?: string
          p_envelope?: Json
          p_event_id: string
          p_initial_reason?: string
          p_initial_status?: string
          p_kdt_id: number
          p_msg_type: string
          p_msg_version?: string
          p_payload: Json
          p_payload_hash: string
        }
        Returns: Json
      }
      youzan_asset_inbox_requeue: { Args: { p_id: string }; Returns: undefined }
      youzan_asset_observation_record: {
        Args: {
          p_asset_key: string
          p_asset_kind: string
          p_claim_token: string
          p_customer_id: string
          p_expected_row_version: number
          p_inbox_id: string
          p_kdt_id: number
          p_observed: Json
          p_observed_at: string
          p_query_source: string
          p_yz_open_id: string
        }
        Returns: Json
      }
      youzan_asset_observation_version: {
        Args: {
          p_asset_key: string
          p_asset_kind: string
          p_kdt_id: number
          p_yz_open_id: string
        }
        Returns: number
      }
      youzan_claim_order_sync_cursor: {
        Args: { p_lease_seconds?: number; p_worker_id: string }
        Returns: {
          attempts: number
          created_at: string
          id: string
          last_completed_at: string | null
          last_completed_scan_end: string | null
          last_error: string | null
          last_progress_at: string | null
          lease_expires_at: string | null
          lease_owner: string | null
          method_label: string | null
          next_page: number
          next_run_at: string
          scan_end: string | null
          shop_id: string
          status: string
          total_upserted: number
          updated_at: string
          window_end: string
          window_start: string
        }[]
        SetofOptions: {
          from: "*"
          to: "youzan_order_sync_cursors"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      youzan_commit_order_sync_batch: {
        Args: { p_cursor_id: string; p_rows: Json; p_worker_id: string }
        Returns: Json
      }
      youzan_enqueue_order_sync_windows: {
        Args: { p_windows: Json }
        Returns: number
      }
      youzan_image_refresh_claim: {
        Args: { p_limit?: number }
        Returns: {
          attempts: number
          claim_token: string | null
          completed_claim_token: string | null
          id: string
          last_error: string | null
          lease_until: string | null
          next_run_at: string
          result: Json | null
          revision: number
          shop_id: string
          sku_id: string
          stale_claim_token: string | null
          status: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "youzan_image_refresh_outbox"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      youzan_image_refresh_enqueue: {
        Args: { p_shop_id?: string; p_sku_id: string }
        Returns: undefined
      }
      youzan_image_refresh_finish: {
        Args: {
          p_claim_token: string
          p_error?: string
          p_id: string
          p_result?: Json
          p_revision: number
        }
        Returns: string
      }
      youzan_image_refresh_snapshot: {
        Args: { p_claim_token: string; p_id: string; p_revision: number }
        Returns: Json
      }
      youzan_order_raw_updated_at: { Args: { p_raw: Json }; Returns: string }
      youzan_points_operation_begin: {
        Args: {
          p_customer_id: string
          p_kdt_id: number
          p_kind: string
          p_operation_key: string
          p_parent_id?: string
          p_points: number
          p_source_kdt_id: number
          p_yz_open_id: string
        }
        Returns: Json
      }
      youzan_points_operation_claim: { Args: { p_id: string }; Returns: Json }
      youzan_points_operation_finish: {
        Args: {
          p_claim_token: string
          p_id: string
          p_reason?: string
          p_status: string
        }
        Returns: boolean
      }
      youzan_points_operation_json: {
        Args: {
          o: Omit<
            Database["public"]["Tables"]["youzan_points_operations"]["Row"],
            Database["public"]["Tables"]["youzan_points_operations"]["ComputedFields"]
          >
          p_idempotent: boolean
        }
        Returns: Json
      }
      youzan_points_operation_mark_sent: {
        Args: { p_claim_token: string; p_id: string }
        Returns: boolean
      }
      youzan_points_operation_reconcile: {
        Args: { p_evidence: Json; p_id: string; p_outcome: string }
        Returns: Json
      }
      youzan_points_operation_resolve_absent: {
        Args: { p_id: string }
        Returns: Json
      }
      youzan_points_projection_lock: {
        Args: { p_customer_id: string }
        Returns: {
          balance: number | null
          balance_failed_at: string | null
          balance_failure: string | null
          balance_synced_at: string | null
          created_at: string
          customer_id: string
          kdt_id: number | null
          log_failed_at: string | null
          log_failure: string | null
          log_synced_at: string | null
          log_window_start: string | null
          points_account_version: number | null
          row_version: number
          updated_at: string
          yz_open_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "youzan_points_projection"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      youzan_points_projection_record_balance: {
        Args: {
          p_customer_id: string
          p_kdt_id: number
          p_point: number
          p_started_at: string
          p_version: string
          p_yz_open_id: string
        }
        Returns: Json
      }
      youzan_points_projection_record_failure: {
        Args: {
          p_attempted_at: string
          p_customer_id: string
          p_kind: string
          p_reason: string
        }
        Returns: Json
      }
      youzan_points_projection_record_logs: {
        Args: {
          p_customer_id: string
          p_entries: Json
          p_kdt_id: number
          p_started_at: string
          p_window_start: string
          p_yz_open_id: string
        }
        Returns: Json
      }
    }
    Enums: {
      app_role:
        | "super_admin"
        | "hq_operator"
        | "store_manager"
        | "store_staff"
        | "warehouse_staff"
      editorial_content_status:
        | "draft"
        | "pending_review"
        | "scheduled"
        | "published"
        | "archived"
      editorial_content_type: "article" | "horizontal_video" | "vertical_video"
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
      app_role: [
        "super_admin",
        "hq_operator",
        "store_manager",
        "store_staff",
        "warehouse_staff",
      ],
      editorial_content_status: [
        "draft",
        "pending_review",
        "scheduled",
        "published",
        "archived",
      ],
      editorial_content_type: ["article", "horizontal_video", "vertical_video"],
    },
  },
} as const

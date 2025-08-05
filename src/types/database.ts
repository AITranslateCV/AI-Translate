// Database types for Supabase
export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          subscription_tier: 'free' | 'starter' | 'pro' | 'enterprise'
          subscription_expires_at: string | null
          credits_remaining: number
          daily_usage_count: number
          last_usage_reset: string
          created_at: string
        }
        Insert: {
          id?: string
          email: string
          subscription_tier?: 'free' | 'starter' | 'pro' | 'enterprise'
          subscription_expires_at?: string | null
          credits_remaining?: number
          daily_usage_count?: number
          last_usage_reset?: string
          created_at?: string
        }
        Update: {
          id?: string
          email?: string
          subscription_tier?: 'free' | 'starter' | 'pro' | 'enterprise'
          subscription_expires_at?: string | null
          credits_remaining?: number
          daily_usage_count?: number
          last_usage_reset?: string
          created_at?: string
        }
      }
      translations: {
        Row: {
          id: string
          user_id: string | null
          source_language: string
          target_language: string
          source_text: string
          translated_text: string
          model_used: string
          confidence_score: number
          cost_credits: number
          created_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          source_language: string
          target_language: string
          source_text: string
          translated_text: string
          model_used: string
          confidence_score: number
          cost_credits: number
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          source_language?: string
          target_language?: string
          source_text?: string
          translated_text?: string
          model_used?: string
          confidence_score?: number
          cost_credits?: number
          created_at?: string
        }
      }
      usage_logs: {
        Row: {
          id: string
          user_id: string | null
          model_used: string
          characters_translated: number
          cost_credits: number
          created_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          model_used: string
          characters_translated: number
          cost_credits: number
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          model_used?: string
          characters_translated?: number
          cost_credits?: number
          created_at?: string
        }
      }
      subscriptions: {
        Row: {
          id: string
          user_id: string
          plan_id: string
          status: 'active' | 'canceled' | 'past_due' | 'trialing'
          current_period_start: string
          current_period_end: string
          cancel_at_period_end: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          plan_id: string
          status?: 'active' | 'canceled' | 'past_due' | 'trialing'
          current_period_start: string
          current_period_end: string
          cancel_at_period_end?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          plan_id?: string
          status?: 'active' | 'canceled' | 'past_due' | 'trialing'
          current_period_start?: string
          current_period_end?: string
          cancel_at_period_end?: boolean
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      check_user_limits: {
        Args: {
          user_uuid: string
          credits_needed: number
        }
        Returns: boolean
      }
      reset_daily_usage: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      reset_monthly_credits: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      check_users_needing_credit_reset: {
        Args: Record<PropertyKey, never>
        Returns: {
          id: string
          email: string
          subscription_tier: string
        }[]
      }
      reset_user_credits: {
        Args: {
          target_user_id: string
        }
        Returns: undefined
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

// Type aliases for convenience
export type DatabaseUser = Database['public']['Tables']['users']['Row']
export type DatabaseUserInsert = Database['public']['Tables']['users']['Insert']
export type DatabaseUserUpdate = Database['public']['Tables']['users']['Update']

export type DatabaseTranslation = Database['public']['Tables']['translations']['Row']
export type DatabaseTranslationInsert = Database['public']['Tables']['translations']['Insert']

export type DatabaseUsageLog = Database['public']['Tables']['usage_logs']['Row']
export type DatabaseUsageLogInsert = Database['public']['Tables']['usage_logs']['Insert']

export type DatabaseSubscription = Database['public']['Tables']['subscriptions']['Row']
export type DatabaseSubscriptionInsert = Database['public']['Tables']['subscriptions']['Insert']
export type DatabaseSubscriptionUpdate = Database['public']['Tables']['subscriptions']['Update']

// Server-side only Supabase client
// This file should only be imported in API routes or server-side code

import { createClient } from '@supabase/supabase-js'
import type { Database } from '@/types/database'

// Ensure this only runs on the server
if (typeof window !== 'undefined') {
  throw new Error('supabase-admin should only be imported on the server side')
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || ''

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing Supabase environment variables for admin client')
  // Don't throw in production to avoid breaking the app
  if (process.env.NODE_ENV === 'development') {
    throw new Error('Missing Supabase environment variables')
  }
}

// Server-side Supabase client with service role key
export const supabaseAdmin = createClient<Database>(
  supabaseUrl,
  supabaseServiceKey,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
)

// Helper functions for common admin operations
export const adminOperations = {
  // Get user by ID
  async getUserById(userId: string) {
    const { data, error } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('id', userId)
      .single()
    
    return { data, error }
  },

  // Get user by email
  async getUserByEmail(email: string) {
    const { data, error } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('email', email)
      .single()
    
    return { data, error }
  },

  // Update user subscription
  async updateUserSubscription(userId: string, updates: {
    subscription_tier?: 'free' | 'starter' | 'pro' | 'enterprise'
    subscription_expires_at?: string | null
    credits_remaining?: number
  }) {
    const { data, error } = await supabaseAdmin
      .from('users')
      .update(updates)
      .eq('id', userId)
      .select()
      .single()
    
    return { data, error }
  },

  // Log translation usage
  async logTranslation(translation: {
    user_id?: string
    source_language: string
    target_language: string
    source_text: string
    translated_text: string
    model_used: string
    confidence_score: number
    cost_credits: number
  }) {
    const { data, error } = await supabaseAdmin
      .from('translations')
      .insert(translation)
      .select()
      .single()
    
    return { data, error }
  },

  // Log usage for analytics
  async logUsage(usage: {
    user_id?: string
    model_used: string
    characters_translated: number
    cost_credits: number
  }) {
    const { data, error } = await supabaseAdmin
      .from('usage_logs')
      .insert(usage)
      .select()
      .single()
    
    return { data, error }
  },

  // Check user limits
  async checkUserLimits(userId: string, creditsNeeded: number) {
    const { data: result, error } = await supabaseAdmin
      .rpc('check_user_limits', {
        user_uuid: userId,
        credits_needed: creditsNeeded
      })
    
    return { canProceed: result, error }
  },

  // Reset daily usage (for cron jobs)
  async resetDailyUsage() {
    const { error } = await supabaseAdmin
      .rpc('reset_daily_usage')

    return { error }
  },

  // Reset monthly credits for subscription users
  async resetMonthlyCredits() {
    const { data, error } = await supabaseAdmin
      .rpc('reset_monthly_credits')

    return { data, error }
  },

  // Check users needing credit reset
  async checkUsersNeedingCreditReset() {
    const { data, error } = await supabaseAdmin
      .rpc('check_users_needing_credit_reset')

    return { data, error }
  },

  // Reset credits for a specific user
  async resetUserCredits(userId: string) {
    const { data, error } = await supabaseAdmin
      .rpc('reset_user_credits', { target_user_id: userId })

    return { data, error }
  }
}

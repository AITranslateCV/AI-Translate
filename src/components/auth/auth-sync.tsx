'use client'

import { useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { supabase } from '@/lib/supabase'

/**
 * AuthSync component to handle post-login state synchronization
 * This component ensures user state is properly updated after authentication
 */
export function AuthSync() {
  const { user, refreshUser } = useAuth()

  useEffect(() => {
    // Listen for auth state changes and force refresh when needed
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('AuthSync: Auth state change detected:', event)
        
        if (event === 'SIGNED_IN' && session?.user) {
          console.log('AuthSync: User signed in, forcing refresh in 1 second...')
          
          // Wait a moment for database to be ready, then force refresh
          setTimeout(async () => {
            try {
              await refreshUser()
              console.log('AuthSync: User state refreshed after sign in')
            } catch (error) {
              console.error('AuthSync: Error refreshing user after sign in:', error)
            }
          }, 1000)
        }
        
        if (event === 'TOKEN_REFRESHED' && session?.user) {
          console.log('AuthSync: Token refreshed, updating user state...')
          
          // Refresh user data when token is refreshed
          setTimeout(async () => {
            try {
              await refreshUser()
              console.log('AuthSync: User state refreshed after token refresh')
            } catch (error) {
              console.error('AuthSync: Error refreshing user after token refresh:', error)
            }
          }, 500)
        }
      }
    )

    return () => {
      subscription.unsubscribe()
    }
  }, [refreshUser])

  // Also refresh user data when component mounts if user exists but has default values
  useEffect(() => {
    if (user && user.creditsRemaining === 100 && user.subscriptionTier === 'free') {
      console.log('AuthSync: Detected default user values, refreshing...')
      
      // This might be a newly logged in user with default values
      setTimeout(async () => {
        try {
          await refreshUser()
          console.log('AuthSync: User state refreshed for default values')
        } catch (error) {
          console.error('AuthSync: Error refreshing user for default values:', error)
        }
      }, 2000)
    }
  }, [user, refreshUser])

  // This component doesn't render anything
  return null
}

/**
 * Hook to manually trigger user state refresh
 * Useful for components that need to force a refresh
 */
export function useAuthRefresh() {
  const { refreshUser } = useAuth()
  
  const forceRefresh = async () => {
    console.log('Manual auth refresh triggered')
    try {
      await refreshUser()
      console.log('Manual auth refresh completed')
    } catch (error) {
      console.error('Manual auth refresh failed:', error)
    }
  }
  
  return { forceRefresh }
}

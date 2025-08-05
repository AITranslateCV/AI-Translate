import { useState, useEffect, createContext, useContext } from 'react'
import { supabase } from '@/lib/supabase'
import { User } from '@/types'
import type { DatabaseUser } from '@/types/database'

// Simple cache to reduce database calls
let userCache: { [userId: string]: User } = {}
let cacheTimestamp: { [userId: string]: number } = {}
const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes - reduced for better real-time updates

interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
}

// Convert Supabase user with database lookup and caching
const convertSupabaseUser = async (supabaseUser: any): Promise<User | null> => {
  try {
    // Check cache first
    const userId = supabaseUser.id
    const now = Date.now()

    if (userCache[userId] && cacheTimestamp[userId] &&
        (now - cacheTimestamp[userId]) < CACHE_DURATION) {
      return userCache[userId]
    }

    // Try to get user profile from database
    const { data: initialProfile, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', supabaseUser.id)
      .single()

    let profile: DatabaseUser | null = initialProfile as DatabaseUser | null

    if (error || !profile) {
      // User doesn't exist in our database yet
      // This should only happen briefly after registration while the trigger executes
      console.log('User profile not found, may be newly registered. Waiting for trigger...')

      // Wait a moment for the database trigger to create the user
      await new Promise(resolve => setTimeout(resolve, 1500))

      // Try to fetch the user again
      const { data: retryProfile, error: retryError } = await supabase
        .from('users')
        .select('*')
        .eq('id', supabaseUser.id)
        .single()

      if (retryError || !retryProfile) {
        // If still not found after waiting, create the user manually as fallback
        console.log('Trigger did not create user, creating manually as fallback...')

        const defaultUser = {
          id: supabaseUser.id,
          email: supabaseUser.email!,
          subscription_tier: 'free',
          credits_remaining: 100,
          daily_usage_count: 0,
          last_usage_reset: new Date().toISOString(),
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }

        const { data: newProfile, error: insertError } = await supabase
          .from('users')
          .insert(defaultUser)
          .select()
          .single()

        if (insertError) {
          console.error('Failed to create user profile:', insertError)
          // Return a basic user object even if database creation fails
          const fallbackUser: User = {
            id: supabaseUser.id,
            email: supabaseUser.email!,
            subscriptionTier: 'free',
            creditsRemaining: 100,
            dailyUsageCount: 0,
            lastUsageReset: new Date(),
            createdAt: new Date(),
          }

          // Cache the fallback user
          userCache[userId] = fallbackUser
          cacheTimestamp[userId] = now

          return fallbackUser
        }

        // Use the newly created profile
        profile = newProfile as DatabaseUser
      } else {
        // Use the profile created by trigger
        profile = retryProfile as DatabaseUser
        console.log('User profile found after waiting - trigger worked!')
      }
    }

    // Convert database profile to User type
    if (!profile) {
      console.error('Profile is null after all attempts')
      return null
    }

    const user: User = {
      id: profile.id,
      email: profile.email,
      subscriptionTier: profile.subscription_tier,
      creditsRemaining: profile.credits_remaining,
      dailyUsageCount: profile.daily_usage_count,
      lastUsageReset: new Date(profile.last_usage_reset),
      createdAt: new Date(profile.created_at),
    }

    // Cache the user data
    userCache[userId] = user
    cacheTimestamp[userId] = now

    return user
  } catch (error) {
    console.error('Error converting Supabase user:', error)

    // Check if we have cached data for this user
    const userId = supabaseUser.id
    if (userCache[userId] && cacheTimestamp[userId]) {
      console.log('Using cached user data due to database error')
      return userCache[userId]
    }

    // Fallback to default user only if no cache available
    const fallbackUser: User = {
      id: supabaseUser.id,
      email: supabaseUser.email!,
      subscriptionTier: 'free',
      creditsRemaining: 100,
      dailyUsageCount: 0,
      lastUsageReset: new Date(),
      createdAt: new Date(),
    }

    // Cache the fallback user to prevent repeated failures
    userCache[userId] = fallbackUser
    cacheTimestamp[userId] = Date.now()

    return fallbackUser
  }
}

const useAuthState = (): AuthState & { refreshUser: () => Promise<void> } => {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isInitialized, setIsInitialized] = useState(false)

  const refreshUser = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession()
      if (session?.user) {
        // Clear cache to force fresh data
        const userId = session.user.id
        if (userCache[userId]) {
          delete userCache[userId]
          delete cacheTimestamp[userId]
          console.log('Cleared user cache for manual refresh')
        }

        const convertedUser = await convertSupabaseUser(session.user)
        if (convertedUser) {
          console.log('Manual refresh: Updated user with fresh data:', convertedUser)
          setUser(convertedUser)
        }
      } else {
        console.log('No session found during refresh')
        setUser(null)
      }
    } catch (error) {
      console.error('Error refreshing user:', error)
      // Don't immediately clear user state on refresh errors
      // The user might still be logged in, just having a temporary network issue
      console.warn('Keeping current user state due to refresh error')
    }
  }

  useEffect(() => {
    let mounted = true

    // Get initial session
    const getInitialSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession()

        if (mounted) {
          if (session?.user) {
            // Set basic user info immediately to reduce flicker
            const basicUser: User = {
              id: session.user.id,
              email: session.user.email!,
              subscriptionTier: 'free', // Default, will be updated
              creditsRemaining: 100, // Default for new users
              dailyUsageCount: 0,
              lastUsageReset: new Date(),
              createdAt: new Date(),
            }
            setUser(basicUser)
            setIsInitialized(true)
            setIsLoading(false)

            // Then fetch full user data in background
            try {
              const convertedUser = await convertSupabaseUser(session.user)
              if (mounted && convertedUser) {
                console.log('Initial session: Updated user with database data:', convertedUser)
                setUser(convertedUser)
              }
            } catch (dbError) {
              console.warn('Database lookup failed, using basic user data:', dbError)
              // Keep the basic user data if database fails
            }
          } else {
            setUser(null)
            setIsInitialized(true)
            setIsLoading(false)
          }
        }
      } catch (error) {
        console.error('Error getting initial session:', error)
        if (mounted) {
          setUser(null)
          setIsInitialized(true)
          setIsLoading(false)
        }
      }
    }

    getInitialSession()

    // Set up periodic session check to prevent silent logouts
    const sessionCheckInterval = setInterval(async () => {
      if (mounted) {
        try {
          const { data: { session } } = await supabase.auth.getSession()
          if (!session?.user && user) {
            console.log('Session expired, clearing user state')
            setUser(null)
          }
        } catch (error) {
          console.warn('Session check failed:', error)
        }
      }
    }, 60000) // Check every minute

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (mounted) {
          try {
            if (session?.user) {
              // Handle different auth events
              if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
                console.log(`Auth event: ${event}`)

                // Clear cache for this user to ensure fresh data
                const userId = session.user.id
                if (userCache[userId]) {
                  delete userCache[userId]
                  delete cacheTimestamp[userId]
                  console.log('Cleared user cache for fresh login')
                }

                // Set basic user info immediately for instant UI update
                const basicUser: User = {
                  id: session.user.id,
                  email: session.user.email!,
                  subscriptionTier: 'free',
                  creditsRemaining: 100, // Default for new users
                  dailyUsageCount: 0,
                  lastUsageReset: new Date(),
                  createdAt: new Date(),
                }
                setUser(basicUser)
                setIsLoading(false) // Ensure loading is false immediately

                // Fetch full user data in background with a small delay to ensure database is ready
                setTimeout(async () => {
                  try {
                    const convertedUser = await convertSupabaseUser(session.user)
                    if (mounted && convertedUser) {
                      console.log('Updated user with fresh database data:', convertedUser)
                      setUser(convertedUser)
                    }
                  } catch (dbError) {
                    console.warn('Database lookup failed during auth change:', dbError)
                    // Keep the basic user data instead of clearing
                  }
                }, 500) // 500ms delay to ensure database consistency
              }
            } else {
              // Only clear user state for explicit sign out events
              if (event === 'SIGNED_OUT') {
                console.log('User signed out')
                setUser(null)
                // Clear cache on sign out
                userCache = {}
                cacheTimestamp = {}
              } else {
                console.warn(`No session for event: ${event}`)
              }
            }

            // Ensure initialization is complete
            if (!isInitialized) {
              setIsInitialized(true)
            }
            setIsLoading(false)
          } catch (error) {
            console.error('Error in auth state change:', error)
            setUser(null)
            setIsLoading(false)
          }
        }
      }
    )

    return () => {
      mounted = false
      subscription.unsubscribe()
      clearInterval(sessionCheckInterval)
    }
  }, [])

  return {
    user,
    isLoading: isLoading && !isInitialized,
    isAuthenticated: !!user,
    refreshUser,
  }
}

export const useAuth = useAuthState

// Auth context for provider pattern (optional)
const AuthContext = createContext<AuthState | null>(null)

export const useAuthContext = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuthContext must be used within an AuthProvider')
  }
  return context
}

export { AuthContext }
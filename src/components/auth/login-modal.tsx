'use client'

import { useState, useEffect } from 'react'
import { Modal } from '@/components/ui/modal'
import { supabase } from '@/lib/supabase'

// Helper function to convert technical errors to user-friendly messages
function getUserFriendlyErrorMessage(error: any): string {
  const errorMessage = error?.message || error?.toString() || ''
  const errorCode = error?.code || ''

  // Network and connection errors
  if (errorMessage.includes('Failed to fetch') ||
      errorMessage.includes('fetch') ||
      errorMessage.includes('Network') ||
      errorMessage.includes('AuthRetryableFetchError') ||
      errorMessage.includes('TypeError: Failed to fetch')) {
    return 'Network connection error. Please check your internet connection and try again.'
  }

  // Authentication specific errors
  if (errorMessage.includes('Invalid login credentials') ||
      errorMessage.includes('Invalid email or password') ||
      errorCode === 'invalid_credentials') {
    return 'Invalid email or password. Please check your credentials and try again.'
  }

  if (errorMessage.includes('Email not confirmed') ||
      errorCode === 'email_not_confirmed') {
    return 'Please verify your email address. Check your inbox for a verification link.'
  }

  if (errorMessage.includes('Too many requests') ||
      errorCode === 'too_many_requests') {
    return 'Too many login attempts. Please wait a moment and try again.'
  }

  if (errorMessage.includes('User not found') ||
      errorCode === 'user_not_found') {
    return 'This email is not registered. Please create an account first.'
  }

  if (errorMessage.includes('Email already registered') ||
      errorCode === 'email_already_exists') {
    return 'This email is already registered. Please sign in or use a different email.'
  }

  if (errorMessage.includes('Password should be at least') ||
      errorCode === 'weak_password') {
    return 'Password is too weak. Please use at least 6 characters.'
  }

  if (errorMessage.includes('Invalid email') ||
      errorCode === 'invalid_email') {
    return 'Invalid email format. Please check your email address.'
  }

  // OAuth errors
  if (errorMessage.includes('OAuth') || errorMessage.includes('provider')) {
    return 'Third-party login failed. Please try again or use email login.'
  }

  // Server errors
  if (errorMessage.includes('500') || errorMessage.includes('Internal Server Error')) {
    return 'Server error. Please try again later.'
  }

  // Timeout errors
  if (errorMessage.includes('timeout') || errorMessage.includes('Timeout')) {
    return 'Request timed out. Please check your connection and try again.'
  }

  // Generic fallback for unknown errors
  if (errorMessage.length > 100 || errorMessage.includes('webpack-internal') || errorMessage.includes('eval')) {
    return 'Login failed. Please try again. If the problem persists, contact support.'
  }

  // If it's a short, potentially user-friendly message, return it
  return errorMessage || 'Login failed. Please try again.'
}

interface LoginModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess?: () => void
}

export function LoginModal({ isOpen, onClose, onSuccess }: LoginModalProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [showEmailVerification, setShowEmailVerification] = useState(false)
  const [isOnline, setIsOnline] = useState(navigator.onLine)

  // Monitor network status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  // Monitor auth state changes - simplified to avoid conflicts with main useAuth hook
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      console.log('Auth state change in modal:', event, session?.user?.email)

      if (event === 'SIGNED_IN' && session) {
        // Close modal immediately when signed in
        onSuccess?.()
        onClose()
      }
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [onSuccess, onClose])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    setSuccessMessage(null)

    try {
      if (isSignUp) {
        // Sign up with Supabase
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback`
          }
        })

        if (error) throw error

        if (data.user && !data.user.email_confirmed_at) {
          setShowEmailVerification(true)
          setSuccessMessage(`Account created successfully! Please check your email (${email}) for a verification link to complete your registration.`)
          // Don't close the modal immediately, show verification message
        } else if (data.user && data.user.email_confirmed_at) {
          // User is already verified (shouldn't happen in signup, but just in case)
          setSuccessMessage('Account created and verified successfully!')
          setTimeout(() => {
            onSuccess?.()
            onClose()
          }, 2000)
        }
      } else {
        // Sign in with Supabase
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        })

        if (error) throw error

        if (data.user) {
          setSuccessMessage('Signed in successfully!')
          setTimeout(() => {
            onSuccess?.()
            onClose()
          }, 1000)
        }
      }
    } catch (error: any) {
      console.error('Auth error:', error)
      setError(getUserFriendlyErrorMessage(error))
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleSignIn = async () => {
    try {
      setIsLoading(true)
      setError(null)

      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          },
        }
      })

      if (error) {
        throw error
      }

      // OAuth redirect will happen automatically if successful
      // The loading state will be cleared when the component unmounts
      console.log('Google OAuth initiated successfully')

    } catch (error: any) {
      console.error('Google sign in error:', error)
      setError(getUserFriendlyErrorMessage(error))
      setIsLoading(false)
    }
  }

  const handleGitHubSignIn = async () => {
    try {
      setIsLoading(true)
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'github',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`
        }
      })

      if (error) throw error
    } catch (error: any) {
      console.error('GitHub sign in error:', error)
      setError(getUserFriendlyErrorMessage(error))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isSignUp ? 'Create Account' : 'Sign In'}>
      <div className="space-y-6">
        <div className="text-center">
          <p className="text-muted-foreground">
            {isSignUp 
              ? 'Create an account to access premium translation models'
              : 'Sign in to access premium translation models and save your translation history'
            }
          </p>
        </div>

        {!isOnline && (
          <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-md">
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                <svg className="w-5 h-5 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-yellow-800 dark:text-yellow-200 font-medium">Network Disconnected</p>
                <p className="text-xs text-yellow-700 dark:text-yellow-300 mt-1">Please check your internet connection and try again.</p>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-md">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <svg className="w-5 h-5 text-destructive" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-sm text-destructive font-medium mb-2">{error}</p>
                {error.includes('Network connection') && (
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setError(null)}
                      className="text-xs text-destructive hover:text-destructive/80 underline"
                    >
                      Retry
                    </button>
                    <span className="text-xs text-muted-foreground">|</span>
                    <button
                      onClick={() => {
                        setError(null)
                        // Clear form to encourage fresh attempt
                        setEmail('')
                        setPassword('')
                      }}
                      className="text-xs text-destructive hover:text-destructive/80 underline"
                    >
                      Start Over
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {successMessage && (
          <div className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-md">
            <p className="text-sm text-green-700 dark:text-green-300">{successMessage}</p>
          </div>
        )}

        {showEmailVerification && (
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-md">
            <div className="flex items-start space-x-3">
              <svg className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <div className="flex-1">
                <h4 className="text-sm font-medium text-blue-800 dark:text-blue-200 mb-1">
                  Check Your Email
                </h4>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  We've sent a verification link to <strong>{email}</strong>.
                  Please click the link in your email to verify your account and complete the registration process.
                </p>
                <p className="text-xs text-blue-600 dark:text-blue-400 mt-2">
                  Don't see the email? Check your spam folder or try signing up again.
                </p>
                <div className="mt-3">
                  <button
                    onClick={onClose}
                    className="text-xs bg-blue-600 dark:bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors"
                  >
                    Got it, I'll check my email
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary text-primary-foreground py-2 px-4 rounded-md hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? (
              <div className="flex items-center justify-center space-x-2">
                <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span>{isSignUp ? 'Creating Account...' : 'Signing In...'}</span>
              </div>
            ) : (
              isSignUp ? 'Create Account' : 'Sign In'
            )}
          </button>
        </form>

        <div className="text-center">
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-primary hover:text-primary/80 text-sm transition-colors"
          >
            {isSignUp 
              ? 'Already have an account? Sign in'
              : "Don't have an account? Sign up"
            }
          </button>
        </div>

        <div className="border-t border-border pt-4">
          <div className="text-center text-sm text-muted-foreground">
            <p>Or continue with social login</p>
          </div>
          <div className="mt-3 space-y-2">
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={isLoading}
              className="w-full flex items-center justify-center space-x-2 border border-border py-2 px-4 rounded-md hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span>Continue with Google</span>
            </button>
            <button
              type="button"
              onClick={handleGitHubSignIn}
              disabled={isLoading}
              className="w-full flex items-center justify-center space-x-2 border border-border py-2 px-4 rounded-md hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              <span>Continue with GitHub</span>
            </button>
          </div>
        </div>
      </div>
    </Modal>
  )
}

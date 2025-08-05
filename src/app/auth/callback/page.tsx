'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

// Debug component to avoid hydration issues
function DebugInfo({ isProcessing }: { isProcessing: boolean }) {
  const [debugData, setDebugData] = useState({
    url: 'Loading...',
    timestamp: 'Loading...'
  })

  useEffect(() => {
    setDebugData({
      url: window.location.href,
      timestamp: new Date().toLocaleTimeString()
    })
  }, [])

  return (
    <div className="mt-8 p-4 bg-muted rounded-lg text-left">
      <h3 className="text-sm font-medium text-foreground mb-2">Debug Info</h3>
      <div className="text-xs text-muted-foreground space-y-1">
        <p>Processing: {isProcessing ? 'Yes' : 'No'}</p>
        <p>URL: {debugData.url}</p>
        <p>Timestamp: {debugData.timestamp}</p>
      </div>
    </div>
  )
}

export default function AuthCallbackPage() {
  const router = useRouter()
  const [isProcessing, setIsProcessing] = useState(true)

  useEffect(() => {
    let mounted = true
    let redirectTimeout: NodeJS.Timeout

    const handleAuthCallback = async () => {
      try {
        console.log('Processing auth callback...')

        // Since we can see from the logs that auth state is already updated,
        // we'll use a simpler approach with auth state listener

        // Set up auth state listener
        const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
          console.log('Auth state change in callback:', event, session?.user?.email)

          if (event === 'SIGNED_IN' && session && mounted) {
            console.log('User signed in, redirecting...')
            setIsProcessing(false)
            subscription.unsubscribe()

            redirectTimeout = setTimeout(() => {
              if (mounted) {
                router.push('/')
              }
            }, 1000)
          }
        })

        // Also check for existing session immediately
        const { data, error } = await supabase.auth.getSession()

        if (data.session && mounted) {
          console.log('Session already exists:', data.session.user.email)
          setIsProcessing(false)
          subscription.unsubscribe()

          redirectTimeout = setTimeout(() => {
            if (mounted) {
              router.push('/')
            }
          }, 1000)
          return
        }

        // Fallback: redirect after 5 seconds regardless
        const fallbackTimeout = setTimeout(() => {
          if (mounted) {
            console.log('Fallback timeout, redirecting anyway')
            subscription.unsubscribe()
            router.push('/')
          }
        }, 5000)

        // Cleanup function
        return () => {
          subscription.unsubscribe()
          clearTimeout(fallbackTimeout)
        }

      } catch (error) {
        console.error('Auth callback error:', error)
        if (mounted) {
          setTimeout(() => {
            router.push('/')
          }, 2000)
        }
      }
    }

    handleAuthCallback()

    return () => {
      mounted = false
      if (redirectTimeout) {
        clearTimeout(redirectTimeout)
      }
    }
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center max-w-md mx-auto px-4">
        {isProcessing ? (
          <>
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <h2 className="text-lg font-semibold text-foreground mb-2">Completing Authentication</h2>
            <p className="text-muted-foreground">Please wait while we sign you in...</p>
            <div className="mt-4 text-xs text-muted-foreground">
              This should only take a few seconds
            </div>
          </>
        ) : (
          <>
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-lg font-semibold text-foreground mb-2">Authentication Successful!</h2>
            <p className="text-muted-foreground">Redirecting you to the main page...</p>
          </>
        )}

        {/* Debug info in development - using useEffect to avoid hydration issues */}
        {process.env.NODE_ENV === 'development' && (
          <DebugInfo isProcessing={isProcessing} />
        )}
      </div>
    </div>
  )
}

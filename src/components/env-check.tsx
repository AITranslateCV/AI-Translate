'use client'

import { useEffect, useState } from 'react'

interface EnvStatus {
  supabaseUrl: boolean
  supabaseAnonKey: boolean
  hasAllRequired: boolean
}

export function EnvCheck() {
  const [envStatus, setEnvStatus] = useState<EnvStatus>({
    supabaseUrl: false,
    supabaseAnonKey: false,
    hasAllRequired: false
  })

  useEffect(() => {
    // Check environment variables on client side
    const supabaseUrl = !!process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseAnonKey = !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    const hasAllRequired = supabaseUrl && supabaseAnonKey

    setEnvStatus({
      supabaseUrl,
      supabaseAnonKey,
      hasAllRequired
    })

    // Log status for debugging
    console.log('Environment Variables Status:', {
      NEXT_PUBLIC_SUPABASE_URL: supabaseUrl ? 'Set' : 'Missing',
      NEXT_PUBLIC_SUPABASE_ANON_KEY: supabaseAnonKey ? 'Set' : 'Missing',
      allRequired: hasAllRequired ? 'OK' : 'Missing variables'
    })

    if (!hasAllRequired) {
      console.error('Missing required environment variables:', {
        NEXT_PUBLIC_SUPABASE_URL: supabaseUrl,
        NEXT_PUBLIC_SUPABASE_ANON_KEY: supabaseAnonKey
      })
    }
  }, [])

  // Only show error in development or if explicitly needed
  if (process.env.NODE_ENV === 'development' && !envStatus.hasAllRequired) {
    return (
      <div className="fixed top-0 left-0 right-0 bg-red-500 text-white p-4 z-50">
        <div className="container mx-auto">
          <h3 className="font-bold">Environment Variables Missing</h3>
          <p className="text-sm">
            Required environment variables are not configured:
          </p>
          <ul className="text-sm mt-2">
            {!envStatus.supabaseUrl && <li>• NEXT_PUBLIC_SUPABASE_URL</li>}
            {!envStatus.supabaseAnonKey && <li>• NEXT_PUBLIC_SUPABASE_ANON_KEY</li>}
          </ul>
          <p className="text-sm mt-2">
            Please check your .env.local file or Vercel environment variables.
          </p>
        </div>
      </div>
    )
  }

  return null
}

// Export a hook for checking env status
export function useEnvStatus() {
  const [envStatus, setEnvStatus] = useState<EnvStatus>({
    supabaseUrl: false,
    supabaseAnonKey: false,
    hasAllRequired: false
  })

  useEffect(() => {
    const supabaseUrl = !!process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseAnonKey = !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    const hasAllRequired = supabaseUrl && supabaseAnonKey

    setEnvStatus({
      supabaseUrl,
      supabaseAnonKey,
      hasAllRequired
    })
  }, [])

  return envStatus
}

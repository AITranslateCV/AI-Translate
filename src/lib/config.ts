/**
 * Application configuration
 * Centralized configuration management for environment variables
 */

export const config = {
  // Contact Information
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'support@aitranslate.cv',
  companyName: process.env.NEXT_PUBLIC_COMPANY_NAME || 'AI Translate CV',
  
  // Application URLs
  appUrl: process.env.NEXT_PUBLIC_APP_URL || 'https://aitranslate.cv',
  
  // API Configuration
  openRouterApiKey: process.env.OPENROUTER_API_KEY,
  
  // Supabase Configuration
  supabase: {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
    serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || '',
  },
  
  // Creem Configuration
  creem: {
    apiKey: process.env.CREEM_API_KEY,
    webhookSecret: process.env.CREEM_WEBHOOK_SECRET,
  },
  
  // Environment
  isDevelopment: process.env.NODE_ENV === 'development',
  isProduction: process.env.NODE_ENV === 'production',
} as const

/**
 * Get support email with optional subject and body
 */
export function getSupportEmailLink(subject?: string, body?: string): string {
  const params = new URLSearchParams()
  
  if (subject) {
    params.append('subject', subject)
  }
  
  if (body) {
    params.append('body', body)
  }
  
  const queryString = params.toString()
  return `mailto:${config.supportEmail}${queryString ? `?${queryString}` : ''}`
}

/**
 * Get formatted support email for display
 */
export function getSupportEmail(): string {
  return config.supportEmail
}

/**
 * Get company name
 */
export function getCompanyName(): string {
  return config.companyName
}

/**
 * Validate required environment variables
 */
export function validateConfig(): void {
  // Only validate on server side to avoid client-side issues
  if (typeof window !== 'undefined') {
    return
  }

  const requiredVars = [
    'NEXT_PUBLIC_SUPABASE_URL',
    'NEXT_PUBLIC_SUPABASE_ANON_KEY',
  ]

  const missing = requiredVars.filter(varName => !process.env[varName])

  if (missing.length > 0) {
    console.error(`Missing required environment variables: ${missing.join(', ')}`)
    // Don't throw in production to avoid breaking the app
    if (process.env.NODE_ENV === 'development') {
      throw new Error(`Missing required environment variables: ${missing.join(', ')}`)
    }
  }
}

// Only validate on server side and in development
if (typeof window === 'undefined' && process.env.NODE_ENV === 'development') {
  validateConfig()
}

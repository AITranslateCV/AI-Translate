'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export function SupabaseTest() {
  const [testResult, setTestResult] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)

  const testConnection = async () => {
    setIsLoading(true)
    setTestResult('')

    try {
      // Test basic connection
      const { data, error } = await supabase.auth.getSession()
      
      if (error) {
        setTestResult(`❌ Connection Error: ${error.message}`)
      } else {
        setTestResult(`✅ Connection successful! Session: ${data.session ? 'Active' : 'None'}`)
      }
    } catch (error) {
      setTestResult(`❌ Unexpected error: ${error}`)
    } finally {
      setIsLoading(false)
    }
  }

  const testDatabase = async () => {
    setIsLoading(true)
    setTestResult('')

    try {
      // Test database connection by trying to read from users table
      const { data, error } = await supabase
        .from('users')
        .select('count')
        .limit(1)
      
      if (error) {
        setTestResult(`❌ Database Error: ${error.message}`)
      } else {
        setTestResult(`✅ Database connection successful!`)
      }
    } catch (error) {
      setTestResult(`❌ Database unexpected error: ${error}`)
    } finally {
      setIsLoading(false)
    }
  }

  if (process.env.NODE_ENV !== 'development') {
    return null
  }

  return (
    <div className="fixed bottom-4 right-4 p-4 bg-background border border-border rounded-lg shadow-lg max-w-sm">
      <h3 className="text-sm font-semibold mb-2">Supabase Debug</h3>
      <div className="space-y-2">
        <button
          onClick={testConnection}
          disabled={isLoading}
          className="w-full text-xs bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600 disabled:opacity-50"
        >
          Test Auth Connection
        </button>
        <button
          onClick={testDatabase}
          disabled={isLoading}
          className="w-full text-xs bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600 disabled:opacity-50"
        >
          Test Database
        </button>
        {isLoading && (
          <div className="text-xs text-muted-foreground">Testing...</div>
        )}
        {testResult && (
          <div className="text-xs p-2 bg-muted rounded">
            {testResult}
          </div>
        )}
      </div>
    </div>
  )
}

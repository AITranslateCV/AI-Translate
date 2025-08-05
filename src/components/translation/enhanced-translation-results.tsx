'use client'

import React, { useState } from 'react'
import { TranslationResultsProps, TranslationResponse } from '@/types'



export function EnhancedTranslationResults({ result, isLoading, error }: TranslationResultsProps) {
  const [copiedText, setCopiedText] = useState<string | null>(null)
  const [showAdvanced, setShowAdvanced] = useState(false)



  const handleCopy = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedText(type)
      setTimeout(() => setCopiedText(null), 2000)
    } catch (err) {
      console.error('Failed to copy text:', err)
    }
  }

  // Helper function to check if content exists and has value
  const hasContent = (key: keyof TranslationResponse) => {
    if (!result) return false

    const value = result[key]
    if (value === undefined || value === null) return false

    if (typeof value === 'string') {
      return value.trim() !== ''
    }

    if (Array.isArray(value)) {
      return value.length > 0 && value.some(item =>
        item !== null && item !== undefined && String(item).trim() !== ''
      )
    }

    return true // For numbers, booleans, etc.
  }



  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 8) return 'text-green-600 dark:text-green-400'
    if (confidence >= 6) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-red-600 dark:text-red-400'
  }

  const getConfidenceLabel = (confidence: number) => {
    if (confidence >= 8) return 'High'
    if (confidence >= 6) return 'Medium'
    return 'Low'
  }

  if (isLoading) {
    return (
      <div className="w-full p-8 border border-border rounded-lg bg-card">
        <div className="flex items-center justify-center space-x-3">
          <svg className="w-6 h-6 animate-spin text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span className="text-foreground font-medium">Analyzing and translating...</span>
        </div>
        <div className="mt-4 text-center text-sm text-muted-foreground">
          Generating comprehensive translation analysis with multiple perspectives.
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="w-full p-6 border border-destructive/20 rounded-lg bg-destructive/5">
        <div className="flex items-start space-x-3">
          <svg className="w-5 h-5 text-destructive mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <h3 className="font-medium text-destructive mb-1">Translation Failed</h3>
            <p className="text-sm text-destructive/80">{error}</p>
          </div>
        </div>
      </div>
    )
  }

  if (!result) {
    return (
      <div className="w-full p-8 border border-dashed border-border rounded-lg bg-muted/20">
        <div className="text-center">
          <svg className="w-12 h-12 text-muted-foreground mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
          </svg>
          <h3 className="text-lg font-medium text-foreground mb-2">Ready for Enhanced Translation</h3>
          <p className="text-muted-foreground">
            Enter your text above and click "Translate" to get comprehensive translation analysis with multiple perspectives.
          </p>
        </div>
      </div>
    )
  }



  return (
    <div className="w-full">
      {/* Main Translation Result Card */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        {/* Primary Translation */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <span className="text-xl">🎯</span>
              <div>
                <h3 className="text-lg font-semibold text-foreground">Translation</h3>
                {result.confidence && (
                  <div className={`flex items-center space-x-1 ${getConfidenceColor(result.confidence)}`}>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm font-medium">
                      {getConfidenceLabel(result.confidence)} Quality
                    </span>
                  </div>
                )}
              </div>
            </div>
            <button
              onClick={() => handleCopy(result.primary || result.translation || '', 'primary')}
              className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
              title="Copy translation"
            >
              {copiedText === 'primary' ? (
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              )}
            </button>
          </div>

          <div className="p-4 bg-muted/20 rounded-lg">
            <p className="text-foreground text-lg leading-relaxed whitespace-pre-wrap">
              {result.primary || result.translation || 'No translation available'}
            </p>
          </div>
        </div>

        {/* Alternative Translations */}
        {hasContent('alternatives') && (
          <div className="border-t border-border p-6">
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-lg">🔄</span>
              <h4 className="text-md font-semibold text-foreground">Alternative Translations</h4>
            </div>
            <div className="space-y-2">
              {(result.alternatives as string[])?.slice(0, 3).map((alt, index) => (
                <div key={index} className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-md border-l-2 border-blue-300">
                  <p className="text-foreground text-sm leading-relaxed whitespace-pre-wrap">{alt}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Advanced Options Toggle */}
        {(hasContent('context') || hasContent('grammar') || hasContent('examples') || hasContent('formal') || hasContent('informal')) && (
          <div className="border-t border-border">
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="w-full p-4 text-left hover:bg-muted/50 transition-colors flex items-center justify-between"
            >
              <div className="flex items-center space-x-2">
                <span className="text-lg">📚</span>
                <span className="text-sm font-medium text-foreground">Advanced Analysis</span>
              </div>
              <svg className={`w-4 h-4 transition-transform ${showAdvanced ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {showAdvanced && (
              <div className="border-t border-border p-6 space-y-4">
                {/* Cultural Context */}
                {hasContent('context') && (
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-lg">🌍</span>
                      <h5 className="text-sm font-semibold text-foreground">Cultural Context</h5>
                    </div>
                    <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-md">
                      <p className="text-foreground text-sm leading-relaxed whitespace-pre-wrap">{result.context}</p>
                    </div>
                  </div>
                )}

                {/* Formal/Informal Versions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {hasContent('formal') && (
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-lg">👔</span>
                        <h5 className="text-sm font-semibold text-foreground">Formal Version</h5>
                      </div>
                      <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-md">
                        <p className="text-foreground text-sm leading-relaxed whitespace-pre-wrap">{result.formal}</p>
                      </div>
                    </div>
                  )}

                  {hasContent('informal') && (
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-lg">💬</span>
                        <h5 className="text-sm font-semibold text-foreground">Informal Version</h5>
                      </div>
                      <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-md">
                        <p className="text-foreground text-sm leading-relaxed whitespace-pre-wrap">{result.informal}</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Usage Examples */}
                {hasContent('examples') && (
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-lg">💡</span>
                      <h5 className="text-sm font-semibold text-foreground">Usage Examples</h5>
                    </div>
                    <div className="space-y-2">
                      {(result.examples as string[])?.slice(0, 2).map((example, index) => (
                        <div key={index} className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-md">
                          <p className="text-foreground text-sm leading-relaxed italic whitespace-pre-wrap">"{example}"</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Metadata Footer */}
        <div className="border-t border-border p-4 bg-muted/30">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Model: {result.modelUsed}</span>
            <span>Tokens: {result.tokensUsed.toLocaleString()}</span>
            {result.creditsUsed && result.creditsUsed > 0 && (
              <span>Credits: {result.creditsUsed}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

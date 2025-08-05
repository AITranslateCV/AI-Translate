'use client'

import { useState } from 'react'
import { TranslationResultsProps } from '@/types'

export function TranslationResults({ result, isLoading, error }: TranslationResultsProps) {
  const [copiedText, setCopiedText] = useState<string | null>(null)

  const handleCopy = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedText(type)
      setTimeout(() => setCopiedText(null), 2000)
    } catch (err) {
      console.error('Failed to copy text:', err)
    }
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
          <span className="text-foreground font-medium">Translating your text...</span>
        </div>
        <div className="mt-4 text-center text-sm text-muted-foreground">
          This may take a few seconds depending on the model and text length.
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
          <h3 className="text-lg font-medium text-foreground mb-2">Ready to Translate</h3>
          <p className="text-muted-foreground">
            Enter your text above and click "Translate" to see the results here.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full space-y-4">
      {/* Primary Translation */}
      <div className="p-6 border border-border rounded-lg bg-card">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Translation</h3>
          <div className="flex items-center space-x-2">
            <div className={`flex items-center space-x-1 ${getConfidenceColor(result.confidence)}`}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm font-medium">
                {getConfidenceLabel(result.confidence)} ({result.confidence.toFixed(1)}/10)
              </span>
            </div>
            <button
              onClick={() => handleCopy(result.translation || '', 'primary')}
              className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
              title="Copy translation"
            >
              {copiedText === 'primary' ? (
                <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              )}
            </button>
          </div>
        </div>
        
        <div className="prose prose-sm max-w-none">
          <p className="text-foreground text-base leading-relaxed whitespace-pre-wrap">
            {result.translation}
          </p>
        </div>

        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Model: {result.modelUsed}</span>
            <span>Tokens: {result.tokensUsed.toLocaleString()}</span>
            {result.creditsUsed && result.creditsUsed > 0 && (
              <span>Credits: {result.creditsUsed}</span>
            )}
          </div>
        </div>
      </div>

      {/* Alternative Translations */}
      {result.alternatives && result.alternatives.length > 0 && (
        <div className="p-6 border border-border rounded-lg bg-card">
          <h4 className="text-md font-semibold text-foreground mb-4">Alternative Translations</h4>
          <div className="space-y-3">
            {result.alternatives.map((alternative, index) => (
              <div key={index} className="flex items-start justify-between p-3 bg-muted/50 rounded-md">
                <p className="text-foreground text-sm leading-relaxed flex-1 whitespace-pre-wrap">
                  {alternative}
                </p>
                <button
                  onClick={() => handleCopy(alternative, `alt-${index}`)}
                  className="ml-3 p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
                  title="Copy alternative"
                >
                  {copiedText === `alt-${index}` ? (
                    <svg className="w-3 h-3 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Translation Notes */}
      {result.notes && (
        <div className="p-6 border border-border rounded-lg bg-card">
          <h4 className="text-md font-semibold text-foreground mb-3 flex items-center space-x-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Translation Notes</span>
          </h4>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {result.notes}
          </p>
        </div>
      )}
    </div>
  )
}

'use client'

import React, { useState } from 'react'
import { TranslationResultsProps } from '@/types'

export function SimpleTranslationResults({ result, isLoading, error }: TranslationResultsProps) {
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

  if (isLoading) {
    return (
      <div className="w-full p-8 border border-border rounded-lg bg-card">
        <div className="flex items-center justify-center space-x-3">
          <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
          <span className="text-foreground font-medium">Translating...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="w-full p-6 border border-red-200 rounded-lg bg-red-50 dark:bg-red-900/20">
        <div className="flex items-start space-x-3">
          <div className="w-5 h-5 text-red-500 mt-0.5">⚠️</div>
          <div>
            <h3 className="font-medium text-red-800 dark:text-red-200 mb-1">Translation Failed</h3>
            <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
          </div>
        </div>
      </div>
    )
  }

  if (!result) {
    return (
      <div className="w-full p-8 border border-dashed border-border rounded-lg bg-muted/20">
        <div className="text-center">
          <div className="w-12 h-12 text-muted-foreground mx-auto mb-4">💬</div>
          <h3 className="text-lg font-medium text-foreground mb-2">Ready to Translate</h3>
          <p className="text-muted-foreground">
            Enter your text above and click "Translate" to get started.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full space-y-4">
      {/* Primary Translation */}
      {result.primary && (
        <div className="p-6 border border-border rounded-lg bg-card">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-2">
              <span className="text-xl">🎯</span>
              <h4 className="text-lg font-semibold text-foreground">Primary Translation</h4>
              {result.confidence && (
                <span className="px-2 py-1 text-xs bg-primary/10 text-primary rounded">
                  {result.confidence.toFixed(1)}/10
                </span>
              )}
            </div>
            <button
              onClick={() => handleCopy(result.primary, 'primary')}
              className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
              title="Copy primary translation"
            >
              {copiedText === 'primary' ? '✅' : '📋'}
            </button>
          </div>
          
          <div className="p-4 bg-muted/20 rounded-md">
            <p className="text-foreground text-base leading-relaxed whitespace-pre-wrap">
              {result.primary}
            </p>
          </div>
        </div>
      )}

      {/* Alternative Translations */}
      {result.alternatives && result.alternatives.length > 0 && (
        <div className="p-6 border border-border rounded-lg bg-card">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-2">
              <span className="text-xl">🔄</span>
              <h4 className="text-lg font-semibold text-foreground">Alternative Translations</h4>
            </div>
            <button
              onClick={() => handleCopy(result.alternatives!.join('\n'), 'alternatives')}
              className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
              title="Copy alternatives"
            >
              {copiedText === 'alternatives' ? '✅' : '📋'}
            </button>
          </div>
          
          <div className="space-y-2">
            {result.alternatives.map((alt, index) => (
              <div key={index} className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-md border-l-2 border-blue-300">
                <p className="text-foreground text-sm leading-relaxed whitespace-pre-wrap">
                  {alt}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Context */}
      {result.context && (
        <div className="p-6 border border-border rounded-lg bg-card">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-2">
              <span className="text-xl">🌍</span>
              <h4 className="text-lg font-semibold text-foreground">Cultural Context</h4>
            </div>
            <button
              onClick={() => handleCopy(result.context!, 'context')}
              className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
              title="Copy context"
            >
              {copiedText === 'context' ? '✅' : '📋'}
            </button>
          </div>
          
          <div className="p-4 bg-muted/20 rounded-md">
            <p className="text-foreground text-sm leading-relaxed whitespace-pre-wrap">
              {result.context}
            </p>
          </div>
        </div>
      )}

      {/* Examples */}
      {result.examples && result.examples.length > 0 && (
        <div className="p-6 border border-border rounded-lg bg-card">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-2">
              <span className="text-xl">💡</span>
              <h4 className="text-lg font-semibold text-foreground">Usage Examples</h4>
            </div>
            <button
              onClick={() => handleCopy(result.examples!.join('\n'), 'examples')}
              className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
              title="Copy examples"
            >
              {copiedText === 'examples' ? '✅' : '📋'}
            </button>
          </div>
          
          <div className="space-y-2">
            {result.examples.map((example, index) => (
              <div key={index} className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-md border-l-2 border-amber-400">
                <p className="text-foreground text-sm leading-relaxed italic whitespace-pre-wrap">
                  "{example}"
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Metadata */}
      <div className="p-4 border border-border rounded-lg bg-card">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Model: {result.modelUsed}</span>
          <span>Tokens: {result.tokensUsed.toLocaleString()}</span>
          {result.creditsUsed && result.creditsUsed > 0 && (
            <span>Credits: {result.creditsUsed}</span>
          )}
        </div>
      </div>
    </div>
  )
}

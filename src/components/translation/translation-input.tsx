'use client'

import { useState, useEffect } from 'react'

interface TranslationInputProps {
  value: string
  onChange: (value: string) => void
  onTranslate: () => void
  isTranslating: boolean
  placeholder?: string
  isAuthenticated?: boolean
  selectedModelTier?: 'free' | 'premium'
}

export function TranslationInput({
  value,
  onChange,
  onTranslate,
  isTranslating,
  placeholder = "Enter text to translate...",
  isAuthenticated = true,
  selectedModelTier = 'free'
}: TranslationInputProps) {
  const [charCount, setCharCount] = useState(0)
  const maxChars = 5000

  useEffect(() => {
    setCharCount(value.length)
  }, [value])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault()
      onTranslate()
    }
  }

  const handleClear = () => {
    onChange('')
  }

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText()
      onChange(text)
    } catch (err) {
      console.error('Failed to read clipboard:', err)
    }
  }

  const isOverLimit = charCount > maxChars
  const canTranslate = value.trim().length > 0 && !isOverLimit && !isTranslating

  // Determine button text based on authentication and model tier
  const getButtonText = () => {
    if (isTranslating) return 'Translating'
    if (!isAuthenticated && selectedModelTier === 'premium') {
      return 'Login to Translate'
    }
    return 'Translate'
  }

  return (
    <div className="w-full">
      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={`w-full min-h-[160px] p-4 border-0 resize-none focus:outline-none bg-transparent text-lg leading-relaxed ${
            isOverLimit ? 'text-destructive' : 'text-foreground'
          }`}
          disabled={isTranslating}
        />
        
        {/* Action Buttons */}
        <div className="absolute top-3 right-3 flex items-center space-x-1">
          {value && (
            <button
              onClick={handleClear}
              className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-md transition-colors"
              title="Clear text"
              disabled={isTranslating}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}

          <button
            onClick={handlePaste}
            className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-md transition-colors"
            title="Paste from clipboard"
            disabled={isTranslating}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </button>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex items-center justify-between pt-3 border-t border-border">
        <div className="flex items-center space-x-4">
          <span className={`text-xs ${
            isOverLimit ? 'text-destructive' : 'text-muted-foreground'
          }`}>
            {charCount.toLocaleString()} / {maxChars.toLocaleString()}
          </span>

          {isOverLimit && (
            <span className="text-xs text-destructive">
              Text too long
            </span>
          )}
        </div>

        <div className="flex items-center space-x-3">
          <div className="text-xs text-muted-foreground hidden sm:block">
            Ctrl+Enter
          </div>

          <button
            onClick={onTranslate}
            disabled={!canTranslate}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              canTranslate
                ? 'bg-primary text-primary-foreground hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary/20'
                : 'bg-muted text-muted-foreground cursor-not-allowed'
            }`}
          >
            {isTranslating ? (
              <div className="flex items-center space-x-2">
                <svg className="w-3 h-3 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span>Translating</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                {!isAuthenticated && selectedModelTier === 'premium' && (
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                )}
                <span>{getButtonText()}</span>
              </div>
            )}
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      {isTranslating && (
        <div className="mt-2">
          <div className="w-full bg-muted rounded-full h-0.5">
            <div className="bg-primary h-0.5 rounded-full animate-pulse" style={{ width: '60%' }}></div>
          </div>
        </div>
      )}
    </div>
  )
}

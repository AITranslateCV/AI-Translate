'use client'

import { useState, useRef, useEffect } from 'react'
import { LanguageSelectorProps } from '@/types'
import { searchLanguages, getPopularLanguages } from '@/lib/languages'

export function LanguageSelector({ value, onChange, label, languages }: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const dropdownRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const selectedLanguage = languages.find(lang => lang.code === value)
  const popularLanguages = getPopularLanguages()
  const filteredLanguages = searchQuery 
    ? searchLanguages(searchQuery)
    : languages

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
        setSearchQuery('')
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const handleSelect = (languageCode: string) => {
    onChange(languageCode)
    setIsOpen(false)
    setSearchQuery('')
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <label className="block text-sm font-medium text-muted-foreground mb-2">
        {label}
      </label>
      
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-3 bg-background border border-border rounded-lg hover:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
      >
        <div className="flex items-center space-x-3">
          <span className="text-2xl">{selectedLanguage?.flag}</span>
          <span className="text-foreground font-medium">
            {selectedLanguage?.name || 'Select language'}
          </span>
        </div>
        <svg
          className={`w-5 h-5 text-muted-foreground transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-background border border-border rounded-lg shadow-lg max-h-80 overflow-hidden">
          {/* Search Input */}
          <div className="p-3 border-b border-border">
            <input
              ref={inputRef}
              type="text"
              placeholder="Search languages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-2 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm"
            />
          </div>

          <div className="overflow-y-auto max-h-64">
            {!searchQuery && (
              <>
                {/* Popular Languages */}
                <div className="p-2">
                  <div className="text-xs font-medium text-muted-foreground px-2 py-1 mb-1">
                    Popular Languages
                  </div>
                  {popularLanguages.map((language) => (
                    <button
                      key={language.code}
                      onClick={() => handleSelect(language.code)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md hover:bg-muted transition-colors text-left ${
                        value === language.code ? 'bg-primary/10 text-primary' : 'text-foreground'
                      }`}
                    >
                      <span className="text-xl">{language.flag}</span>
                      <span className="font-medium">{language.name}</span>
                    </button>
                  ))}
                </div>
                
                <div className="border-t border-border"></div>
              </>
            )}

            {/* All Languages */}
            <div className="p-2">
              {!searchQuery && (
                <div className="text-xs font-medium text-muted-foreground px-2 py-1 mb-1">
                  All Languages
                </div>
              )}
              {filteredLanguages.map((language) => (
                <button
                  key={language.code}
                  onClick={() => handleSelect(language.code)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md hover:bg-muted transition-colors text-left ${
                    value === language.code ? 'bg-primary/10 text-primary' : 'text-foreground'
                  }`}
                >
                  <span className="text-xl">{language.flag}</span>
                  <span className="font-medium">{language.name}</span>
                </button>
              ))}
              
              {filteredLanguages.length === 0 && searchQuery && (
                <div className="px-3 py-4 text-center text-muted-foreground text-sm">
                  No languages found matching "{searchQuery}"
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

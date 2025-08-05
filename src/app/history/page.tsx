'use client'

import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Trash2, Search, Clock, Zap, Copy, Check } from 'lucide-react'
import { toast } from 'sonner'

interface TranslationHistoryItem {
  id: string
  source_text: string
  translated_text: string
  source_language: string
  target_language: string
  model_used: string
  tokens_used: number
  cost_credits: number
  created_at: string
}

interface PaginationInfo {
  page: number
  limit: number
  total: number
  totalPages: number
}

export default function TranslationHistoryPage() {
  const { user } = useAuth()
  const [history, setHistory] = useState<TranslationHistoryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [pagination, setPagination] = useState<PaginationInfo>({
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0
  })
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const fetchHistory = useCallback(async (page = 1, search = '') => {
    if (!user?.id) return

    try {
      setLoading(true)
      const params = new URLSearchParams({
        userId: user.id,
        page: page.toString(),
        limit: '20',
        ...(search && { search })
      })

      const response = await fetch(`/api/translation-history?${params}`)
      const result = await response.json()

      if (result.success) {
        setHistory(result.data.history)
        setPagination(result.data.pagination)
      } else {
        if (response.status === 403) {
          toast.error('Translation history is only available for paid plans')
        } else {
          toast.error(result.error || 'Failed to load translation history')
        }
      }
    } catch (error) {
      console.error('Error fetching history:', error)
      toast.error('Failed to load translation history')
    } finally {
      setLoading(false)
    }
  }, [user?.id])

  const handleSearch = useCallback(() => {
    setCurrentPage(1)
    fetchHistory(1, searchTerm)
  }, [fetchHistory, searchTerm])

  const handleDelete = useCallback(async (historyId: string) => {
    if (!user?.id) return

    try {
      const response = await fetch(`/api/translation-history?userId=${user.id}&historyId=${historyId}`, {
        method: 'DELETE'
      })

      const result = await response.json()

      if (result.success) {
        toast.success('Translation deleted successfully')
        fetchHistory(currentPage, searchTerm)
      } else {
        toast.error(result.error || 'Failed to delete translation')
      }
    } catch (error) {
      console.error('Error deleting history:', error)
      toast.error('Failed to delete translation')
    }
  }, [user?.id, fetchHistory, currentPage, searchTerm])

  const copyToClipboard = useCallback(async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(id)
      toast.success('Copied to clipboard')
      setTimeout(() => setCopiedId(null), 2000)
    } catch (error) {
      toast.error('Failed to copy to clipboard')
    }
  }, [])

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString()
  }

  const getLanguageName = (code: string) => {
    const languages: Record<string, string> = {
      en: 'English',
      es: 'Spanish',
      fr: 'French',
      de: 'German',
      it: 'Italian',
      pt: 'Portuguese',
      ru: 'Russian',
      ja: 'Japanese',
      ko: 'Korean',
      zh: 'Chinese',
      ar: 'Arabic',
      hi: 'Hindi'
    }
    return languages[code] || code.toUpperCase()
  }

  useEffect(() => {
    if (user?.id) {
      fetchHistory()
    }
  }, [user?.id, fetchHistory])

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Please sign in to view your translation history</h1>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Translation History</h1>
        <p className="text-muted-foreground">
          View and manage your past translations. Available for paid plans only.
        </p>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="flex gap-2">
          <Input
            placeholder="Search translations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            className="flex-1"
          />
          <Button onClick={handleSearch} variant="outline">
            <Search className="h-4 w-4 mr-2" />
            Search
          </Button>
        </div>
      </div>

      {/* History List */}
      {loading ? (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-muted-foreground">Loading translation history...</p>
        </div>
      ) : history.length === 0 ? (
        <div className="text-center py-8">
          <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No translation history found</h3>
          <p className="text-muted-foreground">
            {searchTerm ? 'No translations match your search.' : 'Start translating to see your history here.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {history.map((item) => (
            <Card key={item.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">
                      {getLanguageName(item.source_language)} → {getLanguageName(item.target_language)}
                    </Badge>
                    <Badge variant="secondary">{item.model_used}</Badge>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Zap className="h-3 w-3" />
                    {item.cost_credits} credits
                    <Clock className="h-3 w-3 ml-2" />
                    {formatDate(item.created_at)}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-medium text-muted-foreground">Source Text</h4>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => copyToClipboard(item.source_text, `source-${item.id}`)}
                      >
                        {copiedId === `source-${item.id}` ? (
                          <Check className="h-3 w-3" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </Button>
                    </div>
                    <p className="text-sm bg-muted p-3 rounded-md whitespace-pre-wrap">
                      {item.source_text}
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-medium text-muted-foreground">Translation</h4>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => copyToClipboard(item.translated_text, `translation-${item.id}`)}
                      >
                        {copiedId === `translation-${item.id}` ? (
                          <Check className="h-3 w-3" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </Button>
                    </div>
                    <p className="text-sm bg-primary/5 p-3 rounded-md whitespace-pre-wrap">
                      {item.translated_text}
                    </p>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <div className="text-xs text-muted-foreground">
                      {item.tokens_used} tokens used
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(item.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-3 w-3 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-8">
          <Button
            variant="outline"
            onClick={() => {
              const newPage = currentPage - 1
              setCurrentPage(newPage)
              fetchHistory(newPage, searchTerm)
            }}
            disabled={currentPage === 1}
          >
            Previous
          </Button>
          <span className="text-sm text-muted-foreground">
            Page {pagination.page} of {pagination.totalPages} ({pagination.total} total)
          </span>
          <Button
            variant="outline"
            onClick={() => {
              const newPage = currentPage + 1
              setCurrentPage(newPage)
              fetchHistory(newPage, searchTerm)
            }}
            disabled={currentPage === pagination.totalPages}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  )
}

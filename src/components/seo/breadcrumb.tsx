import Link from 'next/link'
import { ChevronRight, Home } from 'lucide-react'
import { generateBreadcrumbStructuredData } from '@/lib/seo'
import Script from 'next/script'

interface BreadcrumbItem {
  name: string
  href: string
}

interface BreadcrumbProps {
  items: BreadcrumbItem[]
  className?: string
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  // 添加首页到面包屑
  const allItems = [
    { name: 'Home', href: '/' },
    ...items,
  ]

  // 生成结构化数据
  const structuredData = generateBreadcrumbStructuredData(
    allItems.map(item => ({
      name: item.name,
      url: `https://aitranslate.cv${item.href}`,
    }))
  )

  return (
    <>
      {/* 面包屑结构化数据 */}
      <Script
        id="breadcrumb-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      {/* 面包屑导航 */}
      <nav 
        aria-label="Breadcrumb" 
        className={className}
      >
        <ol className="flex items-center space-x-2 text-sm text-muted-foreground">
          {allItems.map((item, index) => (
            <li key={item.href} className="flex items-center">
              {index > 0 && (
                <ChevronRight className="h-4 w-4 mx-2" aria-hidden="true" />
              )}
              
              {index === allItems.length - 1 ? (
                // 当前页面，不是链接
                <span 
                  className="text-foreground font-medium"
                  aria-current="page"
                >
                  {index === 0 && <Home className="h-4 w-4 mr-1 inline" aria-hidden="true" />}
                  {item.name}
                </span>
              ) : (
                // 链接到其他页面
                <Link 
                  href={item.href}
                  className="hover:text-primary transition-colors"
                >
                  {index === 0 && <Home className="h-4 w-4 mr-1 inline" aria-hidden="true" />}
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  )
}

// 预定义的面包屑配置
export const breadcrumbConfigs = {
  pricing: [{ name: 'Pricing', href: '/pricing' }],
  models: [{ name: 'AI Models', href: '/models' }],
  about: [{ name: 'About', href: '/about' }],
  support: [{ name: 'Support', href: '/support' }],
  account: [{ name: 'Account', href: '/account' }],
  history: [
    { name: 'Account', href: '/account' },
    { name: 'History', href: '/history' },
  ],
  privacy: [{ name: 'Privacy Policy', href: '/privacy' }],
  terms: [{ name: 'Terms of Service', href: '/terms' }],
} as const

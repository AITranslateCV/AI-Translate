import { config } from '@/lib/config'

export function GET() {
  const robotsTxt = `User-agent: *
Allow: /

# 允许搜索引擎访问的页面
Allow: /
Allow: /pricing
Allow: /models
Allow: /about
Allow: /support
Allow: /privacy
Allow: /terms

# 禁止访问的页面
Disallow: /api/
Disallow: /account
Disallow: /history
Disallow: /auth/
Disallow: /subscription/
Disallow: /test-google-auth

# 站点地图位置
Sitemap: ${config.appUrl}/sitemap.xml

# 爬取延迟（可选）
Crawl-delay: 1`

  return new Response(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain',
    },
  })
}

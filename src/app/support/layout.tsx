import { generateMetadata as generateSEOMetadata, seoConfigs } from '@/lib/seo'

export const metadata = generateSEOMetadata(seoConfigs.support)

export default function SupportLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

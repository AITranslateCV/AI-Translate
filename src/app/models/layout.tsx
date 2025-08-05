import { generateMetadata as generateSEOMetadata, seoConfigs } from '@/lib/seo'

export const metadata = generateSEOMetadata(seoConfigs.models)

export default function ModelsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

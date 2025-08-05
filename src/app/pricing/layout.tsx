import { generateMetadata as generateSEOMetadata, seoConfigs } from '@/lib/seo'

export const metadata = generateSEOMetadata(seoConfigs.pricing)

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

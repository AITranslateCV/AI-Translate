import { TranslationInterface } from '@/components/translation/translation-interface'
import { SupabaseTest } from '@/components/debug/supabase-test'
import { generateMetadata as generateSEOMetadata, seoConfigs, generateStructuredData } from '@/lib/seo'
import Script from 'next/script'

export const metadata = generateSEOMetadata(seoConfigs.home)

export default function HomePage() {
  const websiteStructuredData = generateStructuredData('website')
  const organizationStructuredData = generateStructuredData('organization')
  const serviceStructuredData = generateStructuredData('service')

  return (
    <>
      {/* 结构化数据 */}
      <Script
        id="website-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteStructuredData),
        }}
      />
      <Script
        id="organization-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationStructuredData),
        }}
      />
      <Script
        id="service-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceStructuredData),
        }}
      />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Professional AI Translation
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experience high-quality translations powered by advanced AI models.
              Balance accuracy with natural language fluency for professional results.
            </p>
          </div>
          <TranslationInterface />
        </div>

        {/* Debug component - only shows in development */}
        <SupabaseTest />
      </div>
    </>
  )
}

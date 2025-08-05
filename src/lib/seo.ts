import { Metadata } from 'next'
import { config } from './config'

// SEO配置工具
export interface SEOConfig {
  title: string
  description: string
  keywords?: readonly string[]
  canonical?: string
  openGraph?: {
    title?: string
    description?: string
    type?: 'website' | 'article'
    images?: readonly string[]
  }
  twitter?: {
    title?: string
    description?: string
  }
}

// 生成页面metadata
export function generateMetadata(seoConfig: SEOConfig): Metadata {
  const baseUrl = config.appUrl
  const siteName = config.companyName
  
  return {
    title: seoConfig.title,
    description: seoConfig.description,
    keywords: seoConfig.keywords ? [...seoConfig.keywords] : undefined,
    authors: [{ name: siteName }],
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      title: seoConfig.openGraph?.title || seoConfig.title,
      description: seoConfig.openGraph?.description || seoConfig.description,
      url: seoConfig.canonical || baseUrl,
      siteName,
      locale: 'en_US',
      type: seoConfig.openGraph?.type || 'website',
      images: seoConfig.openGraph?.images ? [...seoConfig.openGraph.images] : [`${baseUrl}/og-image.png`],
    },
    twitter: {
      card: 'summary_large_image',
      title: seoConfig.twitter?.title || seoConfig.title,
      description: seoConfig.twitter?.description || seoConfig.description,
      images: [`${baseUrl}/og-image.png`],
    },
    alternates: {
      canonical: seoConfig.canonical || baseUrl,
    },
  }
}

// 页面SEO配置
export const seoConfigs: Record<string, SEOConfig> = {
  home: {
    title: 'AI Translate CV - Professional AI Translation Services',
    description: 'High-quality AI-powered translation with multiple language models. Balance accuracy and natural fluency for professional translations. Support for 50+ languages.',
    keywords: ['AI translation', 'professional translation', 'language translation', 'multilingual', 'OpenAI', 'Claude', 'Gemini'],
    canonical: config.appUrl,
  },
  
  pricing: {
    title: 'Pricing Plans - AI Translate CV',
    description: 'Choose the perfect AI translation plan for your needs. From free tier to enterprise solutions with premium AI models. Transparent pricing, no hidden fees.',
    keywords: ['AI translation pricing', 'translation plans', 'subscription', 'credits', 'premium AI models'],
    canonical: `${config.appUrl}/pricing`,
  },
  
  models: {
    title: 'AI Models - Advanced Translation Technology',
    description: 'Explore our premium AI translation models including GPT-4, Claude Sonnet, and Gemini Pro. Compare features, pricing, and capabilities.',
    keywords: ['AI models', 'GPT-4 translation', 'Claude translation', 'Gemini translation', 'OpenRouter'],
    canonical: `${config.appUrl}/models`,
  },
  
  about: {
    title: 'About Us - AI Translate CV',
    description: 'Learn about our mission to democratize global communication through advanced AI translation technology. Professional, secure, and accurate translations.',
    keywords: ['about AI translate', 'company mission', 'AI translation technology', 'professional translation'],
    canonical: `${config.appUrl}/about`,
  },
  
  account: {
    title: 'Account Dashboard - AI Translate CV',
    description: 'Manage your AI translation account, view usage statistics, upgrade plans, and access translation history.',
    keywords: ['account dashboard', 'translation history', 'subscription management', 'usage statistics'],
    canonical: `${config.appUrl}/account`,
  },
  
  history: {
    title: 'Translation History - AI Translate CV',
    description: 'Access your complete translation history with search and filtering capabilities. Available for premium subscribers.',
    keywords: ['translation history', 'past translations', 'search translations', 'premium features'],
    canonical: `${config.appUrl}/history`,
  },
  
  support: {
    title: 'Customer Support - AI Translate CV',
    description: 'Get help with AI translation services. FAQ, contact information, and comprehensive support for all your translation needs.',
    keywords: ['customer support', 'translation help', 'FAQ', 'contact support', 'technical assistance'],
    canonical: `${config.appUrl}/support`,
  },
  
  privacy: {
    title: 'Privacy Policy - AI Translate CV',
    description: 'Our commitment to protecting your privacy and data security. Learn how we handle your translations and personal information.',
    keywords: ['privacy policy', 'data protection', 'GDPR compliance', 'translation privacy'],
    canonical: `${config.appUrl}/privacy`,
  },
  
  terms: {
    title: 'Terms of Service - AI Translate CV',
    description: 'Terms and conditions for using our AI translation services. User agreements, subscription terms, and service policies.',
    keywords: ['terms of service', 'user agreement', 'subscription terms', 'service conditions'],
    canonical: `${config.appUrl}/terms`,
  },
}

// 结构化数据生成器
export function generateStructuredData(type: 'website' | 'organization' | 'service' | 'faq', data?: any) {
  const baseUrl = config.appUrl
  const companyName = config.companyName
  const supportEmail = config.supportEmail
  
  switch (type) {
    case 'website':
      return {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: companyName,
        url: baseUrl,
        description: 'Professional AI-powered translation services with multiple language models',
        potentialAction: {
          '@type': 'SearchAction',
          target: `${baseUrl}/search?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      }
    
    case 'organization':
      return {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: companyName,
        url: baseUrl,
        logo: `${baseUrl}/logo.png`,
        contactPoint: {
          '@type': 'ContactPoint',
          email: supportEmail,
          contactType: 'customer service',
          availableLanguage: ['English'],
        },
        sameAs: [
          // 添加社交媒体链接
        ],
      }
    
    case 'service':
      return {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'AI Translation Services',
        provider: {
          '@type': 'Organization',
          name: companyName,
          url: baseUrl,
        },
        description: 'Professional AI-powered translation services using advanced language models',
        serviceType: 'Translation Services',
        areaServed: 'Worldwide',
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Translation Plans',
          itemListElement: [
            {
              '@type': 'Offer',
              name: 'Free Plan',
              price: '0',
              priceCurrency: 'USD',
              description: '100 translation credits monthly',
            },
            {
              '@type': 'Offer',
              name: 'Starter Plan',
              price: '9.99',
              priceCurrency: 'USD',
              description: '10,000 translation credits monthly',
            },
            {
              '@type': 'Offer',
              name: 'Pro Plan',
              price: '19.99',
              priceCurrency: 'USD',
              description: '25,000 translation credits monthly',
            },
          ],
        },
      }
    
    case 'faq':
      return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: data?.questions?.map((q: any) => ({
          '@type': 'Question',
          name: q.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: q.answer,
          },
        })) || [],
      }
    
    default:
      return null
  }
}

// 面包屑导航结构化数据
export function generateBreadcrumbStructuredData(breadcrumbs: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  }
}

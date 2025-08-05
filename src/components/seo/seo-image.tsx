import Image, { ImageProps } from 'next/image'
import { cn } from '@/lib/utils'

interface SEOImageProps extends Omit<ImageProps, 'alt'> {
  alt: string // 强制要求alt属性
  title?: string
  loading?: 'lazy' | 'eager'
}

export function SEOImage({ 
  alt, 
  title, 
  className, 
  loading = 'lazy',
  ...props 
}: SEOImageProps) {
  return (
    <Image
      {...props}
      alt={alt}
      title={title || alt}
      loading={loading}
      className={cn(className)}
      // 添加SEO友好的属性
      sizes={props.sizes || '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'}
    />
  )
}

// 专门用于logo的组件
export function LogoImage({ 
  className, 
  ...props 
}: Omit<SEOImageProps, 'alt'>) {
  return (
    <SEOImage
      {...props}
      alt="AI Translate CV Logo - Professional AI Translation Services"
      title="AI Translate CV - Professional AI Translation Services"
      className={cn('h-auto w-auto', className)}
      loading="eager" // Logo应该立即加载
    />
  )
}

// 用于功能图标的组件
export function FeatureIcon({ 
  feature, 
  className, 
  ...props 
}: Omit<SEOImageProps, 'alt'> & { feature: string }) {
  return (
    <SEOImage
      {...props}
      alt={`${feature} feature icon`}
      title={`${feature} feature`}
      className={cn('h-6 w-6', className)}
    />
  )
}

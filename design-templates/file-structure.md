# 图片文件组织结构

## 📁 public/ 目录结构
```
public/
├── favicon.ico                 # 主favicon (16x16, 32x32, 48x48)
├── favicon-16x16.png          # 16x16 PNG版本
├── favicon-32x32.png          # 32x32 PNG版本
├── apple-touch-icon.png       # 180x180 苹果设备图标
├── android-chrome-192x192.png # 192x192 安卓图标
├── android-chrome-512x512.png # 512x512 安卓图标
├── logo.png                   # 主logo (512x512)
├── logo-white.png             # 白色版本logo
├── og-image.png               # Open Graph图片 (1200x630)
├── og-image-twitter.png       # Twitter卡片图片 (1200x675)
└── manifest.json              # PWA配置文件
```

## 🎯 各文件用途

### favicon.ico
- 浏览器标签页图标
- 书签图标
- 包含多个尺寸：16x16, 32x32, 48x48

### logo.png (512x512)
- 网站主logo
- 高分辨率显示
- 透明背景

### og-image.png (1200x630)
- Facebook分享图片
- LinkedIn分享图片
- 其他社交媒体预览

### apple-touch-icon.png (180x180)
- iOS设备主屏幕图标
- iPad图标
- 苹果设备书签图标

### android-chrome-*.png
- 安卓设备图标
- PWA应用图标
- Google Play商店图标

## 📋 制作检查清单

### ✅ OG图片检查
- [ ] 尺寸：1200x630px
- [ ] 格式：PNG
- [ ] 文件大小：< 1MB
- [ ] 文字清晰可读
- [ ] 品牌元素突出
- [ ] 在不同设备上预览

### ✅ Logo检查
- [ ] 尺寸：512x512px
- [ ] 格式：PNG
- [ ] 透明背景
- [ ] 在不同背景上测试
- [ ] 缩放到小尺寸仍清晰
- [ ] 黑白版本可读

### ✅ Favicon检查
- [ ] 包含多个尺寸
- [ ] 16x16px下仍可识别
- [ ] 在不同浏览器测试
- [ ] 在深色/浅色主题下测试

## 🔧 技术实现

### HTML头部配置
```html
<!-- Favicon -->
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">

<!-- Open Graph -->
<meta property="og:image" content="/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">

<!-- Twitter -->
<meta name="twitter:image" content="/og-image.png">
<meta name="twitter:card" content="summary_large_image">
```

### Next.js配置
```javascript
// next.config.js
module.exports = {
  images: {
    formats: ['image/webp', 'image/avif'],
  },
}
```

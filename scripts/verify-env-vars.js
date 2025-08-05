#!/usr/bin/env node

// Load environment variables from .env.local
require('dotenv').config({ path: '.env.local' })

console.log('🔍 **环境变量验证脚本**')
console.log('')

// 检查必需的环境变量
const requiredEnvVars = [
  'NEXT_PUBLIC_SUPABASE_URL',
  'NEXT_PUBLIC_SUPABASE_ANON_KEY',
  'OPENROUTER_API_KEY',
  'SUPABASE_SERVICE_ROLE_KEY'
]

const optionalEnvVars = [
  'NEXT_PUBLIC_GOOGLE_CLIENT_ID',
  'GOOGLE_CLIENT_SECRET'
]

console.log('📋 **必需环境变量检查**')
console.log('')

let allRequiredPresent = true
let hasIssues = false

requiredEnvVars.forEach(envVar => {
  const value = process.env[envVar]
  if (value) {
    console.log(`✅ ${envVar}: 已配置`)
    
    // 检查值的格式
    if (envVar.includes('SUPABASE_URL')) {
      if (!value.startsWith('https://') || !value.includes('.supabase.co')) {
        console.log(`   ⚠️  警告: URL格式可能不正确`)
        hasIssues = true
      }
    }
    
    if (envVar.includes('KEY')) {
      if (value.length < 20) {
        console.log(`   ⚠️  警告: 密钥长度可能不正确`)
        hasIssues = true
      }
    }
    
    // 检查是否有多余的引号或空格
    if (value.startsWith('"') && value.endsWith('"')) {
      console.log(`   ⚠️  警告: 值包含引号，可能导致问题`)
      hasIssues = true
    }
    
    if (value.startsWith(' ') || value.endsWith(' ')) {
      console.log(`   ⚠️  警告: 值包含前后空格`)
      hasIssues = true
    }
    
  } else {
    console.log(`❌ ${envVar}: 未配置`)
    allRequiredPresent = false
  }
})

console.log('')
console.log('📋 **可选环境变量检查**')
console.log('')

optionalEnvVars.forEach(envVar => {
  const value = process.env[envVar]
  if (value) {
    console.log(`✅ ${envVar}: 已配置`)
  } else {
    console.log(`⚪ ${envVar}: 未配置 (可选)`)
  }
})

console.log('')
console.log('🔧 **Vercel部署检查清单**')
console.log('')

console.log('### **1. 环境变量配置**')
console.log('```')
console.log('□ 在Vercel Dashboard中配置所有必需的环境变量')
console.log('□ 确保变量名称完全匹配（区分大小写）')
console.log('□ 确保值没有多余的引号或空格')
console.log('□ 设置环境为"All Environments"或包含"Production"')
console.log('```')
console.log('')

console.log('### **2. 部署配置**')
console.log('```')
console.log('□ 推送代码到GitHub触发自动部署')
console.log('□ 或在Vercel中手动点击"Redeploy"')
console.log('□ 选择"Clear cache and redeploy"清除缓存')
console.log('□ 等待部署完成（通常需要1-3分钟）')
console.log('```')
console.log('')

console.log('### **3. 验证步骤**')
console.log('```')
console.log('□ 检查Vercel部署日志是否有错误')
console.log('□ 访问部署的URL测试功能')
console.log('□ 检查浏览器控制台是否有环境变量错误')
console.log('□ 测试Supabase连接是否正常')
console.log('```')
console.log('')

console.log('🚨 **常见问题和解决方案**')
console.log('')

console.log('### **问题1: 环境变量未生效**')
console.log('```')
console.log('原因: 修改环境变量后未重新部署')
console.log('解决: 在Vercel中点击"Redeploy"或推送新commit')
console.log('```')
console.log('')

console.log('### **问题2: 值格式错误**')
console.log('```')
console.log('原因: 环境变量值包含引号或空格')
console.log('解决: 移除多余的引号和空格')
console.log('例如: "https://example.com" → https://example.com')
console.log('```')
console.log('')

console.log('### **问题3: 变量名称错误**')
console.log('```')
console.log('原因: Vercel中的变量名与代码中不匹配')
console.log('解决: 确保变量名完全一致（区分大小写）')
console.log('```')
console.log('')

console.log('### **问题4: 环境作用域错误**')
console.log('```')
console.log('原因: 环境变量只设置了Development环境')
console.log('解决: 设置为"All Environments"或添加Production')
console.log('```')
console.log('')

console.log('💡 **推荐的Vercel环境变量配置**')
console.log('')

console.log('```')
console.log('变量名: NEXT_PUBLIC_SUPABASE_URL')
console.log('值: https://your-project-ref.supabase.co')
console.log('环境: All Environments')
console.log('')
console.log('变量名: NEXT_PUBLIC_SUPABASE_ANON_KEY')
console.log('值: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...')
console.log('环境: All Environments')
console.log('')
console.log('变量名: OPENROUTER_API_KEY')
console.log('值: sk-or-v1-...')
console.log('环境: All Environments')
console.log('')
console.log('变量名: SUPABASE_SERVICE_ROLE_KEY')
console.log('值: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...')
console.log('环境: All Environments')
console.log('```')
console.log('')

console.log('🔍 **调试步骤**')
console.log('')

console.log('1. **检查Vercel部署日志**')
console.log('   • 在Vercel Dashboard中查看最新部署的日志')
console.log('   • 查找环境变量相关的错误信息')
console.log('')

console.log('2. **测试本地环境**')
console.log('   • 确保本地 .env.local 文件配置正确')
console.log('   • 运行 npm run build 确保本地构建成功')
console.log('')

console.log('3. **验证Supabase连接**')
console.log('   • 在浏览器控制台检查网络请求')
console.log('   • 确保Supabase URL和密钥正确')
console.log('')

console.log('4. **检查代码中的环境变量使用**')
console.log('   • 确保所有环境变量都有 NEXT_PUBLIC_ 前缀（客户端使用）')
console.log('   • 服务端API路由可以使用没有前缀的变量')
console.log('')

// 总结
console.log('📊 **检查结果总结**')
console.log('')

if (allRequiredPresent && !hasIssues) {
  console.log('✅ **所有环境变量配置正确**')
  console.log('   如果Vercel部署仍有问题，请检查部署日志')
} else if (!allRequiredPresent) {
  console.log('❌ **缺少必需的环境变量**')
  console.log('   请在Vercel中配置所有必需的环境变量')
} else if (hasIssues) {
  console.log('⚠️  **环境变量配置有潜在问题**')
  console.log('   请检查上述警告并修正格式问题')
}

console.log('')
console.log('🎯 **下一步行动**')
console.log('')

if (!allRequiredPresent) {
  console.log('1. 在Vercel Dashboard中配置缺少的环境变量')
  console.log('2. 确保所有变量设置为"All Environments"')
  console.log('3. 点击"Redeploy"重新部署')
} else {
  console.log('1. 检查Vercel部署日志中的具体错误信息')
  console.log('2. 验证环境变量值的格式是否正确')
  console.log('3. 尝试清除缓存并重新部署')
}

console.log('')
console.log('🎊 **环境变量验证完成！** 🎊')

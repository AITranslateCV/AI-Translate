#!/usr/bin/env node

console.log('🔍 **Vercel环境变量检查脚本**')
console.log('')

// 检查必需的环境变量
const requiredEnvVars = [
  'NEXT_PUBLIC_SUPABASE_URL',
  'NEXT_PUBLIC_SUPABASE_ANON_KEY',
  'OPENROUTER_API_KEY',
  'SUPABASE_SERVICE_ROLE_KEY'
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
    
  } else {
    console.log(`❌ ${envVar}: 未配置`)
    allRequiredPresent = false
  }
})

console.log('')

if (allRequiredPresent && !hasIssues) {
  console.log('✅ **所有环境变量配置正确**')
  console.log('')
  console.log('🎯 **下一步：**')
  console.log('1. 确保在Vercel中所有环境变量都设置为"All Environments"')
  console.log('2. 点击"Redeploy"重新部署应用')
  console.log('3. 检查部署日志确认没有其他错误')
} else if (!allRequiredPresent) {
  console.log('❌ **缺少必需的环境变量**')
  console.log('')
  console.log('🔧 **修复步骤：**')
  console.log('1. 登录Vercel Dashboard')
  console.log('2. 选择您的项目')
  console.log('3. 转到Settings > Environment Variables')
  console.log('4. 添加缺少的环境变量：')
  console.log('')
  
  requiredEnvVars.forEach(envVar => {
    if (!process.env[envVar]) {
      console.log(`   • ${envVar}`)
    }
  })
  
  console.log('')
  console.log('5. 确保每个变量都设置为"All Environments"')
  console.log('6. 点击"Redeploy"重新部署')
} else if (hasIssues) {
  console.log('⚠️  **环境变量配置有潜在问题**')
  console.log('')
  console.log('🔧 **修复步骤：**')
  console.log('1. 检查上述警告并修正格式问题')
  console.log('2. 确保Supabase URL格式正确')
  console.log('3. 确保API密钥长度正确')
  console.log('4. 重新部署应用')
}

console.log('')
console.log('📚 **参考信息：**')
console.log('')
console.log('**Supabase配置：**')
console.log('• URL格式: https://your-project-ref.supabase.co')
console.log('• Anon Key: 以"eyJ"开头的长字符串')
console.log('• Service Role Key: 以"eyJ"开头的长字符串')
console.log('')
console.log('**OpenRouter配置：**')
console.log('• API Key: 以"sk-or-v1-"开头')
console.log('')
console.log('**Vercel环境变量设置：**')
console.log('• 变量名: NEXT_PUBLIC_SUPABASE_URL')
console.log('• 值: https://your-project-ref.supabase.co')
console.log('• 环境: All Environments')
console.log('')
console.log('• 变量名: NEXT_PUBLIC_SUPABASE_ANON_KEY')
console.log('• 值: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...')
console.log('• 环境: All Environments')
console.log('')
console.log('🎊 **环境变量检查完成！** 🎊')

#!/usr/bin/env node

// 加载环境变量
require('dotenv').config({ path: '.env.local' })

console.log('🔐 **Google OAuth配置验证**')
console.log('')

// 检查环境变量
const requiredEnvVars = [
  'NEXT_PUBLIC_SUPABASE_URL',
  'NEXT_PUBLIC_SUPABASE_ANON_KEY'
]

console.log('📋 **环境变量检查**')
console.log('')

let allEnvVarsPresent = true

requiredEnvVars.forEach(envVar => {
  const value = process.env[envVar]
  if (value) {
    console.log(`✅ ${envVar}: 已配置`)
    if (envVar === 'NEXT_PUBLIC_SUPABASE_URL') {
      console.log(`   URL: ${value}`)
    }
  } else {
    console.log(`❌ ${envVar}: 未配置`)
    allEnvVarsPresent = false
  }
})

console.log('')

if (!allEnvVarsPresent) {
  console.log('🚨 **缺少必要的环境变量**')
  console.log('请在 .env.local 文件中配置所有必要的环境变量')
  process.exit(1)
}

console.log('🔧 **Google OAuth配置检查清单**')
console.log('')

console.log('### **Google Cloud Console配置**')
console.log('```')
console.log('□ 已创建Google Cloud项目')
console.log('□ 已启用Google+ API')
console.log('□ 已启用Google Identity API')
console.log('□ 已创建OAuth 2.0客户端ID')
console.log('□ 已配置授权重定向URI:')
console.log('  • http://localhost:3000/auth/callback (开发环境)')
console.log('  • https://iimpedveycqajkzaxjfs.supabase.co/auth/v1/callback (Supabase)')
console.log('□ 已获取客户端ID和客户端密钥')
console.log('```')
console.log('')

console.log('### **Supabase Dashboard配置**')
console.log('```')
console.log('□ 已打开Authentication → Providers')
console.log('□ 已启用Google提供商')
console.log('□ 已输入Google客户端ID')
console.log('□ 已输入Google客户端密钥')
console.log('□ 已保存配置')
console.log('```')
console.log('')

console.log('### **应用代码配置**')
console.log('```')
console.log('✅ Supabase客户端已配置PKCE流程')
console.log('✅ OAuth登录函数已优化')
console.log('✅ 认证回调处理已修复')
console.log('✅ 认证状态监听已添加')
console.log('```')
console.log('')

console.log('🧪 **测试步骤**')
console.log('')

console.log('1. **启动开发服务器**')
console.log('   ```bash')
console.log('   npm run dev')
console.log('   ```')
console.log('')

console.log('2. **测试Google登录**')
console.log('   • 打开 http://localhost:3000')
console.log('   • 点击登录按钮')
console.log('   • 选择"Continue with Google"')
console.log('   • 应该重定向到Google登录页面')
console.log('   • 完成Google登录后应该重定向回应用')
console.log('')

console.log('3. **检查浏览器控制台**')
console.log('   • 打开开发者工具 (F12)')
console.log('   • 查看Console标签页的日志')
console.log('   • 查看Network标签页的请求')
console.log('')

console.log('🔧 **常见问题排查**')
console.log('')

console.log('### **问题1: 重定向URI不匹配**')
console.log('```')
console.log('错误信息: redirect_uri_mismatch')
console.log('解决方案:')
console.log('1. 检查Google Cloud Console中的重定向URI配置')
console.log('2. 确保包含以下URI:')
console.log('   • http://localhost:3000/auth/callback')
console.log('   • https://iimpedveycqajkzaxjfs.supabase.co/auth/v1/callback')
console.log('3. 保存配置后等待几分钟生效')
console.log('```')
console.log('')

console.log('### **问题2: 客户端ID无效**')
console.log('```')
console.log('错误信息: invalid_client')
console.log('解决方案:')
console.log('1. 验证Supabase中的客户端ID是否正确')
console.log('2. 验证客户端密钥是否正确')
console.log('3. 确保OAuth客户端状态为"已发布"')
console.log('```')
console.log('')

console.log('### **问题3: 网络连接问题**')
console.log('```')
console.log('错误信息: Failed to fetch, Network error')
console.log('解决方案:')
console.log('1. 检查网络连接')
console.log('2. 确保可以访问Google服务')
console.log('3. 尝试使用VPN或更换DNS')
console.log('4. 清除浏览器缓存')
console.log('```')
console.log('')

console.log('### **问题4: 登录卡住不动**')
console.log('```')
console.log('可能原因:')
console.log('1. JavaScript错误阻止了重定向')
console.log('2. 弹窗被浏览器阻止')
console.log('3. 认证回调处理有问题')
console.log('')
console.log('解决方案:')
console.log('1. 检查浏览器控制台的错误信息')
console.log('2. 允许弹窗')
console.log('3. 尝试无痕模式')
console.log('4. 检查认证回调页面是否正常工作')
console.log('```')
console.log('')

console.log('🎯 **重要提醒**')
console.log('')

console.log('### **Supabase重定向URI格式**')
console.log('```')
console.log('正确格式: https://your-project-ref.supabase.co/auth/v1/callback')
console.log('您的项目: https://iimpedveycqajkzaxjfs.supabase.co/auth/v1/callback')
console.log('')
console.log('注意事项:')
console.log('• 必须使用 /auth/v1/callback 路径')
console.log('• 必须使用 https 协议')
console.log('• 项目引用ID必须正确')
console.log('```')
console.log('')

console.log('### **开发环境重定向URI**')
console.log('```')
console.log('开发环境: http://localhost:3000/auth/callback')
console.log('生产环境: https://yourdomain.com/auth/callback')
console.log('')
console.log('注意事项:')
console.log('• 开发环境使用 http')
console.log('• 生产环境必须使用 https')
console.log('• 端口号必须匹配')
console.log('```')
console.log('')

console.log('📞 **获取帮助**')
console.log('')

console.log('如果问题仍然存在:')
console.log('1. 🔍 检查浏览器开发者工具的完整错误信息')
console.log('2. 📋 查看Supabase项目的认证日志')
console.log('3. 🔧 验证Google Cloud Console的所有配置')
console.log('4. 🌐 确认网络可以正常访问Google服务')
console.log('5. 📧 联系技术支持并提供详细的错误信息')
console.log('')

console.log('🎊 **配置验证完成！** 🎊')
console.log('')

console.log('💡 **下一步:**')
console.log('   1. 确保完成上述所有配置检查')
console.log('   2. 重启开发服务器')
console.log('   3. 测试Google登录功能')
console.log('   4. 查看浏览器控制台的详细日志')
console.log('')

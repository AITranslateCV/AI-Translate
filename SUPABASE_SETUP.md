# Supabase 设置指南

本指南将帮助您为 AI Translate CV 项目设置 Supabase 数据库和认证。

## 1. 创建 Supabase 项目

1. 访问 [Supabase](https://supabase.com/)
2. 点击 "Start your project"
3. 使用 GitHub 账户登录
4. 创建新组织（如果需要）
5. 点击 "New Project"
6. 填写项目信息：
   - **Name**: `ai-translate-cv`
   - **Database Password**: 生成强密码并保存
   - **Region**: 选择离您最近的区域
7. 点击 "Create new project"

## 2. 获取项目配置

项目创建完成后，在项目仪表板中：

1. 转到 **Settings** > **API**
2. 复制以下信息：
   - **Project URL** (NEXT_PUBLIC_SUPABASE_URL)
   - **anon public** key (NEXT_PUBLIC_SUPABASE_ANON_KEY)
   - **service_role** key (SUPABASE_SERVICE_ROLE_KEY)

## 3. 设置环境变量

在您的 `.env.local` 文件中添加：

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
```

## 4. 运行数据库迁移

1. 在 Supabase 仪表板中，转到 **SQL Editor**
2. 点击 "New query"
3. 复制 `supabase-schema.sql` 文件的内容
4. 粘贴到 SQL 编辑器中
5. 点击 "Run" 执行脚本

这将创建以下表：
- `users` - 用户配置文件
- `translations` - 翻译历史
- `usage_logs` - 使用情况跟踪
- `subscriptions` - 订阅管理

## 5. 配置认证提供商

### 启用邮箱/密码认证

1. 转到 **Authentication** > **Settings**
2. 在 "Auth Providers" 部分，确保 "Email" 已启用

### 配置 Google OAuth（可选）

1. 在 **Authentication** > **Settings** > **Auth Providers**
2. 启用 "Google"
3. 添加您的 Google OAuth 凭据：
   - **Client ID**: 从 Google Cloud Console 获取
   - **Client Secret**: 从 Google Cloud Console 获取

### 配置 GitHub OAuth（可选）

1. 在 **Authentication** > **Settings** > **Auth Providers**
2. 启用 "GitHub"
3. 添加您的 GitHub OAuth 凭据：
   - **Client ID**: 从 GitHub Developer Settings 获取
   - **Client Secret**: 从 GitHub Developer Settings 获取

## 6. 设置重定向 URL

在 **Authentication** > **Settings** > **URL Configuration**：

1. **Site URL**: `http://localhost:3000` (开发环境)
2. **Redirect URLs**: 添加以下 URL：
   - `http://localhost:3000/auth/callback`
   - `https://yourdomain.com/auth/callback` (生产环境)

## 7. 配置邮件模板（可选）

在 **Authentication** > **Settings** > **Email Templates**：

自定义以下邮件模板：
- **Confirm signup**
- **Reset password**
- **Magic link**

## 8. 设置行级安全 (RLS)

数据库迁移脚本已经设置了 RLS 策略，但您可以在 **Authentication** > **Policies** 中查看和修改：

- 用户只能访问自己的数据
- Service role 可以管理所有数据（用于 webhooks）

## 9. 测试连接

运行您的 Next.js 应用：

```bash
npm run dev
```

尝试以下功能：
1. 用户注册
2. 用户登录
3. 社交登录（如果已配置）
4. 翻译功能（应该创建用户配置文件）

## 10. 生产环境配置

### 更新环境变量

在生产环境中，更新以下变量：

```env
NEXT_PUBLIC_SUPABASE_URL=your_production_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_production_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_production_service_role_key
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

### 更新重定向 URL

在 Supabase 仪表板中添加生产环境的重定向 URL。

### 设置 Webhook 端点

为 Creem.io 集成，确保以下端点可访问：
- `https://yourdomain.com/api/webhooks/creem`

## 11. 监控和维护

### 设置定时任务

考虑设置定时任务来：
1. 重置每日使用计数
2. 清理旧的翻译记录
3. 更新订阅状态

### 监控使用情况

在 Supabase 仪表板中监控：
- 数据库使用情况
- API 请求数量
- 认证活动

## 故障排除

### 常见问题

1. **认证失败**
   - 检查环境变量是否正确
   - 确认重定向 URL 配置正确

2. **数据库连接错误**
   - 验证 Service Role Key
   - 检查 RLS 策略

3. **OAuth 提供商问题**
   - 确认 OAuth 应用配置
   - 检查回调 URL 设置

### 调试技巧

1. 使用 Supabase 仪表板的 **Logs** 查看实时日志
2. 在浏览器开发者工具中检查网络请求
3. 查看 Next.js 控制台输出

## 安全最佳实践

1. **永远不要**在客户端代码中暴露 Service Role Key
2. 定期轮换 API 密钥
3. 监控异常的 API 使用情况
4. 使用 HTTPS 在生产环境中
5. 定期备份数据库

## 支持资源

- [Supabase 文档](https://supabase.com/docs)
- [Supabase Auth 指南](https://supabase.com/docs/guides/auth)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)
- [Supabase 社区](https://github.com/supabase/supabase/discussions)

---

完成这些步骤后，您的 AI Translate CV 应用将拥有完整的用户认证和数据库功能！

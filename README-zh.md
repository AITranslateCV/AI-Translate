# AI Translate CV - 专业AI翻译平台

一个专业的AI驱动翻译网站，支持多种语言模型和分层访问系统。

## 🚀 功能特色

- **多模型翻译**：支持免费和付费AI模型
- **专业界面**：使用Next.js和Tailwind CSS构建的简洁直观界面
- **语言支持**：支持50+种语言，智能语言检测
- **分层访问**：免费、高级和按使用付费的订阅模式
- **增强结果**：置信度评分、替代翻译和文化说明
- **实时翻译**：快速、响应式的翻译体验

## 🛠 技术栈

- **框架**：Next.js 14+ with App Router
- **语言**：TypeScript
- **样式**：Tailwind CSS with shadcn/ui 组件
- **AI集成**：OpenRouter.ai API
- **认证**：Supabase Auth（计划中）
- **数据库**：Supabase PostgreSQL（计划中）
- **支付**：Creem.io 订阅管理
- **部署**：Vercel/Cloudflare Pages

## 📦 安装说明

1. **克隆仓库**
   ```bash
   git clone <repository-url>
   cd aitranslate.cv
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **设置环境变量**
   ```bash
   cp .env.example .env.local
   ```
   
   编辑 `.env.local` 并添加您的API密钥：
   ```env
   OPENROUTER_API_KEY=your_openrouter_api_key_here
   CREEM_API_KEY=your_creem_api_key_here
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **运行开发服务器**
   ```bash
   npm run dev
   ```

5. **打开浏览器**
   访问 [http://localhost:3000](http://localhost:3000)

## 🔧 可用脚本

- `npm run dev` - 启动开发服务器
- `npm run build` - 构建生产版本
- `npm run start` - 启动生产服务器
- `npm run lint` - 运行ESLint
- `npm run type-check` - 运行TypeScript类型检查

## 🏗 项目结构

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API路由
│   │   ├── translate/     # 翻译端点
│   │   ├── subscription/  # 订阅管理
│   │   └── webhooks/      # Webhook处理
│   ├── subscription/      # 订阅页面
│   ├── globals.css        # 全局样式
│   ├── layout.tsx         # 根布局
│   └── page.tsx           # 首页
├── components/            # React组件
│   ├── auth/             # 认证组件
│   ├── layout/           # 布局组件
│   ├── subscription/     # 订阅组件
│   ├── translation/      # 翻译相关组件
│   └── ui/               # 通用UI组件
├── lib/                  # 工具库
│   ├── creem.ts          # Creem.io集成
│   ├── languages.ts      # 语言定义
│   ├── openrouter.ts     # OpenRouter API集成
│   └── supabase.ts       # Supabase配置
├── types/                # TypeScript类型定义
└── hooks/                # 自定义React Hooks
```

## 🤖 支持的模型

### 免费层
- **Gemini 2.5 Flash Lite** - 免费轻量级模型，满足基本翻译需求

### 付费层
- **GPT-4o** - 最先进的准确性
- **Claude 3.5 Sonnet** - 高级推理能力
- **Gemini 2.5 Pro** - 专业级翻译
- **Llama 3.3 70B** - 大规模高质量翻译

## 🌍 支持的语言

50+种语言包括：
- 中文（简体和繁体）、英语、西班牙语、法语、德语
- 意大利语、葡萄牙语、俄语、日语、韩语
- 阿拉伯语、印地语、泰语、越南语
- 以及更多...

## 💳 订阅计划

### 基础版 - $9.99/月
- 访问高级AI模型
- 每月1,000次翻译
- 翻译历史记录
- 基础支持

### 专业版 - $19.99/月 ⭐ 推荐
- 基础版所有功能
- 无限翻译
- 优先支持
- 高级翻译选项
- API访问
- 自定义模型选择

### 企业版 - $49.99/月
- 专业版所有功能
- 专属支持
- 自定义集成
- 团队管理
- 高级分析
- SLA保证

## 🔮 开发路线图

### 第一阶段：基础功能 ✅
- [x] Next.js项目设置
- [x] Tailwind CSS配置
- [x] 基础UI组件
- [x] OpenRouter.ai集成
- [x] 翻译界面

### 第二阶段：功能优化 ✅
- [x] 模型配置优化
- [x] 增强翻译结果显示
- [x] Creem.io支付集成
- [x] 访问控制和弹窗

### 第三阶段：核心功能（进行中）
- [ ] 用户认证系统
- [ ] 数据库集成
- [ ] 使用跟踪
- [ ] 翻译历史

### 第四阶段：高级功能
- [ ] 订阅管理
- [ ] 高级分析
- [ ] 第三方API集成
- [ ] 移动应用

### 第五阶段：增强功能
- [ ] 文件翻译
- [ ] 批量翻译
- [ ] 高级自定义
- [ ] 多语言UI支持

## 🔑 API密钥设置

### OpenRouter.ai
1. 访问 [OpenRouter.ai](https://openrouter.ai/)
2. 创建账户并获取API密钥
3. 添加到您的 `.env.local` 文件

### Creem.io（订阅管理）
1. 访问 [Creem.io](https://www.creem.io/)
2. 创建账户并设置产品
3. 获取API密钥和Webhook密钥
4. 添加到您的 `.env.local` 文件

### Supabase（用户认证和数据库）
1. 访问 [Supabase](https://supabase.com/)
2. 创建新项目
3. 获取项目URL、匿名密钥和服务角色密钥
4. 运行 `supabase-schema.sql` 设置数据库表
5. 配置认证提供商（邮箱、Google、GitHub）
6. 添加配置到您的 `.env.local` 文件

详细设置指南请参考：[SUPABASE_SETUP.md](./SUPABASE_SETUP.md)

## 📊 成功指标

### 技术KPI
- 翻译准确率
- API响应时间 < 2秒
- 99.9% 正常运行时间
- 用户会话持续时间

### 业务KPI
- 用户转化率（免费到付费）
- 月度经常性收入
- 日活跃用户
- 客户获取成本

## 🛡 合规性

### Creem.io合规要求
- 遵循 [AI包装器合规性](https://docs.creem.io/faq/account-reviews/ai-wrapper-compliance)
- 通过 [账户审核](https://docs.creem.io/faq/account-reviews/account-reviews)
- 确保透明的定价和服务条款
- 提供清晰的退款政策

## 🔒 风险缓解

### 技术风险
- **API速率限制**：实施队列和备用模型
- **成本超支**：使用限制和监控
- **性能**：缓存和优化
- **安全**：定期审计和更新

### 业务风险
- **竞争**：专注于独特功能和用户体验
- **市场变化**：灵活的架构便于调整
- **监管**：GDPR合规和数据保护

## 📝 许可证

本项目采用ISC许可证。

## 🤝 贡献

欢迎贡献！请随时提交Pull Request。

## 📞 支持

如需支持，请联系 [support@aitranslate.cv] 或在仓库中创建issue。

## 🌟 特别说明

- 网站默认语言为英文，面向全球用户
- 支持多种文化背景的翻译需求
- 注重翻译的准确性和自然流畅度
- 提供专业级的翻译分析和建议

---

*本文档为AI Translate CV项目的中文说明，将随着开发进展持续更新。*

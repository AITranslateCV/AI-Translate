# Creem.io 设置指南 - AI Translate CV

## 🚀 快速设置步骤

### 1. 登录 Creem 控制台
访问 [www.creem.io](https://www.creem.io) 并登录您的测试账户。

### 2. 创建产品

#### Starter Plan (入门计划)
```json
{
  "id": "starter_monthly",
  "name": "Starter Plan",
  "description": "Credit-based access to premium AI models for individual users",
  "type": "subscription",
  "amount": 999,
  "currency": "USD",
  "interval": "month",
  "features": [
    "10,000 translation credits per month",
    "Access to premium AI models",
    "Translation history (30 days)",
    "Email support",
    "Credits roll over for 3 months"
  ]
}
```

#### Pro Plan (专业计划) - 推荐
```json
{
  "id": "pro_monthly",
  "name": "Pro Plan",
  "description": "Enhanced credits with advanced features for professionals",
  "type": "subscription",
  "amount": 1999,
  "currency": "USD",
  "interval": "month",
  "popular": true,
  "features": [
    "25,000 translation credits per month",
    "All premium AI models",
    "Priority email support",
    "Advanced translation options",
    "API access",
    "Credits roll over for 6 months"
  ]
}
```

#### Enterprise Plan (企业计划)
```json
{
  "id": "enterprise_monthly",
  "name": "Enterprise Plan",
  "description": "Maximum credits for teams and businesses",
  "type": "subscription",
  "amount": 4999,
  "currency": "USD",
  "interval": "month",
  "features": [
    "75,000 translation credits per month",
    "All premium AI models",
    "Dedicated support",
    "Team management",
    "Credits never expire"
  ]
}
```

### 3. 配置 Webhook

**Webhook URL:** `https://your-domain.com/api/webhooks/creem`

**监听事件:**
- `subscription.created`
- `subscription.updated` 
- `subscription.cancelled`
- `payment.succeeded`
- `payment.failed`
- `customer.created`

### 4. 环境变量配置

在您的 `.env.local` 文件中添加：

```env
# Creem Configuration
CREEM_API_KEY=your_test_api_key_here
CREEM_WEBHOOK_SECRET=your_webhook_secret_here
CREEM_BASE_URL=https://api.creem.io/v1
```

### 5. 测试流程

#### 5.1 测试用户注册
1. 访问您的应用主页
2. 点击 "Get Started" 或 "Sign In"
3. 注册新账户
4. 验证邮箱

#### 5.2 测试订阅流程
1. 登录后点击付费模型
2. 选择订阅计划
3. 使用测试信用卡信息：
   - 卡号: `4242424242424242`
   - 过期日期: `12/34`
   - CVC: `123`
   - 邮编: `12345`

#### 5.3 验证 Webhook
1. 完成支付后检查控制台日志
2. 确认用户订阅状态更新
3. 验证积分分配正确

### 6. 积分系统映射

| 计划 | 月度积分 | 滚动期限 | 价格 |
|------|----------|----------|------|
| Starter | 10,000 | 3个月 | $9.99 |
| Pro | 25,000 | 6个月 | $19.99 |
| Enterprise | 75,000 | 永不过期 | $49.99 |

### 7. 积分消耗规则

| 翻译类型 | 基础积分 | 高级模型倍数 |
|----------|----------|--------------|
| 简单文本 (< 100字) | 10-30 | 2x |
| 中等文本 (100-500字) | 30-100 | 2-3x |
| 长文本 (500-2000字) | 100-500 | 3-5x |
| 文档翻译 | 200-1000 | 3-5x |

### 8. 故障排除

#### 常见问题：

**Q: Webhook 返回 404 错误**
A: 确保您的应用已部署且 webhook URL 可访问

**Q: 支付成功但用户状态未更新**
A: 检查 webhook 处理逻辑和数据库连接

**Q: 积分未正确分配**
A: 验证 `getCreditsForTier()` 函数的产品 ID 映射

#### 调试命令：
```bash
# 检查 webhook 日志
curl -X POST https://your-domain.com/api/webhooks/creem \
  -H "Content-Type: application/json" \
  -d '{"type": "subscription.created", "data": {...}}'

# 测试数据库连接
npm run db:test

# 验证环境变量
npm run env:check
```

### 9. 生产环境部署

1. 更新环境变量为生产密钥
2. 配置生产 webhook URL
3. 测试完整支付流程
4. 监控错误日志和性能

### 10. 监控和分析

建议监控的指标：
- 订阅转化率
- 积分使用模式
- 用户留存率
- 支付失败率
- API 响应时间

---

## 📞 支持

如果遇到问题，请检查：
1. Creem 控制台的事件日志
2. 应用的服务器日志
3. 数据库连接状态
4. 环境变量配置

测试愉快！🎉

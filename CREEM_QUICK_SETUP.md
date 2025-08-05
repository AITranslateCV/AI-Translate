# 🚀 Creem 快速设置 - AI Translate CV

## 📋 复制粘贴清单

### 1️⃣ 产品创建 (按顺序添加)

#### Starter Plan
```
ID: starter_monthly
名称: Starter Plan  
价格: $9.99/月
描述: Credit-based access to premium AI models for individual users
```

#### Pro Plan (标记为热门)
```
ID: pro_monthly
名称: Pro Plan
价格: $19.99/月
描述: Enhanced credits with advanced features for professionals
标记: ⭐ Popular
```

#### Enterprise Plan  
```
ID: enterprise_monthly
名称: Enterprise Plan
价格: $49.99/月
描述: Maximum credits for teams and businesses with enterprise features
```

### 2️⃣ Webhook 设置

```
URL: https://your-domain.com/api/webhooks/creem
事件: subscription.created, subscription.updated, subscription.cancelled, payment.succeeded, payment.failed, customer.created
```

### 3️⃣ 测试信用卡

```
卡号: 4242424242424242
过期: 12/34
CVC: 123
```

### 4️⃣ 环境变量

```env
CREEM_API_KEY=your_test_key
CREEM_WEBHOOK_SECRET=your_webhook_secret  
CREEM_BASE_URL=https://api.creem.io/v1
```

## ✅ 验证步骤

1. ✅ 产品 ID 匹配: `starter_monthly`, `pro_monthly`, `enterprise_monthly`
2. ✅ Webhook 接收测试事件
3. ✅ 用户注册 → 选择计划 → 支付 → 积分分配
4. ✅ 检查数据库用户状态更新

## 🎯 积分分配验证

- Starter: 10,000 积分
- Pro: 25,000 积分  
- Enterprise: 75,000 积分

## 📞 测试完成后

1. 检查用户 `subscription_tier` = 'premium'
2. 检查 `credits_remaining` 正确分配
3. 测试付费模型访问权限
4. 验证积分消耗机制

---
**准备就绪！开始测试支付流程吧！** 🎉

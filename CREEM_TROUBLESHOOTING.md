# 🔧 Creem 集成故障排除指南

## 🚨 **当前问题**
测试显示：**"No products found in your Creem dashboard"**

## 🔍 **可能的原因**

### 1. **环境不匹配**
- 您可能在**生产环境**创建了产品，但我们在**测试环境**查找
- Creem 有两个独立的环境：`production` 和 `test`

### 2. **产品未正确创建**
- 产品可能没有保存成功
- 产品可能处于草稿状态

### 3. **API 密钥权限**
- API 密钥可能没有读取产品的权限
- 可能使用了错误的 API 密钥

## ✅ **解决步骤**

### 步骤 1: 检查 Creem 环境
1. 登录 [Creem 控制台](https://creem.io/dashboard)
2. 查看右上角或设置中的**环境切换器**
3. 确认您在 **Test Mode** 还是 **Production Mode**

### 步骤 2: 验证产品创建
在正确的环境中创建以下产品：

```
产品 1:
- Product ID: starter_monthly
- Name: Starter Plan
- Price: $9.99
- Billing: Monthly
- Status: Active/Published

产品 2:
- Product ID: pro_monthly
- Name: Pro Plan
- Price: $19.99
- Billing: Monthly
- Status: Active/Published

产品 3:
- Product ID: enterprise_monthly
- Name: Enterprise Plan
- Price: $49.99
- Billing: Monthly
- Status: Active/Published
```

### 步骤 3: 检查 API 密钥
1. 在 Creem 控制台中找到 **API Keys** 页面
2. 确认您使用的密钥：`creem_test_3F1VKP55opADLosGHEo9YM`
3. 检查密钥权限是否包括：
   - ✅ Read Products
   - ✅ Create Checkout Sessions
   - ✅ Read Customers

### 步骤 4: 环境配置测试

#### 测试生产环境
如果产品在生产环境，修改测试脚本：

```javascript
const creem = new Creem({
  serverIdx: 0, // 0 = production, 1 = test
})
```

#### 测试不同的 API 密钥
如果您有生产环境的 API 密钥，请尝试使用它。

## 🧪 **快速测试方法**

### 方法 1: 手动验证
1. 在 Creem 控制台中查看产品列表
2. 复制确切的 Product ID
3. 在我们的测试脚本中使用该 ID

### 方法 2: 创建测试产品
在 Creem 控制台中：
1. 创建一个简单的测试产品
2. Product ID: `test_product`
3. 运行我们的测试脚本验证

### 方法 3: 检查 Creem 文档
访问 [Creem API 文档](https://docs.creem.io/api-reference/introduction) 确认：
- API 端点是否正确
- 认证方式是否正确
- 产品创建流程

## 📞 **联系支持**

如果以上步骤都无法解决问题：

1. **Creem 支持**：support@creem.io
2. **Discord 社区**：https://discord.gg/q3GKZs92Av
3. **提供以下信息**：
   - API 密钥（前几位）
   - 环境（test/production）
   - 错误消息截图
   - 产品创建截图

## 🎯 **下一步行动**

1. ✅ **立即检查**：登录 Creem 控制台，确认环境和产品
2. ✅ **验证 API 密钥**：确保权限正确
3. ✅ **重新测试**：运行 `node scripts/simple-creem-test.js`
4. ✅ **报告结果**：告诉我您在控制台中看到了什么

---

**一旦产品正确创建并在正确环境中，我们的集成就会立即工作！** 🚀

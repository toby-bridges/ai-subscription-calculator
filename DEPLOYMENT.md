# 部署指南

## 📦 项目已准备就绪！

你的AI订阅计算器项目已经创建完成，所有代码已提交到本地Git仓库。

## 🚀 部署到Vercel（推荐）

### 步骤 1: 推送到GitHub

1. 在GitHub创建新仓库：
   - 访问 https://github.com/new
   - 仓库名称：`ai-subscription-calculator`
   - 选择 **Public** 或 **Private**
   - ⚠️ **不要**勾选 "Initialize with README"
   - 点击 "Create repository"

2. 复制仓库地址，然后在终端运行：

```bash
cd "/Users/liyanxin/Desktop/AI salary/ai-subscription-calculator"

# 关联远程仓库（替换YOUR_USERNAME为你的GitHub用户名）
git remote add origin https://github.com/YOUR_USERNAME/ai-subscription-calculator.git

# 推送代码
git push -u origin main
```

### 步骤 2: 部署到Vercel

1. 访问 https://vercel.com 并登录（使用GitHub账号登录）

2. 点击 **"Add New..."** → **"Project"**

3. 从列表中选择 `ai-subscription-calculator` 仓库

4. 配置项目：
   - **Framework Preset**: Next.js（自动检测）
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`（自动填充）
   - **Output Directory**: `.next`（自动填充）
   - **Install Command**: `npm install`（自动填充）
   - ⚠️ **Environment Variables**: 留空（不需要）

5. 点击 **"Deploy"** 按钮

6. 等待2-3分钟，部署完成！

7. 你会获得一个域名：`https://your-project.vercel.app`

### 步骤 3: 后续更新

每次修改代码后：

```bash
git add .
git commit -m "Update: 描述你的修改"
git push
```

Vercel会自动检测推送并重新部署！

---

## 🖥️ 本地开发

### 启动开发服务器

```bash
cd "/Users/liyanxin/Desktop/AI salary/ai-subscription-calculator"
npm run dev
```

访问：http://localhost:3000

### 构建生产版本

```bash
npm run build
npm start
```

---

## ✅ 项目状态

- ✅ Next.js项目创建完成
- ✅ 所有组件实现完成
- ✅ 依赖安装完成
- ✅ 构建测试通过
- ✅ Git仓库初始化
- ✅ 初始提交完成
- ⏳ 等待推送到GitHub
- ⏳ 等待部署到Vercel

---

## 🎨 功能清单

✅ 实时计算每分钟/小时/天费用  
✅ USD/CNY货币切换  
✅ 4个预设AI服务（ChatGPT、Claude、Gemini、Midjourney）  
✅ 自定义金额输入  
✅ 趣味场景对比（刷抖音、开会、睡觉等）  
✅ 轻焦虑文案提示  
✅ 响应式设计（移动端+桌面端）  
✅ 流畅动画效果（Framer Motion）  
✅ 现代UI设计（Tailwind CSS + Heroicons）  

---

## 📝 注意事项

1. ⚠️ **无需环境变量**：这是纯前端项目，所有计算在浏览器完成
2. 🔒 **无需数据库**：不涉及用户数据存储
3. 🌐 **自动HTTPS**：Vercel自动提供SSL证书
4. 🚀 **自动部署**：每次push到main分支自动重新部署
5. 💸 **免费额度**：Vercel提供免费托管（个人项目足够）

---

## 🐛 常见问题

### Q: 部署后页面空白？
A: 检查浏览器控制台是否有错误，通常是因为JavaScript未正确加载。

### Q: 动画不流畅？
A: 确保Framer Motion已正确安装：`npm list framer-motion`

### Q: 如何修改预设服务？
A: 编辑 `lib/constants.ts` 文件中的 `PRESET_SERVICES` 数组

### Q: 如何添加更多货币？
A: 修改 `hooks/useCostCalculator.ts` 中的currency类型和组件逻辑

---

## 📞 需要帮助？

如果遇到问题：
1. 检查终端错误信息
2. 查看Vercel部署日志
3. 确认所有依赖已安装：`npm list`

祝你部署顺利！🎉

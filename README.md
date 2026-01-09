# AI订阅费用按分钟计算器

一个有趣且美观的MVP网页，将AI服务订阅费按每分钟、每小时、每天计算展示。

## 功能特性

- 🔥 实时计算AI订阅服务的每分钟/小时/天费用
- 💱 支持USD和CNY货币切换
- 🎨 预设4个主流AI服务（ChatGPT、Claude、Gemini、Midjourney）
- ✏️ 支持自定义输入任意月费金额
- 🎭 趣味场景对比（刷抖音、开会、睡觉等）
- 📱 完美适配移动端
- ✨ 流畅的动画效果

## 技术栈

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**
- **Heroicons**

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看效果。

## 部署到Vercel

1. 推送代码到GitHub
2. 在Vercel导入GitHub仓库
3. 自动部署完成

## 项目结构

```
├── app/
│   ├── components/      # React组件
│   ├── layout.tsx       # 根布局
│   ├── page.tsx         # 主页面
│   └── globals.css      # 全局样式
├── lib/
│   ├── constants.ts     # 预设服务数据
│   └── calculations.ts  # 计算逻辑
└── hooks/
    └── useCostCalculator.ts  # 状态管理
```

## License

MIT

# 🚀 快速部署指南

你的项目已经准备好部署到 Vercel 了！

## 📋 项目结构已配置

✅ Serverless API 函数（`api/analyze.js`, `api/health.js`）  
✅ 静态文件（`public/` 目录）  
✅ Vercel 配置（`vercel.json`）  
✅ PWA 支持（manifest, service worker）  
✅ 环境变量配置

## 🎯 最简单的部署方法

### 方法：使用 npx（无需安装 CLI）

在项目目录运行以下命令：

```bash
cd C:\Users\李峪锜\nutrition-tracker
npx vercel
```

### 详细步骤：

#### 1. 运行部署命令
```bash
npx vercel
```

#### 2. 首次使用会提示登录
- 选择登录方式（推荐 GitHub）
- 浏览器会自动打开
- 完成登录后返回终端

#### 3. 回答配置问题
```
? Set up and deploy "C:\Users\李峪锜\nutrition-tracker"? 
→ 输入 Y

? Which scope do you want to deploy to?
→ 选择你的账号（按回车）

? Link to existing project?
→ 输入 N

? What's your project's name?
→ 输入 nutrition-tracker（或按回车使用默认）

? In which directory is your code located?
→ 按回车（使用默认 ./）

? Want to modify these settings?
→ 输入 N
```

#### 4. 等待部署完成
会显示进度条，完成后会给你一个预览 URL，例如：
```
https://nutrition-tracker-xxx.vercel.app
```

#### 5. 配置 API 密钥
```bash
npx vercel env add ANTHROPIC_API_KEY
```

- 选择环境：按空格选择 `Production`，然后回车
- 粘贴你的 API 密钥：`sk-T9acZw81xM9sb8REcdrwR38YJYY9xrBSNg05fWyq6RBfWwlm`
- 按回车确认

#### 6. 生产环境部署
```bash
npx vercel --prod
```

完成！你会得到最终的生产环境 URL。

---

## 📱 在手机上安装

1. 在手机浏览器打开你的 Vercel URL
2. **Android**: 点击 ⋮ → "添加到主屏幕"
3. **iPhone**: 点击 📤 → "添加到主屏幕"

---

## 🔍 验证部署

访问以下 URL 检查：
- 主页：`https://你的域名.vercel.app`
- 健康检查：`https://你的域名.vercel.app/api/health`

---

## 💡 提示

- 每次修改代码后，运行 `npx vercel --prod` 重新部署
- 在 [vercel.com/dashboard](https://vercel.com/dashboard) 查看部署状态
- 可以绑定自定义域名（在 Vercel 项目设置中）

---

准备好了吗？运行 `npx vercel` 开始部署！

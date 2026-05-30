# 🚀 部署到 Vercel 指南

## 准备工作

你的项目已经配置好了，可以直接部署！

## 方法 1：使用 Vercel CLI（推荐）

### 第一步：安装 Vercel CLI

```bash
npm install -g vercel
```

### 第二步：登录 Vercel

```bash
vercel login
```

会打开浏览器，使用以下任一方式登录：
- GitHub 账号（推荐）
- GitLab 账号
- Bitbucket 账号
- 邮箱

### 第三步：部署

在项目目录运行：

```bash
cd C:\Users\李峪锜\nutrition-tracker
vercel
```

按照提示操作：
1. **Set up and deploy?** → 选择 `Y`
2. **Which scope?** → 选择你的账号
3. **Link to existing project?** → 选择 `N`
4. **What's your project's name?** → 输入 `nutrition-tracker` 或其他名称
5. **In which directory is your code located?** → 按回车（默认 `./`）
6. **Want to override the settings?** → 选择 `N`

### 第四步：配置环境变量

部署完成后，需要添加 API 密钥：

```bash
vercel env add ANTHROPIC_API_KEY
```

1. 选择环境：`Production`（按空格选择，回车确认）
2. 粘贴你的 API 密钥
3. 按回车确认

### 第五步：重新部署

添加环境变量后，需要重新部署：

```bash
vercel --prod
```

完成！你会得到一个 URL，例如：`https://nutrition-tracker-xxx.vercel.app`

---

## 方法 2：使用 GitHub + Vercel 网页（更简单）

### 第一步：创建 GitHub 仓库

1. 访问 [https://github.com/new](https://github.com/new)
2. 创建新仓库（可以是私有的）
3. 不要添加 README、.gitignore 或 license

### 第二步：推送代码到 GitHub

```bash
cd C:\Users\李峪锜\nutrition-tracker
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/你的用户名/nutrition-tracker.git
git push -u origin main
```

### 第三步：连接 Vercel

1. 访问 [https://vercel.com/new](https://vercel.com/new)
2. 使用 GitHub 登录
3. 点击 "Import Project"
4. 选择你刚创建的 `nutrition-tracker` 仓库
5. 点击 "Import"

### 第四步：配置环境变量

在 Vercel 项目设置页面：
1. 点击 "Settings" → "Environment Variables"
2. 添加变量：
   - **Name**: `ANTHROPIC_API_KEY`
   - **Value**: 你的 API 密钥
   - **Environment**: 选择 `Production`
3. 点击 "Save"

### 第五步：重新部署

1. 点击 "Deployments" 标签
2. 点击最新部署右侧的 "..." 菜单
3. 选择 "Redeploy"

完成！

---

## 📱 安装到手机

部署成功后：

1. **获取你的 URL**（例如：`https://nutrition-tracker-xxx.vercel.app`）
2. **在手机浏览器打开这个 URL**
3. **安装 APP**：
   - Android: 点击 ⋮ → "添加到主屏幕"
   - iPhone: 点击 📤 → "添加到主屏幕"

现在可以随时随地使用了！

---

## ✅ 优势

- ✅ **随时随地访问**（不需要电脑开机）
- ✅ **任何网络都能用**（不限于同一 WiFi）
- ✅ **自动 HTTPS**（安全加密）
- ✅ **全球 CDN**（访问速度快）
- ✅ **免费使用**（个人用量完全够）
- ✅ **自动更新**（修改代码后自动部署）

---

## 🔧 常见问题

### 1. 部署失败

检查：
- `vercel.json` 配置是否正确
- `api/` 和 `public/` 目录是否存在
- 依赖是否都在 `package.json` 中

### 2. API 调用失败

检查：
- 环境变量 `ANTHROPIC_API_KEY` 是否配置
- 是否重新部署（添加环境变量后需要重新部署）

### 3. 图标不显示

- 打开 `https://你的域名/icon.svg` 检查是否能访问
- 清除浏览器缓存重试

---

## 📊 监控使用情况

在 Vercel Dashboard 可以查看：
- 部署历史
- 函数调用次数
- 带宽使用量
- 错误日志

---

## 下一步

选择一个方法开始部署吧！推荐使用 **方法 1（Vercel CLI）**，更快更简单。

需要帮助吗？告诉我你遇到的问题！

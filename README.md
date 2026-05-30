# 鲜食记 - 智能营养管家

一个现代化的食物营养识别应用，通过拍照识别食物并分析营养成分，帮助你更好地管理饮食和身材。

## 功能特点

- 📸 **拍照识别** - 拍摄或上传食物照片，AI 自动识别
- 🔥 **营养分析** - 显示热量、蛋白质、碳水化合物、脂肪等营养成分
- 📊 **每日统计** - 实时追踪每日营养摄入情况
- 📝 **饮食记录** - 自动保存今日饮食历史
- 💡 **配餐建议** - 根据食物特点提供个性化配餐建议

## 设计特色

- **新鲜市场美学** - 温暖活力的橙色渐变，灵感来自新鲜食材
- **流动动画** - 圆环进度、快门效果、滑入动画等精心设计的交互
- **响应式设计** - 完美适配移动端和桌面端
- **中文界面** - 全中文界面，符合国内用户习惯

## 快速开始

### 1. 安装依赖

```bash
cd nutrition-tracker
npm install
```

### 2. 配置 API 密钥

复制 `.env.example` 文件并重命名为 `.env`：

```bash
cp .env.example .env
```

编辑 `.env` 文件，填入你的 Anthropic API 密钥：

```
ANTHROPIC_API_KEY=sk-ant-xxxxx
```

**获取 API 密钥**：访问 [https://console.anthropic.com/](https://console.anthropic.com/) 注册并获取 API 密钥。

### 3. 启动服务器

```bash
npm start
```

服务器将在 `http://localhost:3000` 启动。

### 4. 使用应用

在浏览器中打开 `http://localhost:3000`，即可开始使用：

1. 点击"拍照识别"或"从相册选择"上传食物照片
2. 等待 AI 分析（通常需要 3-5 秒）
3. 查看营养成分和配餐建议
4. 点击"添加到今日记录"保存到历史

## 技术栈

### 前端
- HTML5 + CSS3 + JavaScript
- CSS Grid + Flexbox 响应式布局
- LocalStorage 本地存储
- CSS Animations 动画效果

### 后端
- Node.js + Express
- Anthropic Claude API (Vision)
- CORS 跨域支持

## 项目结构

```
nutrition-tracker/
├── index.html          # 主页面
├── styles.css          # 样式文件
├── script.js           # 前端逻辑
├── server.js           # 后端服务器
├── package.json        # 依赖配置
├── .env.example        # 环境变量模板
├── .env                # 环境变量（需自行创建）
└── README.md           # 说明文档
```

## 自定义配置

在 `script.js` 顶部可以修改每日目标：

```javascript
const DAILY_CALORIE_TARGET = 2000;  // 每日热量目标（千卡）
const DAILY_PROTEIN_TARGET = 60;    // 每日蛋白质目标（克）
const DAILY_CARBS_TARGET = 250;     // 每日碳水目标（克）
const DAILY_FAT_TARGET = 65;        // 每日脂肪目标（克）
```

## API 使用说明

### 识别接口

**POST** `/api/analyze`

请求体：
```json
{
  "image": "data:image/jpeg;base64,..."
}
```

响应：
```json
{
  "name": "食物名称",
  "description": "简短描述",
  "calories": 245,
  "protein": 12.5,
  "carbs": 18.3,
  "fat": 14.2,
  "suggestion": "配餐建议"
}
```

### 健康检查

**GET** `/api/health`

响应：
```json
{
  "status": "ok",
  "apiKeyConfigured": true
}
```

## 常见问题

### 1. 服务器无法启动

确保已安装 Node.js（建议 v18 或更高版本）：
```bash
node --version
npm --version
```

### 2. API 调用失败

- 检查 `.env` 文件中的 API 密钥是否正确
- 确认 API 密钥有足够的额度
- 访问 `/api/health` 检查服务器状态

### 3. 图片识别不准确

- 确保照片清晰，光线充足
- 食物应占据画面主要部分
- 避免复杂背景干扰

### 4. 跨域问题

如果前端和后端分离部署，需要在 `server.js` 中配置 CORS：
```javascript
app.use(cors({
    origin: 'https://your-frontend-domain.com'
}));
```

## 开发模式

使用 nodemon 自动重启服务器：

```bash
npm run dev
```

## 部署建议

### 环境变量
生产环境中，通过环境变量设置 API 密钥，不要提交 `.env` 文件到版本控制。

### 安全建议
- 使用 HTTPS
- 添加请求频率限制
- 实现用户认证
- 限制图片大小（当前限制 50MB）

## 浏览器兼容性

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 许可证

MIT License

---

**提示**：首次使用需要配置 Anthropic API 密钥。如有问题，请查看常见问题部分或提交 Issue。

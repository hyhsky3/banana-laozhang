# Nano Banana Pro - AI 创意工坊

基于 Gemini 3 Pro Image Preview 的 AI 图像生成应用，支持文本生图、图生图和多图融合。

## ✨ 功能特点

- 🎨 **AI 图像生成**：使用先进的 Gemini 3 Pro 模型生成高质量图像
- 🖼️ **多种生成模式**：
  - 文本生图（Text-to-Image）
  - 图生图（Image-to-Image）
  - 多图融合（Multi-Image Fusion）
- ⚙️ **灵活配置**：
  - 多种分辨率选项（1K、2K、4K）
  - 多种宽高比（1:1、16:9、4:3、9:16、3:4）
- 🔒 **密码保护**：访问控制，保护您的应用
- 🎯 **精美界面**：现代化设计，流畅体验

## 🚀 快速开始

### 1. 环境准备

确保已安装 [Node.js](https://nodejs.org/) (推荐 v18+)

### 2. 克隆项目

\`\`\`bash
git clone https://github.com/hyhsky3/onebanana.git
cd onebanana
\`\`\`

### 3. 安装依赖

\`\`\`bash
npm install
\`\`\`

### 4. 配置环境变量

复制环境变量模板文件：

\`\`\`bash
cp .env.example .env.local
\`\`\`

编辑 \`.env.local\` 文件，填入您的配置：

\`\`\`env
# API Configuration
VITE_API_KEY=your_api_key_here
VITE_API_BASE_URL=https://api.laozhang.ai/v1beta/models/gemini-3-pro-image-preview:generateContent

# Password Protection
VITE_ACCESS_PASSWORD=your_password_here
\`\`\`

### 5. 启动开发服务器

\`\`\`bash
npm run dev
\`\`\`

应用将在 http://localhost:3000 启动。

## 📦 生产部署

### 构建生产版本

\`\`\`bash
npm run build
\`\`\`

构建文件将生成在 \`dist\` 目录。

### 预览生产版本

\`\`\`bash
npm run preview
\`\`\`

## 🛠️ 技术栈

- **框架**: React 18
- **构建工具**: Vite 6
- **样式**: Tailwind CSS 3
- **HTTP 客户端**: Axios
- **动画**: Framer Motion
- **图标**: Lucide React

## 📝 环境变量说明

| 变量名 | 说明 | 必填 |
|--------|------|------|
| \`VITE_API_KEY\` | 老张 API 密钥 | 是 |
| \`VITE_API_BASE_URL\` | API 基础地址 | 否 |
| \`VITE_ACCESS_PASSWORD\` | 应用访问密码 | 否 |

## 🔐 安全说明

- ⚠️ 请勿将 \`.env.local\` 文件提交到 Git 仓库
- ⚠️ API 密钥应妥善保管，避免泄露
- ⚠️ 生产环境部署时，请在部署平台配置环境变量

## 📄 许可证

MIT License

## 👥 贡献

欢迎提交 Issue 和 Pull Request！

---

**Nano Banana Pro** - Powered by Gemini 3 Pro Image Preview

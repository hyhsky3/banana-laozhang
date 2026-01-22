# 老张 API 调用说明

这份文档详细介绍了如何调用老张（api.laozhang.ai）提供的图像生成 API，以便您在其他 IDE 或环境中集成使用。

## 1. 基础信息

*   **API 接口地址 (Base URL)**: `https://api.laozhang.ai/v1beta/models/gemini-3-pro-image-preview:generateContent`
*   **请求方式**: `POST`
*   **认证方式**: `Bearer Token` (在 Header 中包含 `Authorization: Bearer <YOUR_API_KEY>`)
*   **Content-Type**: `application/json`

> [!IMPORTANT]
> 您的 API Key 请从老张平台获取，格式为 `sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`。请妥善保管，不要泄露。

---

## 2. 请求 Payload 结构

API 采用分块（Parts）结构，支持文本提示词和图像 base64 数据。

```json
{
  "contents": [
    {
      "parts": [
        { "text": "描述你想要生成的画面" },
        { 
          "inline_data": {
            "mime_type": "image/png",
            "data": "图片的Base64编码（不含 data:image/xxx;base64 前缀）"
          }
        }
      ]
    }
  ],
  "generationConfig": {
    "responseModalities": ["IMAGE"],
    "imageConfig": {
      "aspectRatio": "16:9",
      "imageSize": "1K"
    }
  }
}
```

### 参数说明：
*   **aspectRatio**: 可选。支持 `1:1`, `16:9`, `4:3`, `9:16`, `3:4`。
*   **imageSize**: 可选。支持 `1K`, `2K`, `4K`。
*   **parts**: 数组。可以混合文本和图像。
    *   **纯文本生图**: 仅传入 `{ "text": "..." }`。
    *   **图生图/多图融合**: 传入 `{ "text": "..." }` 和一个或多个 `{ "inline_data": { ... } }`。

---

## 3. 代码示例

### A. Curl (命令行)
```bash
curl https://api.laozhang.ai/v1beta/models/gemini-3-pro-image-preview:generateContent \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "contents": [{"parts": [{"text": "A tech-style digital banana"}]}],
    "generationConfig": {
      "responseModalities": ["IMAGE"],
      "imageConfig": {"aspectRatio": "1:1", "imageSize": "1K"}
    }
  }'
```

### B. Python (requests)
```python
import requests
import json

api_key = "YOUR_API_KEY"  # 替换为你的实际 API Key
url = "https://api.laozhang.ai/v1beta/models/gemini-3-pro-image-preview:generateContent"

headers = {
    "Authorization": f"Bearer {api_key}",
    "Content-Type": "application/json"
}

payload = {
    "contents": [{"parts": [{"text": "赛博朋克风格的香蕉"}]}],
    "generationConfig": {
        "responseModalities": ["IMAGE"],
        "imageConfig": {"aspectRatio": "16:9", "imageSize": "1K"}
    }
}

response = requests.post(url, headers=headers, data=json.dumps(payload))
data = response.json()

# 提取生成的图像 base64
image_base64 = data['candidates'][0]['content']['parts'][0]['inlineData']['data']
print("图像生成成功，Base64 已获取。")
```

### C. Node.js (axios)
```javascript
const axios = require('axios');

async function generateImage() {
  const url = 'https://api.laozhang.ai/v1beta/models/gemini-3-pro-image-preview:generateContent';
  const apiKey = 'YOUR_API_KEY';  // 替换为你的实际 API Key

  const payload = {
    contents: [{ parts: [{ text: "A futuristic city" }] }],
    generationConfig: {
      responseModalities: ["IMAGE"],
      imageConfig: { aspectRatio: "16:9", imageSize: "1K" }
    }
  };

  try {
    const response = await axios.post(url, payload, {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      }
    });
    const base64Image = response.data.candidates[0].content.parts.find(p => p.inlineData).inlineData.data;
    console.log("Success! Image data length:", base64Image.length);
  } catch (error) {
    console.error("Error calling API:", error.response?.data || error.message);
  }
}

generateImage();
```

---

## 4. 响应解析
成功请求后，API 会返回包含图像数据的 JSON。图像数据位于：
`data.candidates[0].content.parts[...].inlineData.data`
该数据为标准 Base64 格式，您可以直接将其用于 `<img>` 标签的 `src`。
⚠️ 部署注意事项
在 Netlify/Vercel/Cloudflare 等平台部署时，请记得在环境变量设置中添加：
变量名	值
VITE_API_KEY	你的实际 API 密钥
VITE_API_BASE_URL	https://api.laozhang.ai/v1beta/models/gemini-3-pro-image-preview:generateContent
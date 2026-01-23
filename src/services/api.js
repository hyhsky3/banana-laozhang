import axios from 'axios';

// API configuration from environment variables
const API_KEY = import.meta.env.VITE_API_KEY;
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.laozhang.ai/v1beta/models/gemini-3-pro-image-preview:generateContent';

/**
 * Generate image using Nano Banana 2 (Gemini-3-Pro-Image-Preview)
 * @param {string} prompt - The text prompt
 * @param {Array<{mimeType: string, data: string}>} images - Array of base64 images (no data:image/xxx;base64 prefix)
 * @param {Object} config - { aspectRatio: "16:9", imageSize: "4K" }
 */
export const generateImage = async (prompt, images = [], config = {}) => {
    const parts = [];

    // Add text prompt
    if (prompt) {
        parts.push({ text: prompt });
    }

    // Add image inputs for fusion/img2img
    images.forEach(img => {
        parts.push({
            inline_data: {
                mime_type: img.mimeType || 'image/png',
                data: img.data // Raw base64 string
            }
        });
    });

    const payload = {
        contents: [{ parts }],
        generationConfig: {
            responseModalities: ["IMAGE"],
            imageConfig: {
                aspectRatio: config.aspectRatio || "1:1",
                imageSize: config.imageSize || "1K"
            }
        }
    };

    try {
        const response = await axios.post(BASE_URL, payload, {
            headers: {
                'Authorization': `Bearer ${API_KEY}`,
                'Content-Type': 'application/json'
            }
        });

        // Parse response
        const candidate = response.data.candidates?.[0];
        if (!candidate) throw new Error("API 服务未返回结果");

        // Handle cases where content is blocked or empty (e.g. SAFETY)
        // 关键修复：防止因 content 为 null 导致的崩溃
        if (!candidate.content || !candidate.content.parts) {
            console.warn("API Candidate Issue:", candidate);
            if (candidate.finishReason === 'SAFETY') {
                throw new Error("生成的图像被安全过滤器拦截，请尝试修改提示词");
            }
            throw new Error(`生成失败: ${candidate.finishReason || '数据不完整'}`);
        }

        const imagePart = candidate.content.parts.find(p => p.inlineData);
        if (!imagePart) throw new Error("API 返回的数据中没有包含图像");

        return imagePart.inlineData.data; // Returns base64 string
    } catch (error) {
        console.error("API Error:", error);
        // 提取更友好的错误信息
        const message = error.response?.data?.error?.message || error.message || "请求失败";
        throw new Error(message);
    }
};

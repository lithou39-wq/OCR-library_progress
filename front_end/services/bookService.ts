import axios from 'axios';
import { recognizeBookInfo } from "./deepSeekService";
import { BookInfo } from "../types";
import imageCompression from 'browser-image-compression';

const api = axios.create({
  baseURL: 'http://localhost:8080', 
  headers: { 'Content-Type': 'application/json' }
});
//请求拦截器
api.interceptors.request.use(
  (config) => {
    // 1. 持久化本地存储token
    const token = localStorage.getItem('lib_token');
    
    // 2. 如果 Token 存在，就自动塞进 Header
    if (token) {
      // 注意：加上 'Bearer ' 是行业标准规范
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const bookService = {
  /**
   * 使用 AI 识别图书
   */
  recognize: async (base64Images: string[]): Promise<BookInfo> => {
    // 1. 定义压缩配置
    const options = {
      maxSizeMB: 0.3,          // 限制在 800KB 左右，兼顾清晰度与体积
      maxWidthOrHeight: 1024, // 缩放尺寸，足以让 AI 看清文字
      useWebWorker: true
    };

    try {
      // 2. 批量处理压缩
      // 这里的逻辑：Base64 -> File对象 -> 压缩 -> Base64
      const processedImages = await Promise.all(
        base64Images.map(async (base64) => {
          try {
          // 增加防御：如果 base64 根本不是有效的 dataUrl，直接跳过压缩
          if (!base64 || typeof base64 !== 'string' || !base64.includes(',')) {
             return base64; 
          }

          const file = await imageCompression.getFilefromDataUrl(base64, "temp.jpg");
          const compressedFile = await imageCompression(file, options);
          return await imageCompression.getDataUrlFromFile(compressedFile);
         } catch (e) {
          console.warn("单张压缩失败:", e);
          return base64; // 失败了就回退到原始 Base64
           }
        })
      );

      // 3. 将压缩后的数组传给你的 deepSeek 逻辑
      return await recognizeBookInfo(processedImages);
      
    } catch (error) {
      console.error("图片预处理失败:", error);
      // 如果处理失败，作为保底方案，尝试直接发送原图
      return await recognizeBookInfo(base64Images);
    }
  },
  // 获取deepseek API
  async getAPI() {
  try {
    const resp = await api.get('/deepseekApi');
    
    return resp.data || null; 
  } catch (error) {
    console.error("获取API配置失败:", error);
    return null;
  }
}

};

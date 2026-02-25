// 文件路径：src/services/RealDataService.ts

import { BookInfo } from "../types";
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/book', 
  headers: { 'Content-Type': 'application/json' }
});

// 添加图书
export const RealData = { 
  saveBook: async (book: BookInfo) => {
    console.log("🔥 这次绝对是新代码在跑！！");
    try {
      const response = await api.post('/add', book);
      // ... 剩下的逻辑
      return { success: response.data.code === 200, message: response.data.message };
    } catch (error) {
      return { success: false, message: "网络请求失败" };
    }
  },

  /**
   * 搜索图书
   */
  searchBooks: async (title: string): Promise<BookInfo[]> => {
    try {
      // 1. 发送对象 { title: "xxx" }
      const response = await api.post('/find', { title });
      
      // 2. response.data 拿到的就是 { success: true, data: [...], message: "..." }
      const result = response.data;
      
      return result.success ? result.data : [];
      
    } catch (error) {
      console.error("Search Book Error:", error);
      return [];
     }
    },
  
    //精确查找书籍
    findBook: async (title: string, author: string): Promise<BookInfo | null> => {
    try {
      const response = await api.post('/check', { title, author });
      
      // 打印出来看看，到底是 response.data.success 还是 response.success
      console.log("Debug - Response Data:", response.data);

      // 使用双重保险判断
      if (response.data && response.data.success === true && response.data.data !== null) {
        return response.data.data;
      }
      
      return null; 
    } catch (error) {
      console.error("Find Book Error:", error);
      return null;
    }
    },
  //更新数量
  updateStock: async (title: string, author: string, quantity: number): Promise<boolean> => {
    try {
      const response = await api.post('/updateQuantity', { title,author,quantity });
      return response.data.success;
    } catch (error) {
      console.error("Update Stock Error:", error);
    }
  }

};


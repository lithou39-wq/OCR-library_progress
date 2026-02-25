import axios from 'axios';
import { AuthResponse, APIResponse } from "../types";

// 统一使用这一个实例即可
const api = axios.create({
  baseURL: 'http://localhost:8080/user', // 对应后端 @RequestMapping("/user")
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

export const authService = {
  /**
   * 登录验证
   * 对接后端: @PostMapping("/verify")
   */
  // 登录逻辑：处理 ResponseEntity 纯文本
  async login(username: string, password: string): Promise<APIResponse<AuthResponse>> {
    try {
      // 1. 发送请求到后端
      // 注意：这里的路径要和你 Spring Boot Controller 里的 @PostMapping 一致
      const response = await api.post('/verify', { username, password });
      
      // 2. 提取后端返回的真实数据
      // 假设后端返回结构是：{ "token": "ey...", "message": "登录成功" }
      const { token } = response.data;

      // 💡 关键一步：将真实的 Token 存入本地
      if (token) {
        localStorage.setItem('lib_token', token);
      }

      return {
        code: 200,
        success: true,
        message: "登录成功",
        // 3. 将真实 token 和用户信息返回给组件
        data: { 
            token: token, 
            user: { username } 
        } as any 
      };

    } catch (error: any) {
      // 处理 401 或 500 等错误
      return {
        code: error.response?.status || 500,
        success: false,
        message: error.response?.data?.message || '账号或密码错误'
      };
    }
},

  /**
   * 注册
   * 对接后端: @PostMapping("/add")
   */
  // 注册逻辑：处理 ResponseMessage 对象
  async register(username: string, password: string): Promise<APIResponse<AuthResponse>> {
  try {
    const response = await api.post('/add', { username, password });
    
    // ✅ 直接返回后端给你的数据 (包含真实的 code: 400 和 message: "用户名已存在")
    return response.data; 

  } catch (error: any) {
    // 处理网络崩溃、超时或 500 错误
    console.error("请求失败:", error);
    return { 
      code: 500, 
      success: false, 
      message: error.response?.data?.message || '网络连接失败' 
    };
  }
},

  /**
   * 修改密码
   * 对接后端: @PostMapping("/update-password")
   */
  async changePassword(username: string, oldPassword: string, newPassword: string): Promise<APIResponse<AuthResponse>> {
    try {
      const response = await api.post('/update-password', { 
        username, 
        oldPassword, 
        newPassword 
      });
      return { code:200, success: true, message: response.data };
    } catch (error: any) {
      return { code:500, success: false, message: error.response?.data || '修改失败' };
    }
  },

  /**
   * 验证 SSH Key
   */
  async verifySSHKey(sshKey: string): Promise<boolean> {
  try {
    // 注意：这里直接传字符串 sshKey，不要加花括号
    // 并且指定 Content-Type 为文本，防止 Axios 自动加引号
    const response = await api.post('/checkKey', sshKey, {
      headers: { 'Content-Type': 'text/plain' }
    });
    return response.data.success;
  } catch (error) {
    console.error("网络错误", error);
    return false;
    }
  },

  /**
   * 重置密码 (针对忘记密码流程)
   */
  async resetPassword(username: string, newPassword: string): Promise<boolean> {
    try{
      const res = await api.post('/createpassword',{ username,newPassword });
      return res.data.success;
    }  catch(error){
      console.error("网络出错", error);
      return false;
    }
  }

};
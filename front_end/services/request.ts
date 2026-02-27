import axios from 'axios';

// 1. 创建实例
const api = axios.create({
  baseURL: 'http://localhost:8080', // 统一设置根路径
  headers: { 'Content-Type': 'application/json' }
});

// 2. 把你写的拦截器逻辑搬过来
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('lib_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 3. 核心：导出这个配置好的实例
export default api;
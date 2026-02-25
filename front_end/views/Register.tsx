
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';

const Register: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  
  try {
    const res = await authService.register(username, password);
    console.log("接口原始返回:", res);
    // 假设你的 service 已经处理过响应，直接返回了后端 data
    if (res.code === 200) {
      alert("注册成功！");
      navigate('/login');
    } else {
      // 这里会处理业务逻辑错误（如：400 用户名已存在）
      alert(res.message || "请求失败");
    }
  } catch (error) {
    // 这里处理网络错误、服务器崩溃或 Axios 抛出的异常
    console.error("注册请求发生异常:", error);
    alert("网络繁忙，请稍后再试");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="max-w-md mx-auto py-10 animate-fade-in">
      <h2 className="text-3xl font-black text-emerald-900 mb-6 text-center">创建新账号</h2>
      <form onSubmit={handleRegister} className="space-y-6">
        <input 
          type="text" required value={username} onChange={(e) => setUsername(e.target.value)}
          placeholder="设置账号" className="w-full bg-emerald-50/50 border-2 border-emerald-100 p-4 rounded-2xl outline-none focus:border-emerald-600 transition-all"
        />
        <input 
          type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
          placeholder="设置密码" className="w-full bg-emerald-50/50 border-2 border-emerald-100 p-4 rounded-2xl outline-none focus:border-emerald-600 transition-all"
        />
        <button className="w-full bg-emerald-800 text-white font-bold py-4 rounded-2xl shadow-lg hover:bg-emerald-900 transition-all">完成注册</button>
      </form>
      <button onClick={() => navigate('/login')} className="w-full mt-4 text-emerald-700 font-bold hover:underline">返回登录</button>
    </div>
  );
};

export default Register;

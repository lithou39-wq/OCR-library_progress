
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../services/authService';
import { useAuth } from '../context/AuthContext';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await authService.login(username, password);
    setLoading(false);
    if (res.success) {
      // Access the token from the data property as defined in the APIResponse interface.
      login(username, res.data?.token || 'dummy-token');
      navigate('/');
    } else {
      alert(res.message);
    }
  };

  return (
    <div className="w-full py-10 animate-fade-in relative">
      {/* 居中主体容器 */}
      <div className="max-w-md mx-auto">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-emerald-800 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl rotate-3">
            <i className="fas fa-shield-halved text-white text-3xl"></i>
          </div>
          <h2 className="text-3xl font-black text-emerald-900 mb-2">欢迎回来</h2>
          <p className="text-emerald-600/70">请输入管理员凭据以访问系统</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-emerald-800 ml-1">用户名</label>
            <input 
              type="text" required value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-emerald-50/50 border-2 border-emerald-100 p-4 rounded-2xl focus:border-emerald-600 outline-none transition-all"
              placeholder="账号名"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-emerald-800 ml-1">密码</label>
            <input 
              type="password" required value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-emerald-50/50 border-2 border-emerald-100 p-4 rounded-2xl focus:border-emerald-600 outline-none transition-all"
              placeholder="••••••••"
            />
          </div>
          
          <button 
            disabled={loading}
            type="submit"
            className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-4 rounded-2xl shadow-xl transition-all active:scale-95 disabled:opacity-50"
          >
            {loading ? <i className="fas fa-circle-notch fa-spin mr-2"></i> : null}
            立即登录
          </button>
        </form>

        <div className="mt-8 flex items-center justify-center flex-wrap gap-y-2 text-sm font-bold text-emerald-800 italic">
          <div className="flex items-center">
            <span className="text-emerald-600/60 font-medium not-italic mr-2">没有账号？</span>
            <Link to="/verify-key" state={{ mode: 'register' }} className="hover:underline underline-offset-4">立即注册</Link>
          </div>
          <span className="mx-3 opacity-20 not-italic">|</span>
          <Link to="/change-password" className="hover:underline underline-offset-4">修改密码</Link>
          <span className="mx-3 opacity-20 not-italic">|</span>
          <Link to="/verify-key" state={{ mode: 'reset' }} className="hover:underline underline-offset-4">忘记密码</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
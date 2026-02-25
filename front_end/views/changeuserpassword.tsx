
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { authService } from '../services/authService';
import Button from '../components/ui/Button';

/**
 * @view 忘记密码 - 更改密码
 */
const ChangeUserPassword: React.FC = () => {
  const [username, setUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();

  // 简单防护：若未经过密钥验证流程直接进入此页，可选择拦截或通过 state 判断
  // 这里作为演示不做强拦截，但建议实际开发中使用状态管理

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (newPassword !== confirmPassword) {
      alert("两次输入的密码不一致！");
      return;
    }

    setLoading(true);
    const res = await authService.resetPassword(username, newPassword);
    setLoading(false);

    if (res) {
      alert("更改成功，请返回登录界面");
      navigate('/login');
    } else {
      alert("账户不存在,重置失败");
    }
  };

  return (
    <div className="max-w-md mx-auto py-8 animate-fade-in flex flex-col items-center">
      <div className="text-center mb-10 relative">
        <div className="w-24 h-24 bg-emerald-800 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl rotate-6 text-white overflow-hidden">
          <i className="fas fa-user-shield text-4xl"></i>
          <div className="absolute inset-0 bg-white/10 -rotate-45 translate-y-12"></div>
        </div>
        <h2 className="text-3xl font-black text-emerald-900 italic">更改密码</h2>
        <p className="text-emerald-600/60 text-sm mt-1 uppercase tracking-widest font-bold">Secure Password Reset</p>
      </div>

      <form onSubmit={handleReset} className="w-full bg-white/80 backdrop-blur-md border border-emerald-50 p-10 rounded-[3rem] shadow-2xl space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-black text-emerald-800 ml-1 flex items-center">
            <i className="fas fa-user mr-2 text-emerald-500"></i>
            用户名
          </label>
          <input 
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="请输入您的账户名"
            className="w-full p-4 bg-emerald-50/50 border-2 border-emerald-100 rounded-2xl text-emerald-900 focus:border-emerald-600 outline-none transition-all"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-black text-emerald-800 ml-1 flex items-center">
            <i className="fas fa-lock mr-2 text-emerald-500"></i>
            新密码
          </label>
          <input 
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="请输入新登录密码"
            className="w-full p-4 bg-emerald-50/50 border-2 border-emerald-100 rounded-2xl text-emerald-900 focus:border-emerald-600 outline-none transition-all"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-black text-emerald-800 ml-1 flex items-center">
            <i className="fas fa-check-double mr-2 text-emerald-500"></i>
            确认新密码
          </label>
          <input 
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="请再次确认新密码"
            className="w-full p-4 bg-emerald-50/50 border-2 border-emerald-100 rounded-2xl text-emerald-900 focus:border-emerald-600 outline-none transition-all"
            required
          />
        </div>

        <div className="pt-4">
          <Button 
            type="submit" 
            loading={loading}
            className="w-full py-5 text-xl rounded-2xl shadow-xl shadow-emerald-900/10"
          >
            确认修改
          </Button>
        </div>
      </form>

      <button 
        onClick={() => navigate('/login')}
        className="mt-8 text-emerald-800 font-bold italic hover:underline underline-offset-4 flex items-center space-x-2"
      >
        <i className="fas fa-chevron-left text-xs"></i>
        <span>返回登录</span>
      </button>
    </div>
  );
};

export default ChangeUserPassword;

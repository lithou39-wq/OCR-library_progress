
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { authService } from '../services/authService';
import Button from '../components/ui/Button';

/**
 * @view 身份核验中心 - 通用密钥核对入口
 */
const Check: React.FC = () => {
  const [sshKey, setSshKey] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // 获取跳转来源模式：'register' 或 'reset'
  const mode = location.state?.mode || 'reset';
  const isRegisterMode = mode === 'register';

  const handleVerify = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!sshKey.trim()) return;

  setLoading(true);
  const res = await authService.verifySSHKey(sshKey);
  setLoading(false);

  if (res) {
    // 【核心修改点】根据当前模式决定终点
    const targetPath = isRegisterMode ? '/register' : '/reset-password';
    
    // 携带验证成功的凭证跳转
    navigate(targetPath, { 
      state: { 
        verified: true,
        // 如果注册页也需要知道某些信息，可以一起传过去
        mode: mode 
      } 
    });
  } else {
    alert("密钥有误，请核查密钥是否正确！");
  }
};

  return (
    <div className="max-w-md mx-auto py-12 animate-fade-in flex flex-col items-center">
      <div className="text-center mb-10 space-y-4">
        <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto border-4 border-white shadow-xl">
          <i className={`fas ${isRegisterMode ? 'fa-user-shield' : 'fa-key'} text-emerald-600 text-3xl`}></i>
        </div>
        <h2 className="text-3xl font-black text-emerald-900">
          {isRegisterMode ? '注册权限核验' : '密钥核对'}
        </h2>
        <p className="text-emerald-600/60 text-sm font-medium">
          {isRegisterMode 
            ? '请核验管理员分配的 SSH Key 以开启新账户注册' 
            : '请输入预留的 SSH Key 以完成管理身份验证'}
        </p>
      </div>

      <form onSubmit={handleVerify} className="w-full bg-white border border-emerald-50 p-8 rounded-[2.5rem] shadow-2xl space-y-6">
        <div className="space-y-2">
          <label className="text-xs font-black text-emerald-800 ml-1 uppercase tracking-widest">SSH Key Credentials</label>
          <textarea 
            value={sshKey}
            onChange={(e) => setSshKey(e.target.value)}
            placeholder="请输入SSH Key"
            className="w-full p-5 bg-emerald-50/30 border-2 border-emerald-100 rounded-2xl text-emerald-900 focus:border-emerald-600 focus:bg-white outline-none transition-all placeholder:text-emerald-900/10 min-h-[120px] font-mono text-sm"
            required
          />
        </div>

        <Button 
          type="submit" 
          loading={loading}
          className="w-full py-5 text-lg rounded-2xl"
        >
          {isRegisterMode ? '确认并前往注册' : '核查密钥'}
        </Button>
      </form>

      <button 
        onClick={() => navigate('/login')}
        className="mt-8 text-emerald-800 font-bold italic hover:underline underline-offset-4"
      >
        返回登录
      </button>
    </div>
  );
};

export default Check;

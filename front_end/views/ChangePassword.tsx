
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';

const ChangePassword: React.FC = () => {
  const [step, setStep] = useState(1);
  const [username, setUsername] = useState('');
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await authService.changePassword(username, oldPassword, newPassword);
    setLoading(false);
    if (res.success) {
      alert("密码修改成功");
      navigate('/login');
    }
  };

  return (
    <div className="max-w-md mx-auto py-10">
      <h2 className="text-3xl font-black text-emerald-900 mb-6 text-center">修改您的密码</h2>
      {step === 1 ? (
        <form onSubmit={handleVerify} className="space-y-6">
          <input 
            type="text" required value={username} onChange={(e) => setUsername(e.target.value)}
            placeholder="账号" className="w-full bg-emerald-50/50 border-2 border-emerald-100 p-4 rounded-2xl outline-none"
          />
          <input 
            type="password" required value={oldPassword} onChange={(e) => setOldPassword(e.target.value)}
            placeholder="旧密码" className="w-full bg-emerald-50/50 border-2 border-emerald-100 p-4 rounded-2xl outline-none"
          />
          <button className="w-full bg-emerald-800 text-white font-bold py-4 rounded-2xl shadow-lg">下一步验证</button>
        </form>
      ) : (
        <form onSubmit={handleChange} className="space-y-6">
          <input 
            type="password" required value={newPassword} onChange={(e) => setNewPassword(e.target.value)}
            placeholder="新密码" className="w-full bg-emerald-50/50 border-2 border-emerald-100 p-4 rounded-2xl outline-none border-emerald-400"
          />
          <button className="w-full bg-emerald-700 text-white font-bold py-4 rounded-2xl shadow-lg">确认修改</button>
        </form>
      )}
      <button onClick={() => navigate('/login')} className="w-full mt-4 text-emerald-700 font-bold hover:underline">取消</button>
    </div>
  );
};

export default ChangePassword;

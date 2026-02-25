
import React from 'react';
import { useNavigate } from 'react-router-dom';

const AddMenu: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center space-y-12 animate-fade-in">
      <div className="text-center space-y-2">
        <h2 className="text-4xl font-bold text-emerald-900">录入中心</h2>
        <p className="text-emerald-600/60">选择操作方式</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-3xl">
        <button 
          onClick={() => navigate('/photo-add')}
          className="group bg-emerald-800 hover:bg-emerald-900 text-white p-10 rounded-[2rem] shadow-2xl transition-all transform hover:scale-[1.03] flex flex-col items-center justify-center space-y-6"
        >
          <div className="w-16 h-16 bg-emerald-700 rounded-full flex items-center justify-center shadow-inner"><i className="fas fa-camera text-3xl"></i></div>
          <span className="text-2xl font-bold tracking-wide">AI 拍照录入</span>
        </button>
        <button 
          onClick={() => navigate('/manual-add')}
          className="group bg-emerald-50 hover:bg-emerald-100 text-emerald-900 p-10 rounded-[2rem] border-2 border-emerald-200 shadow-xl transition-all transform hover:scale-[1.03] flex flex-col items-center justify-center space-y-6"
        >
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md"><i className="fas fa-keyboard text-3xl"></i></div>
          <span className="text-2xl font-bold tracking-wide">传统手动录入</span>
        </button>
      </div>
    </div>
  );
};

export default AddMenu;

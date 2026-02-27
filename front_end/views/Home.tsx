
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  return (
    <div className="flex-1 flex flex-col items-center animate-fade-in relative pb-16">
      
      {/* 顶部标题与历史按钮并排区域 */}
      <div className="flex items-center justify-center space-x-8 mb-10 mt-6 w-full max-w-4xl px-4">
  {/* 圆形历史按钮 - 停放在标题左方 */}
  <button 
     onClick={() => navigate('/history')}
      /* 已移除 hover:-rotate-12 */
      className="flex-shrink-0 w-20 h-20 bg-emerald-600 text-white rounded-full shadow-lg shadow-emerald-900/20 flex flex-col items-center justify-center transition-all duration-500 transform hover:scale-110 hover:bg-emerald-700 group active:scale-95 border-4 border-white relative overflow-hidden"
      >
      <i className="fas fa-history text-2xl mb-1 group-hover:scale-110 transition-transform"></i>
      <span className="text-[10px] font-black uppercase tracking-widest">历史</span>
      {/* 内部扫描光效 */}
         <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out"></div>
          </button>
           <div className="text-left space-y-1">
            <h2 className="text-4xl md:text-5xl font-black text-emerald-900 leading-tight">欢迎使用管理后台</h2>
            <p className="text-emerald-700/70 text-lg font-medium">高效、智能、视觉化的图书仓储解决方案</p>
         </div>
      </div>

      {/* 功能卡片区 */}
      <div className="w-full max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full">
          {/* 1. 添加书籍 */}
          <button 
            onClick={() => navigate('/add-menu')}
            className="group relative bg-emerald-800 hover:bg-emerald-900 text-white p-10 rounded-[2.5rem] shadow-2xl transition-all transform hover:-translate-y-2 flex flex-col items-center justify-center space-y-6"
          >
            <div className="w-16 h-16 bg-emerald-700 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform shadow-lg">
              <i className="fas fa-plus-circle text-3xl"></i>
            </div>
            <div className="text-center">
              <span className="block text-xl font-bold mb-2">添加书籍</span>
              <span className="text-emerald-200/50 text-xs font-medium">拍照识别或手动录入</span>
            </div>
          </button>

          {/* 2. 查找书籍 */}
          <button 
            onClick={() => navigate('/search-book')}
            className="group relative bg-white border-2 border-emerald-800/10 hover:border-emerald-800 hover:bg-emerald-50 text-emerald-900 p-10 rounded-[2.5rem] shadow-xl transition-all transform hover:-translate-y-2 flex flex-col items-center justify-center space-y-6"
          >
            <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center group-hover:-rotate-12 transition-transform shadow-md">
              <i className="fas fa-search text-3xl text-emerald-800"></i>
            </div>
            <div className="text-center">
              <span className="block text-xl font-bold mb-2 text-emerald-800">查找书籍</span>
              <span className="text-emerald-600/50 text-xs font-medium">检索数据库馆藏资源</span>
            </div>
          </button>

          {/* 3. 调用书籍 */}
          <button 
            onClick={() => navigate('/remove-book')}
            className="group relative bg-emerald-50/50 border-2 border-emerald-200 hover:border-emerald-400 hover:bg-emerald-100 text-emerald-900 p-10 rounded-[2.5rem] shadow-md transition-all transform hover:-translate-y-2 flex flex-col items-center justify-center space-y-6"
          >
            <div className="w-16 h-16 bg-emerald-200/50 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
              <i className="fas fa-hand-holding-heart text-3xl text-emerald-700"></i>
            </div>
            <div className="text-center">
              <span className="block text-xl font-bold mb-2 text-emerald-800">调用书籍</span>
              <span className="text-emerald-600/40 text-xs font-medium">借阅或库内周转调度</span>
            </div>
          </button>
        </div>
      </div>

      {/* 安全退出 */}
      <div className="absolute bottom-0 right-0">
        <button 
          onClick={logout}
          className="bg-white/80 backdrop-blur-md border border-emerald-100 px-6 py-3 rounded-2xl text-emerald-800/40 hover:text-red-500 hover:border-red-100 hover:bg-red-50 transition-all flex items-center space-x-2 font-black uppercase tracking-widest text-xs group shadow-sm active:scale-95"
        >
          <i className="fas fa-power-off transition-transform group-hover:rotate-12"></i>
          <span>安全退出</span>
        </button>
      </div>
    </div>
  );
};

export default Home;

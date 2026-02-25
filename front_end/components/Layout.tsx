
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  onBack?: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, title, onBack }) => {
  return (
    <div className="min-h-screen flex flex-col items-center bg-[#f0f9f4] selection:bg-emerald-200 py-10">
      <div className="w-full max-w-6xl min-h-[85vh] bg-white rounded-[3rem] shadow-[0_30px_60px_-15px_rgba(0,40,20,0.12)] overflow-hidden border border-emerald-50 flex flex-col relative">
        
        {/* 高级深绿头部 */}
        <header className="bg-emerald-900 px-10 py-8 text-white flex items-center justify-between">
          <div className="flex items-center space-x-6">
            {onBack && (
              <button 
                onClick={onBack}
                className="hover:bg-emerald-800 w-12 h-12 flex items-center justify-center rounded-2xl transition-all active:scale-95 shadow-inner border border-emerald-700/50"
              >
                <i className="fas fa-arrow-left text-lg"></i>
              </button>
            )}
            <div>
              <h1 className="text-3xl font-black tracking-tight flex items-center">
                <span className="bg-emerald-500 w-2 h-8 rounded-full mr-4 inline-block"></span>
                {title || "智能系统"}
              </h1>
            </div>
          </div>
          
          <div className="flex items-center space-x-4 bg-emerald-800/40 backdrop-blur-md px-4 py-2 rounded-2xl border border-emerald-700/30">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
              <i className="fas fa-terminal text-xs text-emerald-950"></i>
            </div>
            <span className="text-xs font-mono font-bold text-emerald-100 uppercase tracking-widest">v2.0.1 Stable</span>
          </div>
        </header>

        {/* 内容主体 */}
        <main className="flex-1 p-10 md:p-16 flex flex-col">
          {children}
        </main>

        {/* 底部装饰 */}
        <div className="absolute bottom-0 right-0 p-8 pointer-events-none opacity-5">
           <i className="fas fa-leaf text-9xl text-emerald-900 rotate-45"></i>
        </div>
      </div>
      
      <footer className="mt-8 text-emerald-900/30 text-sm font-bold tracking-widest uppercase">
        Intelligent Library Management System &copy; 2024
      </footer>
    </div>
  );
};

export default Layout;

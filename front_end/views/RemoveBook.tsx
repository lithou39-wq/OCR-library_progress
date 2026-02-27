
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RealData } from '../services/RealDataService';
import Button from '../components/ui/Button';

/**
 * @view 调用中心 - 第一阶段：书籍定位
 */
const RemoveBook: React.FC = () => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !author.trim()) {
      alert("请输入完整的书籍名称和作者姓名");
      return;
    }

    setLoading(true);
    const book = await RealData.findBook(title, author);
    setLoading(false);

    if (book != null) {
      // 成功找到书籍，携带数据跳转到操作页
      
      navigate('/start-remove', { state: { book } });
    } else {
      alert("抱歉，数据库中未检索到该书籍，请核实名称与作者。");
    }
  };

  return (
    <div className="max-w-2xl mx-auto w-full animate-fade-in flex flex-col space-y-12">
      {/* 标题部分 */}
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center border-4 border-white shadow-xl">
             <i className="fas fa-truck-ramp-box text-4xl text-emerald-600 animate-pulse"></i>
          </div>
        </div>
        <div>
          <h2 className="text-4xl font-black text-emerald-900">调用中心</h2>
          <p className="text-emerald-600/60 font-medium mt-1 uppercase tracking-[0.2em] text-xs">Dispatch & Circulation Center</p>
        </div>
        <p className="text-emerald-700/50 max-w-sm mx-auto">请提供确切的书籍档案信息，以便系统为您定位馆藏资源并开启调度流程。</p>
      </div>

      {/* 输入表单 */}
      <form onSubmit={handleConfirm} className="bg-white/80 backdrop-blur-md p-10 rounded-[3rem] shadow-2xl border border-emerald-50 space-y-8">
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-black text-emerald-800 ml-1 flex items-center">
              <i className="fas fa-book-bookmark mr-2 text-emerald-500"></i>
              书籍名称
            </label>
            <input 
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="请输入要调用的书籍名称"
              className="w-full p-5 bg-emerald-50/30 border-2 border-emerald-100 rounded-2xl text-emerald-900 text-lg focus:border-emerald-600 focus:bg-white outline-none transition-all placeholder:text-emerald-900/10"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-black text-emerald-800 ml-1 flex items-center">
              <i className="fas fa-signature mr-2 text-emerald-500"></i>
              作者名称
            </label>
            <input 
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="请输入该书籍的作者名称"
              className="w-full p-5 bg-emerald-50/30 border-2 border-emerald-100 rounded-2xl text-emerald-900 text-lg focus:border-emerald-600 focus:bg-white outline-none transition-all placeholder:text-emerald-900/10"
              required
            />
          </div>
        </div>

        <Button 
          type="submit" 
          loading={loading}
          className="w-full py-6 text-xl rounded-2xl shadow-xl shadow-emerald-900/10"
        >
          确认调用
        </Button>
      </form>
      
      <div className="flex justify-center opacity-10">
        <i className="fas fa-arrows-spin text-9xl"></i>
      </div>
    </div>
  );
};

export default RemoveBook;

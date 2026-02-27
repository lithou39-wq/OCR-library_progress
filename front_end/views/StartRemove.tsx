
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { BookInfo } from '../types';
import { RealData } from '../services/RealDataService';
import Button from '../components/ui/Button';

/**
 * @view 调用执行页 - 第二阶段：数量调节
 */
const StartRemove: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const book = location.state?.book as BookInfo;

  const [quantity, setQuantity] = useState<string>('');
  const [type, setType] = useState<'out' | 'in'>('out');
  const [loading, setLoading] = useState(false);

  // 如果没有传递书籍数据，回退
  if (!book) {
    navigate('/remove-book');
    return null;
  }

  const handleAction = async () => {
    const num = parseInt(quantity);
    if (!num || num <= 0) {
      alert("请填写正确的调用数量");
      return;
    }

    // 根据类型决定正负值
    const changeValue = type === 'out' ? -num : num;

    // 如果是调出，检查库存是否足够
    if (type === 'out' && (book.quantity) < num) {
      alert("⚠️ 调用失败：库存不足以完成此次调出。");
      return;
    }
  console.log(book);
    book.changeQuantity = changeValue;
    setLoading(true);
    const res = await RealData.updateStock(book);
    setLoading(false);
  

    if (res) {
      alert(`🎉 操作成功！已完成《${book.title}》的库位调度。`);
      navigate('/');
    } else {
      alert("更新失败,库存数量不足！aa");
    }
  };

  return (
    <div className="max-w-4xl mx-auto w-full animate-fade-in flex flex-col space-y-12 px-4">
      
      <div className="text-center relative py-6">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-emerald-50 rounded-full blur-3xl opacity-50 -z-10"></div>
        <div className="inline-flex items-center justify-center p-6 bg-emerald-800 text-white rounded-[2rem] shadow-2xl mb-6">
          <i className="fas fa-box-open text-4xl mr-4"></i>
          <h2 className="text-4xl font-black">调用书籍</h2>
        </div>
        <p className="text-emerald-800/60 font-black tracking-widest uppercase text-xs italic">Inventory Adjustment Protocol</p>
      </div>

      {/* 书籍详情与操作 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {/* 左侧：书籍信息卡片 - 修改为居中布局 */}
        <div className="bg-emerald-900 text-white p-10 rounded-[3rem] shadow-2xl flex flex-col justify-center items-center space-y-10 text-center">
          <div className="space-y-3">
            <h3 className="text-3xl font-black leading-tight">{book.title}</h3>
            <p className="text-emerald-400/80 font-medium">{book.author} {book.publisher}</p>
          </div>

          <div className="transform -translate-y-8 w-full bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[2rem] flex items-center justify-between">
            <div className="text-left space-y-1">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">实时库存</span>
              <p className="text-5xl font-black tabular-nums">{book.quantity || 0}</p>
            </div>
            <div className="text-right">
              <span className="text-sm font-bold opacity-40">册</span>
            </div>
          </div>
        </div>

        {/* 右侧：操作表单 */}
        <div className="bg-white border-2 border-emerald-50 p-8 md:p-10 rounded-[3rem] shadow-xl flex flex-col justify-center space-y-8 overflow-hidden">
          <div className="space-y-4">
            <label className="text-sm font-black text-emerald-800 ml-1 flex items-center">
              <i className="fas fa-pen-nib mr-2 text-emerald-500"></i>
              请输入调用数量
            </label>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full">
              {/* 下拉选择框 */}
              <div className="relative group w-full sm:w-32 flex-shrink-0">
                <select 
                  value={type}
                  onChange={(e) => setType(e.target.value as 'out' | 'in')}
                  className="appearance-none w-full bg-emerald-50 p-5 rounded-2xl text-emerald-900 font-black focus:ring-4 focus:ring-emerald-100 outline-none transition-all cursor-pointer border-2 border-transparent focus:border-emerald-600 pr-10"
                >
                  <option value="out">调出</option>
                  <option value="in">调入</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-emerald-600">
                  <i className="fas fa-chevron-down text-sm"></i>
                </div>
              </div>

              {/* 数量输入 */}
              <input 
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="请填写数量"
                className="flex-1 min-w-0 p-5 bg-emerald-50/30 border-2 border-emerald-100 rounded-2xl text-emerald-900 text-lg font-black focus:border-emerald-600 focus:bg-white outline-none transition-all placeholder:text-emerald-900/10 tabular-nums"
                min="1"
                required
              />
            </div>
          </div>

          <div className="pt-4">
            <Button 
              onClick={handleAction}
              loading={loading}
              className={`w-full py-6 text-xl rounded-2xl shadow-xl transition-all ${
                type === 'out' ? 'bg-emerald-800 hover:bg-emerald-950 shadow-emerald-900/10' : 'bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/20'
              }`}
            >
              确认{type === 'out' ? '调出' : '调入'}操作
            </Button>
          </div>
        </div>
      </div>

      {/* 辅助背景图案 */}
      <div className="flex justify-center space-x-12 opacity-[0.03] select-none pointer-events-none">
        <i className="fas fa-arrow-right-from-bracket text-9xl"></i>
        <i className="fas fa-arrow-right-to-bracket text-9xl"></i>
      </div>
    </div>
  );
};

export default StartRemove;

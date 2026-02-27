import React, { useState, useEffect } from 'react';
import { HistoryRecord } from '../types';
import { getHistoryRecords } from '../services/historical';

/**
 * @view 历史记录页面
 */
const History: React.FC = () => {
  const [records, setRecords] = useState<HistoryRecord[]>([]);
  const [days, setDays] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchRecords = async (selectedDays: number) => {
    setLoading(true);
    const data = await getHistoryRecords(selectedDays);
    setRecords(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchRecords(days);
  }, [days]);

  // 计算费用累计
  const totalIn = records.filter(r => r.status).reduce((acc, r) => acc + (r.alterval || 0), 0);
  const totalOut = records.filter(r => !r.status).reduce((acc, r) => acc + (r.alterval || 0), 0);
  const netTotal = totalIn - totalOut;

  // 格式化日期
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleString('zh-CN', {
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="max-w-4xl mx-auto w-full animate-fade-in flex flex-col space-y-8 py-6">
      {/* 头部控制区 */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-[2rem] shadow-sm border border-emerald-50">
        <div>
          <h2 className="text-3xl font-black text-emerald-900">操作历史</h2>
          <p className="text-emerald-600/60 font-medium">查看最近的书籍变动记录</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <label className="text-sm font-bold text-emerald-800 uppercase tracking-wider">筛选范围:</label>
          <select 
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="bg-emerald-50 border-2 border-emerald-100 text-emerald-900 py-2 px-4 rounded-xl focus:border-emerald-500 outline-none transition-all font-bold"
          >
            <option value={1}>最近 1 天</option>
            <option value={2}>最近 2 天</option>
            <option value={3}>最近 3 天</option>
          </select>
        </div>
      </div>

      {/* 费用统计小字 */}
      <div className="px-6 flex flex-wrap gap-x-6 text-[11px] font-bold text-emerald-600 uppercase tracking-wider opacity-80">
        <span>引进费用累计：{totalIn.toFixed(2)} ￥</span>
        <span>调出费用累计：{totalOut.toFixed(2)} ￥</span>
        <span className="border-l border-emerald-200 pl-6">合计：{netTotal.toFixed(2)} ￥</span>
      </div>

      {/* 列表展示区 */}
      <div className="space-y-4">
        {records.map((record, index) => (
          <div 
            key={record.id || index}
            className="bg-white p-6 rounded-2xl border border-emerald-50 shadow-sm hover:shadow-md transition-all flex items-center justify-between group"
          >
            <div className="flex items-center space-x-4">
              {/* 左侧状态图标 */}
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${record.status ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                <i className={`fas ${record.status ? 'fa-plus' : 'fa-minus'}`}></i>
              </div>
        
              {/* 中间文字链 */}
              <div className="flex flex-wrap items-center gap-x-2 text-sm md:text-base">
                <span className="text-xs font-bold text-emerald-400 tabular-nums">
                 [{formatDate(record.createTime)}]
                </span>
                <span className="font-black text-emerald-900">{record.username}</span>
                <span className={`font-bold ${record.status ? 'text-emerald-600' : 'text-red-600'}`}>
                  {record.status ? '添加' : '调走'}
                </span>
                <span className="text-emerald-800 font-medium italic">《{record.title}》</span>
          
                {/* 数量：固定绿色，仅显示正数 */}
                <span className="text-emerald-500 font-bold">
                  ({Math.abs(record.changeQuantity)}) 本
                </span>
              </div>
            </div>

            {/* 右侧金额：继承原本数量的样式特效 */}
            <div className="text-right flex flex-col">
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-tighter">造成金额</span>
              <div className="flex items-baseline justify-end">
                <span className={`text-2xl font-black tabular-nums ${record.status ? 'text-emerald-600' : 'text-red-600'}`}>
                  {record.status ? '+' : '-'}{record.alterval.toFixed(2)}
                </span>
                <span className={`ml-1 text-sm font-bold ${record.status ? 'text-emerald-600' : 'text-red-600'}`}>
                  ￥
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default History;

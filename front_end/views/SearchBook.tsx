
import React, { useState } from 'react';
import { BookInfo } from '../types';
import { RealData } from '../services/RealDataService';
import Button from '../components/ui/Button';

/**
 * @view 书籍搜索页面
 */
const SearchBook: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState<BookInfo[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchTerm.trim()) return;

    setLoading(true);
    setHasSearched(true);
    const data = await RealData.searchBooks(searchTerm);
    setResults(data);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto w-full animate-fade-in flex flex-col space-y-12">
      {/* 标题部分 */}
      <div className="text-center">
        <h2 className="text-4xl font-black text-emerald-900 mb-2">搜索书籍</h2>
        <div className="flex items-center justify-center space-x-2">
          <div className="h-1 w-8 bg-emerald-500 rounded-full opacity-30"></div>
          <p className="text-emerald-600/60 font-medium">快速检索馆藏图书资源</p>
          <div className="h-1 w-8 bg-emerald-500 rounded-full opacity-30"></div>
        </div>
      </div>

      {/* 搜索框组件 */}
      <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <div className="absolute left-5 top-1/2 -translate-y-1/2 text-emerald-400">
            <i className="fas fa-search"></i>
          </div>
          <input 
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="请输入你要查找的书籍名称..."
            className="w-full pl-14 pr-6 py-5 bg-white border-2 border-emerald-100 rounded-[2rem] text-emerald-900 text-lg focus:border-emerald-600 focus:shadow-[0_0_0_4px_rgba(16,185,129,0.1)] outline-none transition-all shadow-sm placeholder:text-emerald-200"
          />
        </div>
        <Button 
          type="submit" 
          loading={loading}
          className="py-5 px-10 text-lg rounded-[2rem] shadow-emerald-900/10"
        >
          立即搜索
        </Button>
      </form>

      {/* 结果展示区域 */}
      <div className="min-h-[300px] flex flex-col">
        {loading ? (
          <div className="flex-1 flex flex-col items-center justify-center py-20 space-y-4">
            <div className="w-12 h-12 border-4 border-emerald-100 border-t-emerald-600 rounded-full animate-spin"></div>
            <p className="text-emerald-800 font-bold">正在翻阅档案...</p>
          </div>
        ) : hasSearched && results.length === 0 ? (
          /* 空状态展示 */
          <div className="flex-1 flex flex-col items-center justify-center py-20 space-y-6 opacity-40 select-none">
            <div className="w-32 h-32 bg-emerald-50 rounded-full flex items-center justify-center">
              <i className="fas fa-ghost text-6xl text-emerald-200"></i>
            </div>
            <p className="text-2xl font-bold text-emerald-800">没有该书籍的任何记录 (ಥ_ಥ)</p>
            <p className="text-sm">尝试输入其他关键词或手动录入该书籍</p>
          </div>
        ) : hasSearched ? (
          /* 结果列表展示 */
          <ul className="space-y-6">
            {results.map((book, index) => (
              <li 
                key={index}
                style={{ animationDelay: `${index * 100}ms` }}
                className="group flex flex-col md:flex-row md:items-center justify-between p-8 bg-white border border-emerald-50 rounded-[2.5rem] shadow-sm hover:shadow-xl hover:shadow-emerald-900/5 transition-all animate-fade-in hover:-translate-y-1"
              >
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-6 bg-emerald-500 rounded-full"></div>
                    <h3 className="text-2xl font-black text-emerald-900 group-hover:text-emerald-600 transition-colors">
                      {book.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-emerald-700/60 font-medium text-sm pl-5">
                    <span className="flex items-center">
                      <i className="fas fa-user-nib mr-2 opacity-40"></i>
                      {book.author}
                    </span>
                    <span className="flex items-center text-emerald-600 font-bold">
                      {/* 使用 yen-sign 替换 tag，去掉 opacity-40 让颜色更鲜亮 */}
                      <i className="fas fa-yen-sign mr-1 text-sm"></i> 
                      {book.price}
                    </span>
                  </div>
                </div>
                
                <div className="mt-6 md:mt-0 flex items-center">
                  <div className="bg-emerald-50 px-6 py-3 rounded-2xl flex items-center space-x-3 border border-emerald-100 group-hover:bg-emerald-800 group-hover:text-white transition-all">
                    <span className="text-xs font-black uppercase tracking-widest opacity-40 group-hover:opacity-100">Stock</span>
                    <span className="text-2xl font-black tabular-nums">{book.quantity || 0}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          /* 初始状态 */
          <div className="flex-1 flex flex-col items-center justify-center py-20 text-emerald-900/10">
            <i className="fas fa-magnifying-glass text-[10rem]"></i>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBook;

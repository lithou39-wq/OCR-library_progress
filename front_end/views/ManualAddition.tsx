import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookInfo } from '../types';
import { RealData } from '../services/RealDataService';
import Button from '../components/ui/Button';

/**
 * @view 传统手动录入页面
 */
const ManualAddition: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [bookData, setBookData] = useState<BookInfo>({
    title: '',
    author: '',
    publisher: '',
    changeQuantity: 1
  });
  const navigate = useNavigate();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setBookData(prev => ({
      ...prev,
      [name]: name === 'changeQuantity' ? parseInt(value) || 0 : value
    }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // 数量校验
    if (!bookData.changeQuantity || bookData.changeQuantity < 1) {
      alert("⚠️ 录入失败：存入数量不能少于 1 本，请重新检查。");
      return;
    }

    if (!bookData.title || !bookData.author || !bookData.publisher) {
      alert("⚠️ 请填写完整的图书信息。");
      return;
    }

    setLoading(true);
    const res = await RealData.saveBook(bookData);
    setLoading(false);

    if (res.success) {
      alert(`🎉 恭喜！《${bookData.title}》已成功存入仓库。`);
      navigate('/');
    } else {
      alert("保存失败，请稍后重试。");
    }
  };

  return (
    <div className="max-w-2xl mx-auto w-full animate-fade-in py-6">
      <div className="text-center mb-10">
        <div className="inline-block p-4 bg-emerald-100 rounded-3xl mb-4 text-emerald-800 shadow-inner">
          <i className="fas fa-keyboard text-2xl"></i>
        </div>
        <h2 className="text-4xl font-black text-emerald-900 mb-2 italic">手动搜索 & 录入</h2>
        <p className="text-emerald-600/60 font-medium">填写下方表单，手动完成书籍信息归档</p>
      </div>

      <form onSubmit={handleSave} className="bg-white/70 backdrop-blur-xl border border-emerald-100 p-10 rounded-[2.5rem] shadow-2xl space-y-6">
        {[
          { label: '书籍名称', name: 'title', icon: 'fa-book', placeholder: '请输入书籍名称' },
          { label: '作者姓名', name: 'author', icon: 'fa-user-pen', placeholder: '请输入作者姓名' },
          { label: '出版机构', name: 'publisher', icon: 'fa-building-columns', placeholder: '请输入出版机构' },
          { label: '书籍价格', name: 'price', icon: 'fa-tag', placeholder: '请输入书籍价格' }
        ].map((field) => (
          <div key={field.name} className="space-y-2">
            <label className="text-sm font-black text-emerald-800 ml-1 uppercase tracking-widest flex items-center">
              <i className={`fas ${field.icon} mr-2 text-emerald-500`}></i>
              {field.label}
            </label>
            <input 
              type="text"
              name={field.name}
              value={bookData[field.name as keyof BookInfo] as string || ''}
              onChange={handleInputChange}
              className="w-full bg-emerald-50/50 border-2 border-emerald-100/50 p-5 rounded-2xl text-emerald-900 text-lg focus:border-emerald-600 focus:bg-white outline-none transition-all placeholder:text-emerald-900/20"
              placeholder={field.placeholder}
              required
            />
          </div>
        ))}

        <div className="space-y-2">
          <label className="text-sm font-black text-emerald-800 ml-1 uppercase tracking-widest flex items-center">
            <i className="fas fa-layer-group mr-2 text-emerald-500"></i>
            存入数量
          </label>
          <input 
            type="number"
            name="changeQuantity"
            value={bookData.changeQuantity}
            onChange={handleInputChange}
            min="1"
            className="w-full bg-emerald-50/50 border-2 border-emerald-100/50 p-5 rounded-2xl text-emerald-900 text-lg focus:border-emerald-600 focus:bg-white outline-none transition-all placeholder:text-emerald-900/20"
            placeholder="请输入入库书籍数量"
            required
          />
        </div>

        <div className="pt-6">
          <Button 
            type="submit"
            loading={loading}
            className="w-full py-6 text-xl shadow-xl shadow-emerald-900/10"
          >
            确认存入数据库
          </Button>
          <p className="text-center mt-6 text-xs text-emerald-900/30 font-bold uppercase tracking-widest">
            Manual Entry Protocol Verified
          </p>
        </div>
      </form>
    </div>
  );
};

export default ManualAddition;

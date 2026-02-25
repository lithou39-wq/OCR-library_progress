
import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookInfo } from '../types';
import { bookService } from '../services/bookService';
import { RealData } from '../services/RealDataService';
import Button from '../components/ui/Button';

/**
 * @view 智能拍照录入页面
 */
const PhotoAdd: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]); // 改为数组
  const [bookData, setBookData] = useState<BookInfo>({ 
    title: '', 
    author: '', 
    publisher: '',
    quantity: 1 
  });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
  // 1. 获取选中的文件列表
  const files = Array.from(e.target.files || []);
  if (files.length === 0) return;

  // 限制最多 2 张
  const selectedFiles = files.slice(0, 2);

  // 2. 读取文件并转为 Base64 预览图
  const base64Promises = selectedFiles.map((file: File ) => {
    return new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onload = (event) => resolve(event.target?.result as string);
      reader.readAsDataURL(file);
    });
  });

  const urls = await Promise.all(base64Promises);
  setPreviewUrls(urls); 
};

  const startOcr = async () => {
  if (!previewUrls || previewUrls.length === 0) return;
  setLoading(true);
  try {
    // ✅ 正确逻辑：对数组中的每一个 URL 进行处理
    const base64Array = previewUrls.map(url => {
    if (typeof url === 'string' && url.includes(',')) {
     return url.split(',')[1]; 
    }
    return ""; 
    }).filter(Boolean); // 过滤掉空值

    // 发送数组给后端识别
    const data = await bookService.recognize(base64Array);
    
    setBookData(prev => ({
      ...prev,
      ...data,
      quantity: prev.quantity
    }));
  } catch (err: any) {
    alert(err.message || "识别失败");
  } finally {
    setLoading(false);
  }
};

  const handleFinalSubmit = async () => {
    setLoading(true);
    const res = await RealData.saveBook(bookData);
    setLoading(false);
    if (res.success) {
      alert(`入库成功：\n《${bookData.title}》 x ${bookData.quantity}`);
      navigate('/');
    }
  };

  const adjustQuantity = (delta: number) => {
    setBookData(prev => ({
      ...prev,
      quantity: Math.max(1, (prev.quantity || 1) + delta)
    }));
  };

  return (
    <div className="flex flex-col space-y-10 animate-fade-in max-w-5xl mx-auto">
      <div className="text-center md:text-left">
        <h2 className="text-4xl font-black text-emerald-900 mb-2">智能录入</h2>
        <p className="text-emerald-600/60 text-lg">基于 Gemini Vision 3 的深度书籍识别引擎</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* 左侧：图片预览与识别控制 */}
        <div className="space-y-6">
          <div 
            className={`group relative aspect-video w-full border-4 border-dashed rounded-[2.5rem] flex flex-col items-center justify-center transition-all cursor-pointer overflow-hidden ${
              previewUrls ? 'border-emerald-500 bg-white' : 'border-emerald-100 bg-emerald-50/50 hover:bg-emerald-50'
            }`}
            onClick={() => fileInputRef.current?.click()}
          >
            {previewUrls.length > 0 ? (
  /* 使用 flex 布局让多张图水平排列，gap-4 增加间距 */
  <div className="flex w-full h-full p-4 gap-4 justify-center items-center overflow-x-auto">
    {previewUrls.map((url, index) => (
      <div key={index} className="relative h-full flex-1 min-w-[150px]">
        <img 
          src={url} 
          alt={`Preview ${index}`} 
          className="w-full h-full object-contain rounded-xl shadow-md border border-emerald-100" 
        />
        {/* 可选：在图片角上加个数字标记 */}
        <span className="absolute top-2 left-2 bg-emerald-600 text-white text-xs px-2 py-1 rounded-lg">
          图 {index + 1}
        </span>
      </div>
    ))}
  </div>
    ) : (
      <div className="text-center">
      {/* 这里保持你原来的“点击上传”占位 UI 不变 */}
      <div className="w-20 h-20 bg-emerald-100 rounded-3xl flex items-center justify-center mx-auto mb-4 text-emerald-500 shadow-inner">
       <i className="fas fa-camera text-3xl"></i>
      </div>
      <p className="text-xl font-bold text-emerald-900">点击上传书籍照片</p>
      <p className="text-emerald-500/60 text-sm mt-2">建议上传封面 + 版权页</p>
      </div>
        )}
            {previewUrls && (
              <div className="absolute inset-0 bg-emerald-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <p className="text-white font-bold bg-emerald-800/80 px-6 py-2 rounded-full backdrop-blur-sm">更换照片</p>
              </div>
            )}
          </div>
          <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" multiple />

          <Button 
            disabled={!previewUrls || loading}
            onClick={startOcr}
            className="w-full py-5 text-xl"
            loading={loading}
          >
            <i className="fas fa-wand-magic-sparkles mr-2"></i>
            开始 AI 识别
          </Button>
        </div>

        {/* 右侧：数据校验与数量步进 */}
        <div className="bg-emerald-50/40 p-10 rounded-[2.5rem] border border-emerald-100 shadow-inner space-y-8">
          <div className="space-y-5">
            {[
              { label: '书籍名称', key: 'title', icon: 'fa-book' },
              { label: '作者姓名', key: 'author', icon: 'fa-user-pen' },
              { label: '出版机构', key: 'publisher', icon: 'fa-building-columns' },
              { label: '书籍价格', key: 'price', icon: 'fa-tag' }
            ].map((field) => (
              <div key={field.key} className="space-y-2">
                <label className="text-sm font-black text-emerald-800 ml-1 uppercase tracking-widest flex items-center">
                  <i className={`fas ${field.icon} mr-2 text-emerald-500`}></i>
                  {field.label}
                </label>
                <input 
                  type="text"
                  value={bookData[field.key as keyof BookInfo] as string || ''}
                  onChange={(e) => setBookData({...bookData, [field.key]: e.target.value})}
                  className="w-full bg-white border-2 border-emerald-100 p-5 rounded-2xl text-emerald-900 text-lg focus:border-emerald-600 outline-none transition-all shadow-sm"
                  placeholder={`请输入或确认${field.label}`}
                />
              </div>
            ))}

            {/* 极简缩小版数量步进器 (Ultra-Compact Stepper) */}
            <div className="space-y-2 pt-1">
              <label className="text-[13px] font-black text-emerald-800 ml-1 uppercase tracking-[0.2em] flex items-center opacity-70">
                <i className="fas fa-layer-group mr-1.5 text-emerald-500"></i>
                入库数量配置
              </label>
              <div className="inline-flex items-center bg-white/80 backdrop-blur-sm border border-emerald-200 p-1 rounded-lg shadow-sm">
                <span className="mx-3 font-bold text-emerald-800 text-xs">数量</span>
                <div className="flex items-center space-x-1">
                  <button 
                    type="button"
                    onClick={() => adjustQuantity(-1)}
                    disabled={bookData.quantity === 1}
                    className="w-6 h-6 rounded-md bg-emerald-50 text-emerald-800 flex items-center justify-center hover:bg-emerald-100 disabled:opacity-20 disabled:cursor-not-allowed transition-colors border border-emerald-100"
                  >
                    <i className="fas fa-minus text-[8px]"></i>
                  </button>
                  <span className="w-7 text-center text-sm font-black text-emerald-900 tabular-nums">
                    {bookData.quantity}
                  </span>
                  <button 
                    type="button"
                    onClick={() => adjustQuantity(1)}
                    className="w-6 h-6 rounded-md bg-emerald-800 text-white flex items-center justify-center hover:bg-emerald-900 shadow-sm transition-colors"
                  >
                    <i className="fas fa-plus text-[8px]"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <Button 
            disabled={!bookData.title || loading}
            onClick={handleFinalSubmit}
            variant="primary"
            className="w-full py-5 text-xl shadow-2xl"
          >
            确认存入数据库
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PhotoAdd;

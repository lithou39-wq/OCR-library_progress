
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** 输入框标签 */
  label?: string;
  /** 错误信息 */
  error?: string;
  /** 左侧图标类名 (FontAwesome) */
  icon?: string;
}

/**
 * @component 基础输入组件
 */
const Input: React.FC<InputProps> = ({ label, error, icon, className = '', ...props }) => {
  return (
    <div className="space-y-2 w-full">
      {label && <label className="text-sm font-bold text-emerald-800 ml-1">{label}</label>}
      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-300">
            <i className={`fas ${icon}`}></i>
          </div>
        )}
        <input 
          className={`
            w-full bg-emerald-50/50 border-2 rounded-2xl p-4 outline-none transition-all
            ${icon ? 'pl-12' : 'pl-4'}
            ${error ? 'border-red-400 focus:border-red-500' : 'border-emerald-100 focus:border-emerald-600'}
            ${className}
          `}
          {...props}
        />
      </div>
      {error && <p className="text-xs text-red-500 ml-1">{error}</p>}
    </div>
  );
};

export default Input;

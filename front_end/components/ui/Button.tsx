
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** 是否处于加载状态 */
  loading?: boolean;
  /** 按钮变体类型 */
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  /** 按钮大小 */
  size?: 'sm' | 'md' | 'lg';
}

/**
 * @component 基础按钮组件
 */
const Button: React.FC<ButtonProps> = ({ 
  children, 
  loading, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  disabled, 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-bold rounded-2xl transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-emerald-800 text-white hover:bg-emerald-900 shadow-lg",
    secondary: "bg-emerald-100 text-emerald-900 hover:bg-emerald-200",
    outline: "bg-transparent border-2 border-emerald-800 text-emerald-800 hover:bg-emerald-50",
    danger: "bg-red-500 text-white hover:bg-red-600"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-4 text-base",
    lg: "px-8 py-5 text-lg"
  };

  return (
    <button 
      disabled={disabled || loading}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {loading && <i className="fas fa-circle-notch fa-spin mr-2"></i>}
      {children}
    </button>
  );
};

export default Button;

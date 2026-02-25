
import React from 'react';

interface AlertProps {
  /** 提示类型 */
  type: 'success' | 'error' | 'info';
  /** 提示内容 */
  message: string;
  /** 是否显示 */
  show: boolean;
  /** 关闭回调 */
  onClose?: () => void;
}

/**
 * @component 信息提示组件
 */
const Alert: React.FC<AlertProps> = ({ type, message, show, onClose }) => {
  if (!show) return null;

  const styles = {
    success: "bg-emerald-100 border-emerald-200 text-emerald-800",
    error: "bg-red-100 border-red-200 text-red-800",
    info: "bg-blue-100 border-blue-200 text-blue-800"
  };

  const icons = {
    success: "fa-check-circle",
    error: "fa-exclamation-circle",
    info: "fa-info-circle"
  };

  return (
    <div className={`fixed top-6 left-1/2 -translate-x-1/2 z-[100] min-w-[300px] border-2 p-4 rounded-2xl shadow-xl flex items-center justify-between animate-fade-in ${styles[type]}`}>
      <div className="flex items-center">
        <i className={`fas ${icons[type]} mr-3 text-xl`}></i>
        <span className="font-bold">{message}</span>
      </div>
      {onClose && (
        <button onClick={onClose} className="ml-4 opacity-50 hover:opacity-100">
          <i className="fas fa-times"></i>
        </button>
      )}
    </div>
  );
};

export default Alert;

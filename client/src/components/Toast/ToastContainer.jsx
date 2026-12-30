import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { P } from '../../utils/palette';

export const ToastContainer = () => {
  const { toasts, theme } = useApp();
  const isLight = theme === 'light';

  const getToastStyle = (type) => {
    switch (type) {
      case 'danger':
        return {
          backgroundColor: isLight ? 'rgba(0, 113, 227, 0.95)' : 'rgba(56, 24, 32, 0.95)',
          borderColor: isLight ? 'rgba(230, 150, 170, 0.65)' : 'rgba(0, 113, 227, 0.45)',
          color: isLight ? '#662238' : '#F6E2E9',
          boxShadow: isLight ? '0 10px 25px -5px rgba(230, 150, 170, 0.3)' : '0 10px 25px -5px rgba(0, 0, 0, 0.5)'
        };
      case 'success':
        return {
          backgroundColor: isLight ? 'rgba(255, 255, 255, 0.97)' : 'rgba(38, 58, 46, 0.97)',
          borderColor: isLight ? '#0071E3' : 'rgba(0, 0, 0, 0.45)',
          color: isLight ? '#1D1D1F' : '#FFFFFF',
          boxShadow: isLight ? '0 10px 25px -5px rgba(0, 113, 227, 0.25)' : '0 10px 25px -5px rgba(0, 0, 0, 0.5)'
        };
      case 'warning':
        return {
          backgroundColor: isLight ? 'rgba(255, 255, 255, 0.97)' : 'rgba(48, 40, 28, 0.97)',
          borderColor: isLight ? 'rgba(217, 119, 6, 0.5)' : 'rgba(245, 158, 11, 0.4)',
          color: isLight ? '#78350F' : '#FEF3C7',
          boxShadow: isLight ? '0 10px 25px -5px rgba(217, 119, 6, 0.2)' : '0 10px 25px -5px rgba(0, 0, 0, 0.5)'
        };
      case 'info':
      default:
        return {
          backgroundColor: isLight ? 'rgba(255, 255, 255, 0.97)' : 'rgba(30, 48, 38, 0.97)',
          borderColor: isLight ? 'rgba(0, 0, 0, 0.6)' : 'rgba(0, 0, 0, 0.35)',
          color: isLight ? '#1D1D1F' : '#FFFFFF',
          boxShadow: isLight ? '0 10px 25px -5px rgba(0, 113, 227, 0.2)' : '0 10px 25px -5px rgba(0, 0, 0, 0.5)'
        };
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-2 pointer-events-none max-w-[280px] sm:max-w-xs w-full">
      {toasts.map(toast => {
        const style = getToastStyle(toast.type);
        return (
          <div
            key={toast.id}
            style={style}
            className="pointer-events-auto px-4 py-3 rounded-xl border flex items-center gap-2.5 animate-in slide-in-from-right-5 text-xs font-semibold w-full backdrop-blur-md transition-all"
          >
            {toast.type === 'danger' && <AlertCircle className="w-4 h-4 text-rose-500 flex-shrink-0" />}
            {toast.type === 'success' && <CheckCircle2 className="w-4 h-4 text-[#0071E3] flex-shrink-0" />}
            {toast.type === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0" />}
            {toast.type === 'info' && <Info className="w-4 h-4 text-[#0071E3] flex-shrink-0" />}
            <div className="flex-1 leading-snug">{toast.message}</div>
          </div>
        );
      })}
    </div>
  );
};

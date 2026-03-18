// components/ui/ToastAlert.tsx
import { useEffect } from 'react';
import Alert from './Alert'; // path tới file Alert.tsx của bạn

interface ToastAlertProps {
  variant: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  onClose: () => void;
  autoHide?: boolean;
  duration?: number; // milliseconds
}

export default function ToastAlert({
  variant,
  title,
  message,
  onClose,
  autoHide = true,
  duration = 5000,
}: ToastAlertProps) {
  useEffect(() => {
    if (!autoHide) return;

    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [autoHide, duration, onClose]);

  return (
    <div className="relative rounded-xl shadow-2xl max-w-md">
      {/* Nút đóng thủ công */}
      <button
        onClick={onClose}
        className="absolute top-3 right-3 z-10 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 text-2xl font-bold leading-none"
        aria-label="Đóng"
      >
        ×
      </button>

      {/* Props qua trực tiếp cho Alert gốc của bạn */}
      <Alert
        variant={variant}
        title={title}
        message={message}
        showLink={false} // không dùng link
      />
    </div>
  );
}
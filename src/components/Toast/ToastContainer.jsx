import React from 'react';
import { useToast } from '../../context/ToastContext';
import { FiCheckCircle, FiAlertCircle, FiInfo, FiX } from 'react-icons/fi';
import './Toast.css';

const ToastContainer = () => {
  const { toasts, removeToast } = useToast();

  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return <FiCheckCircle size={20} className="text-success" />;
      case 'danger':
        return <FiAlertCircle size={20} className="text-danger" />;
      case 'warning':
        return <FiAlertCircle size={20} className="text-warning" />;
      default:
        return <FiInfo size={20} className="text-info" />;
    }
  };

  return (
    <div className="toast-notification-container">
      {toasts.map((toast) => (
        <div 
          key={toast.id} 
          className={`toast-notification-item toast-${toast.type} shadow-lg d-flex align-items-center justify-content-between gap-3 p-3 mb-2 border-start border-4`}
          style={{
            borderColor: 
              toast.type === 'success' ? 'var(--color-success)' :
              toast.type === 'danger' ? 'var(--color-danger)' :
              toast.type === 'warning' ? 'var(--color-warning)' :
              'var(--color-info)'
          }}
        >
          <div className="d-flex align-items-center gap-2">
            {getIcon(toast.type)}
            <p className="toast-notification-message fw-medium mb-0">{toast.message}</p>
          </div>
          <button 
            type="button" 
            className="btn-toast-close border-0 bg-transparent p-0 d-flex text-muted hover-dark"
            onClick={() => removeToast(toast.id)}
          >
            <FiX size={16} />
          </button>
        </div>
      ))}
    </div>
  );
};

export default ToastContainer;

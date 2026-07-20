import React, { useEffect } from 'react';
import Button from '../Button/Button';

const Modal = ({
  show,
  title = "Confirm Action",
  children,
  onClose,
  onConfirm,
  confirmText = "Confirm",
  cancelText = "Cancel",
  confirmVariant = "danger",
  loading = false
}) => {
  // Prevent background scroll when modal is active
  useEffect(() => {
    if (show) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [show]);

  if (!show) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="modal-backdrop fade show" 
        onClick={onClose} 
        style={{ zIndex: 1040, backgroundColor: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(4px)' }}
      />
      
      {/* Modal dialog */}
      <div 
        className="modal fade show d-block" 
        tabIndex="-1" 
        role="dialog"
        style={{ zIndex: 1050 }}
      >
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content border-0 shadow-lg fade-in" style={{ borderRadius: '16px' }}>
            <div className="modal-header border-0 pb-0">
              <h5 className="modal-title fw-bold text-gradient">{title}</h5>
              <button 
                type="button" 
                className="btn-close" 
                aria-label="Close" 
                onClick={onClose}
                disabled={loading}
              />
            </div>
            
            <div className="modal-body py-4">
              {children}
            </div>
            
            <div className="modal-footer border-0 pt-0 d-flex gap-2 justify-content-end">
              <Button 
                variant="light" 
                onClick={onClose} 
                disabled={loading}
              >
                {cancelText}
              </Button>
              {onConfirm && (
                <Button 
                  variant={confirmVariant} 
                  onClick={onConfirm} 
                  loading={loading}
                >
                  {confirmText}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Modal;

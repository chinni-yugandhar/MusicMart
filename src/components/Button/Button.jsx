import React from 'react';

const Button = ({
  children,
  type = 'button',
  variant = 'primary', // primary, secondary, outline, danger, warning, success
  size = 'md', // sm, md, lg
  onClick,
  disabled = false,
  loading = false,
  className = '',
  ...props
}) => {
  const getVariantClass = () => {
    switch (variant) {
      case 'primary': return 'btn-primary-custom';
      case 'secondary': return 'btn-secondary-custom';
      case 'outline': return 'btn-outline-custom';
      case 'danger': return 'btn btn-danger';
      case 'warning': return 'btn btn-warning text-dark';
      case 'success': return 'btn btn-success';
      case 'light': return 'btn btn-light';
      default: return 'btn-primary-custom';
    }
  };

  const getSizeClass = () => {
    switch (size) {
      case 'sm': return 'btn-sm';
      case 'lg': return 'btn-lg';
      default: return '';
    }
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${getVariantClass()} ${getSizeClass()} d-inline-flex align-items-center justify-content-center gap-2 ${className}`}
      {...props}
    >
      {loading && (
        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
      )}
      {children}
    </button>
  );
};

export default Button;

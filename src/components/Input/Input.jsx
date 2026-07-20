import React from 'react';

const Input = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  required = false,
  disabled = false,
  className = '',
  rows = 3, // For textarea
  options = [], // For select dropdowns
  ...props
}) => {
  const isTextarea = type === 'textarea';
  const isSelect = type === 'select';

  const inputClass = `form-control ${error ? 'is-invalid' : ''} ${className}`;

  return (
    <div className="mb-3">
      {label && (
        <label htmlFor={name} className="form-label fw-semibold text-dark">
          {label} {required && <span className="text-danger">*</span>}
        </label>
      )}

      {isTextarea ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          className={inputClass}
          rows={rows}
          {...props}
        />
      ) : isSelect ? (
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={`form-select ${error ? 'is-invalid' : ''} ${className}`}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          className={inputClass}
          {...props}
        />
      )}

      {error && <div className="invalid-feedback fw-medium">{error}</div>}
    </div>
  );
};

export default Input;

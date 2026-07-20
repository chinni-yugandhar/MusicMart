import React from 'react';
import { FiSearch, FiX } from 'react-icons/fi';

const SearchBar = ({ value, onChange, onClear, placeholder = "Search products..." }) => {
  return (
    <div className="position-relative w-100">
      <span className="position-absolute start-0 top-0 h-100 px-3 d-flex align-items-center justify-content-center text-muted">
        <FiSearch size={18} />
      </span>
      <input
        type="text"
        className="form-control py-2 ps-5 pe-5 shadow-sm border border-light-subtle rounded-3"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ fontSize: '0.95rem' }}
      />
      {value && (
        <button
          type="button"
          onClick={onClear}
          className="position-absolute end-0 top-0 h-100 px-3 border-0 bg-transparent text-muted hover-dark d-flex align-items-center justify-content-center"
          aria-label="Clear Search"
        >
          <FiX size={16} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;

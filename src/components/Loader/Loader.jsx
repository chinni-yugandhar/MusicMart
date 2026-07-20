import React from 'react';

const Loader = ({ fullPage = false, size = 'md' }) => {
  const spinnerSize = size === 'sm' ? '1.5rem' : size === 'lg' ? '4rem' : '3rem';

  const content = (
    <div className="d-flex flex-column align-items-center justify-content-center gap-3 py-5">
      <div 
        className="spinner-border text-warning" 
        role="status" 
        style={{ width: spinnerSize, height: spinnerSize, borderWidth: '0.25em' }}
      >
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="text-muted fw-semibold mb-0" style={{ letterSpacing: '0.05em' }}>Loading MusicMart...</p>
    </div>
  );

  if (fullPage) {
    return (
      <div 
        className="d-flex align-items-center justify-content-center position-fixed top-0 start-0 w-100 h-100" 
        style={{ zIndex: 9999, background: 'var(--bg-light)' }}
      >
        {content}
      </div>
    );
  }

  return content;
};

export default Loader;

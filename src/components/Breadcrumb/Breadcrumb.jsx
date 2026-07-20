import React from 'react';
import { Link } from 'react-router-dom';
import { FiChevronRight, FiHome } from 'react-icons/fi';

const Breadcrumb = ({ items = [] }) => {
  return (
    <nav aria-label="breadcrumb" className="py-3 mb-4" style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
      <div className="container">
        <ol className="breadcrumb mb-0 align-items-center">
          <li className="breadcrumb-item d-flex align-items-center">
            <Link to="/" className="text-muted d-flex align-items-center gap-1 hover-primary text-decoration-none">
              <FiHome size={16} />
              <span>Home</span>
            </Link>
          </li>
          
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={index} className="breadcrumb-item d-flex align-items-center" aria-current={isLast ? "page" : undefined}>
                <span className="text-muted mx-2 d-flex align-items-center">
                  <FiChevronRight size={14} />
                </span>
                {isLast ? (
                  <span className="text-white fw-semibold text-truncate" style={{ maxWidth: '250px' }}>
                    {item.label}
                  </span>
                ) : (
                  <Link to={item.link} className="text-muted hover-primary text-truncate" style={{ maxWidth: '200px' }}>
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
};

export default Breadcrumb;

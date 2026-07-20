import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/Button/Button';
import { FiHome } from 'react-icons/fi';

const NotFound = () => {
  return (
    <div className="container py-5 my-5 d-flex justify-content-center">
      <div className="card border-0 card-premium p-5 text-center fade-in col-lg-7 col-md-9 shadow-lg">
        <div className="d-inline-flex align-items-center justify-content-center bg-dark bg-opacity-20 text-warning rounded-circle mb-4 mx-auto" style={{ width: '120px', height: '120px', border: '1px solid rgba(245, 158, 11, 0.2)' }}>
          <span className="display-4 fw-bold">404</span>
        </div>
        <h1 className="fw-extrabold display-6 text-white mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
          Page Not Found
        </h1>
        <p className="text-muted mx-auto mb-5" style={{ maxWidth: '500px' }}>
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable. Let's get you back to tuning your instrument!
        </p>
        
        <div className="d-flex justify-content-center gap-3">
          <Link to="/">
            <Button variant="secondary" className="rounded-pill px-4 py-3 btn-sm">
              <FiHome size={18} /> Return Home
            </Button>
          </Link>
          <Link to="/shop">
            <Button variant="outline" className="rounded-pill px-4 py-3 btn-sm">
              Browse Shop
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;

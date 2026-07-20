import React from 'react';
import { Link } from 'react-router-dom';
import { FiUser, FiShield, FiArrowRight } from 'react-icons/fi';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';

const AuthOptions = () => {
  return (
    <div className="pb-5">
      <Breadcrumb items={[{ label: 'Sign In Options', link: '/login-options' }]} />

      <div className="container py-5">
        <div className="text-center mb-5 fade-in">
          <span className="fs-1">🎵</span>
          <h2 className="display-6 fw-extrabold text-gradient mt-2" style={{ fontFamily: 'var(--font-heading)' }}>
            Welcome to MusicMart
          </h2>
          <p className="text-muted">Choose your portal to sign in or register an account</p>
        </div>

        <div className="row g-4 justify-content-center">
          {/* Customer Portal Card */}
          <div className="col-md-5 col-lg-4 col-xl-4 fade-in">
            <div className="card h-100 card-premium border-0 p-4 text-center d-flex flex-column justify-content-between">
              <div>
                <div className="d-inline-flex align-items-center justify-content-center bg-warning text-dark rounded-circle mb-4 p-4" style={{ width: '80px', height: '80px' }}>
                  <FiUser size={40} />
                </div>
                <h4 className="fw-bold text-light mb-3" style={{ fontFamily: 'var(--font-heading)' }}>Customer Portal</h4>
                <p className="text-muted fs-7 mb-4">
                  Shop instruments, track deliveries, submit reviews, and manage your wishlist.
                </p>
              </div>

              <div className="d-flex flex-column gap-3 mt-4">
                <Link to="/login?role=customer" className="btn btn-warning w-100 fw-bold py-3 rounded-3 text-dark d-flex align-items-center justify-content-center gap-2">
                  Sign In as Customer <FiArrowRight />
                </Link>
                <Link to="/register?role=customer" className="btn btn-outline-custom w-100 fw-bold py-3 rounded-3 d-flex align-items-center justify-content-center gap-2">
                  Create Customer Account
                </Link>
              </div>
            </div>
          </div>

          {/* Admin Portal Card */}
          <div className="col-md-5 col-lg-4 col-xl-4 fade-in" style={{ animationDelay: '0.15s' }}>
            <div className="card h-100 card-premium border-0 p-4 text-center d-flex flex-column justify-content-between">
              <div>
                <div className="d-inline-flex align-items-center justify-content-center bg-primary text-light rounded-circle mb-4 p-4" style={{ width: '80px', height: '80px', backgroundColor: 'var(--accent-color) !important' }}>
                  <FiShield size={40} />
                </div>
                <h4 className="fw-bold text-light mb-3" style={{ fontFamily: 'var(--font-heading)' }}>Admin Portal</h4>
                <p className="text-muted fs-7 mb-4">
                  Manage inventory catalog, fulfill orders, view customer settings, and read analytics reports.
                </p>
              </div>

              <div className="d-flex flex-column gap-3 mt-4">
                <Link to="/login?role=admin" className="btn btn-primary w-100 fw-bold py-3 rounded-3 text-white d-flex align-items-center justify-content-center gap-2" style={{ backgroundColor: 'var(--accent-color)', borderColor: 'var(--accent-color)' }}>
                  Sign In as Admin <FiArrowRight />
                </Link>
                <Link to="/register?role=admin" className="btn btn-outline-custom w-100 fw-bold py-3 rounded-3 d-flex align-items-center justify-content-center gap-2">
                  Register as Admin
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthOptions;

import React, { useState } from 'react';
import { Link, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useForm } from '../../hooks/useForm';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import { FiMail, FiLock, FiLogIn } from 'react-icons/fi';

const Login = () => {
  const { login, logout } = useAuth();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  
  // Extract role from query parameter, default to customer
  const portalRole = searchParams.get('role') || 'customer';

  // Find redirect path from location state
  const from = location.state?.from?.pathname || (portalRole === 'admin' ? '/admin' : '/');

  const validate = (values) => {
    const errors = {};
    if (!values.email) {
      errors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(values.email)) {
      errors.email = 'Please enter a valid email address';
    }
    if (!values.password) {
      errors.password = 'Password is required';
    } else if (values.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }
    return errors;
  };

  const { values, errors, handleChange, handleSubmit } = useForm(
    { email: '', password: '' },
    validate
  );

  const handleLoginSubmit = async (formValues) => {
    setLoading(true);
    try {
      const user = await login(formValues.email, formValues.password);
      
      // Enforce portal role verification
      if (portalRole === 'admin' && user.role !== 'admin') {
        logout();
        throw new Error('Unauthorized. This portal is only for Admin accounts.');
      }
      
      if (portalRole === 'customer' && user.role !== 'customer') {
        logout();
        throw new Error('This is the Customer Portal. Please sign in via the Admin Portal.');
      }

      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate(from, { replace: true });
      }
    } catch (err) {
      // Errors are handled inside AuthContext or custom thrown above
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5 my-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5 col-xl-4">
          <div className="card border-0 card-premium p-4 fade-in" style={{ boxShadow: '0 0 50px rgba(69, 224, 255, 0.12), var(--shadow-md)' }}>
            <div className="text-center mb-4">
              <span className="fs-1">🎵</span>
              <h3 className="fw-extrabold text-gradient mt-2" style={{ fontFamily: 'var(--font-heading)' }}>MusicMart</h3>
              <p className="text-muted text-capitalize">Sign in as {portalRole}</p>
            </div>

            <form onSubmit={handleSubmit(handleLoginSubmit)}>
              <div className="position-relative">
                <Input
                  label="Email Address"
                  name="email"
                  type="email"
                  placeholder="name@example.com"
                  value={values.email}
                  onChange={handleChange}
                  error={errors.email}
                  required
                />
              </div>

              <div className="position-relative">
                <Input
                  label="Password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  value={values.password}
                  onChange={handleChange}
                  error={errors.password}
                  required
                />
              </div>

              <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="form-check">
                  <input type="checkbox" className="form-check-input" id="remember" />
                  <label className="form-check-label text-muted fs-7" htmlFor="remember">Remember me</label>
                </div>
                <Link to="/forgot-password" className="text-warning fw-bold fs-7 text-decoration-none">
                  Forgot Password?
                </Link>
              </div>

              <Button
                type="submit"
                variant="primary"
                loading={loading}
                className="w-100 py-3 rounded-3"
              >
                <FiLogIn size={18} /> Sign In
              </Button>
            </form>

            <div className="text-center mt-4">
              <span className="text-muted fs-7">Don't have an account? </span>
              <Link to={`/register?role=${portalRole}`} className="text-warning fw-bold fs-7 text-decoration-none">
                Register Now
              </Link>
            </div>

            {/* Help Hint */}
            <div className="mt-4 p-3 rounded-3 text-center" style={{ fontSize: '0.8rem', backgroundColor: '#1e293b', border: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>
              <span className="text-muted fw-bold">Test Credentials:</span> <br />
              {portalRole === 'admin' ? (
                <>
                  <strong className="text-white">Admin:</strong> admin@musicmart.com / admin123
                </>
              ) : (
                <>
                  <strong className="text-white">User:</strong> user@musicmart.com / password123
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

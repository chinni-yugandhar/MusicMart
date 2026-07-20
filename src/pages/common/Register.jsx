import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useForm } from '../../hooks/useForm';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import { FiUserPlus } from 'react-icons/fi';

const Register = () => {
  const { register } = useAuth();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Extract role from search parameter, default to customer
  const portalRole = searchParams.get('role') || 'customer';

  const validate = (values) => {
    const errors = {};
    if (!values.name) {
      errors.name = 'Full name is required';
    }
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
    if (values.password !== values.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }
    return errors;
  };

  const { values, errors, handleChange, handleSubmit } = useForm(
    { name: '', email: '', password: '', confirmPassword: '' },
    validate
  );

  const handleRegisterSubmit = async (formValues) => {
    setLoading(true);
    try {
      await register(formValues.name, formValues.email, formValues.password, portalRole);
      
      // Redirect based on role registered
      if (portalRole === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (err) {
      // Errors handled in context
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
              <h3 className="fw-extrabold text-gradient mt-2" style={{ fontFamily: 'var(--font-heading)' }}>Join MusicMart</h3>
              <p className="text-muted text-capitalize">Register as {portalRole}</p>
            </div>

            <form onSubmit={handleSubmit(handleRegisterSubmit)}>
              <Input
                label="Full Name"
                name="name"
                type="text"
                placeholder="John Doe"
                value={values.name}
                onChange={handleChange}
                error={errors.name}
                required
              />

              <Input
                label="Email Address"
                name="email"
                type="email"
                placeholder="john@example.com"
                value={values.email}
                onChange={handleChange}
                error={errors.email}
                required
              />

              <Input
                label="Password"
                name="password"
                type="password"
                placeholder="Minimum 6 characters"
                value={values.password}
                onChange={handleChange}
                error={errors.password}
                required
              />

              <Input
                label="Confirm Password"
                name="confirmPassword"
                type="password"
                placeholder="Re-type password"
                value={values.confirmPassword}
                onChange={handleChange}
                error={errors.confirmPassword}
                required
              />

              <Button
                type="submit"
                variant="primary"
                loading={loading}
                className="w-100 py-3 rounded-3 mt-3"
              >
                <FiUserPlus size={18} /> Create Account
              </Button>
            </form>

            <div className="text-center mt-4">
              <span className="text-muted fs-7">Already have an account? </span>
              <Link to={`/login?role=${portalRole}`} className="text-warning fw-bold fs-7 text-decoration-none">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;

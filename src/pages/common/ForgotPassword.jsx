import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useForm } from '../../hooks/useForm';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import { FiChevronLeft, FiSend } from 'react-icons/fi';

const ForgotPassword = () => {
  const { forgotPassword } = useAuth();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const validate = (values) => {
    const errors = {};
    if (!values.email) {
      errors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(values.email)) {
      errors.email = 'Please enter a valid email address';
    }
    return errors;
  };

  const { values, errors, handleChange, handleSubmit } = useForm(
    { email: '' },
    validate
  );

  const handleResetSubmit = async (formValues) => {
    setLoading(true);
    try {
      await forgotPassword(formValues.email);
      setSuccess(true);
    } catch (err) {
      // Handled in context
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5 my-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5 col-xl-4">
          <div className="card border-0 card-premium p-4 fade-in">
            <div className="text-center mb-4">
              <span className="fs-1">🔑</span>
              <h3 className="fw-extrabold text-gradient mt-2" style={{ fontFamily: 'var(--font-heading)' }}>Forgot Password?</h3>
              <p className="text-muted">Enter your email to receive recovery instructions</p>
            </div>

            {success ? (
              <div className="text-center">
                <div className="alert alert-success fw-medium mb-4">
                  Recovery instructions sent! Check your inbox.
                </div>
                <Link to="/login" className="btn btn-warning w-100 fw-bold py-2 rounded-3 text-decoration-none text-dark">
                  Back to Sign In
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit(handleResetSubmit)}>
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

                <Button
                  type="submit"
                  variant="primary"
                  loading={loading}
                  className="w-100 py-3 rounded-3 mt-3"
                >
                  <FiSend size={16} /> Send Instructions
                </Button>
              </form>
            )}

            <div className="text-center mt-4">
              <Link to="/login" className="text-muted fs-7 text-decoration-none d-inline-flex align-items-center gap-1 hover-primary">
                <FiChevronLeft size={16} /> Back to Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;

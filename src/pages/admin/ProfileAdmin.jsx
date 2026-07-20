import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useForm } from '../../hooks/useForm';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import { FiUser, FiSave } from 'react-icons/fi';

const ProfileAdmin = () => {
  const { currentUser, updateProfile } = useAuth();
  const [loading, setLoading] = useState(false);

  const validate = (values) => {
    const errors = {};
    if (!values.name) errors.name = 'Full name is required';
    if (!values.phone) errors.phone = 'Phone number is required';
    if (!values.address) errors.address = 'Office Address is required';
    return errors;
  };

  const { values, errors, handleChange, handleSubmit } = useForm(
    {
      name: currentUser?.name || '',
      phone: currentUser?.phone || '',
      address: currentUser?.address || ''
    },
    validate
  );

  const handleProfileSubmit = async (formValues) => {
    setLoading(true);
    try {
      await updateProfile(currentUser.id, formValues.name, formValues.phone, formValues.address);
    } catch (err) {
      // Handled in context
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fade-in">
      <div className="mb-4">
        <h2 className="fw-extrabold text-gradient mb-0" style={{ fontFamily: 'var(--font-heading)' }}>
          Admin Profile
        </h2>
        <span className="text-muted fw-semibold">View and edit administrator contact details</span>
      </div>

      <div className="row justify-content-center">
        <div className="col-xl-8">
          <div className="card border-0 card-premium p-4">
            <div className="d-flex align-items-center gap-2 mb-4 pb-2 border-bottom border-secondary border-opacity-25">
              <FiUser size={20} className="text-warning" />
              <h5 className="fw-bold mb-0 text-white">Personal Information</h5>
            </div>

            <form onSubmit={handleSubmit(handleProfileSubmit)}>
              <Input
                label="Login Email"
                name="email"
                type="email"
                value={currentUser?.email}
                disabled
              />

              <Input
                label="Full Name"
                name="name"
                value={values.name}
                onChange={handleChange}
                error={errors.name}
                required
              />

              <Input
                label="Phone Extension"
                name="phone"
                value={values.phone}
                onChange={handleChange}
                error={errors.phone}
                required
              />

              <Input
                label="Office Address"
                name="address"
                type="textarea"
                value={values.address}
                onChange={handleChange}
                error={errors.address}
                rows={3}
                required
              />

              <div className="pt-3 border-top text-end">
                <Button
                  type="submit"
                  variant="primary"
                  loading={loading}
                  className="rounded-pill px-5 py-3"
                >
                  <FiSave size={16} /> Save Changes
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileAdmin;

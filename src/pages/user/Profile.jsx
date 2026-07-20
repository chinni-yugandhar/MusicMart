import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useForm } from '../../hooks/useForm';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import { FiUser, FiSave } from 'react-icons/fi';

const AVATARS = [
  { id: 'guitar', name: 'Guitarist', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' },
  { id: 'dj', name: 'DJ Mixer', url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80' },
  { id: 'keyboard', name: 'Synth Artist', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80' },
  { id: 'vocalist', name: 'Vocal Diva', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80' },
  { id: 'drummer', name: 'Electronic Drummer', url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80' }
];

const Profile = () => {
  const { currentUser, updateProfile } = useAuth();
  const [loading, setLoading] = useState(false);
  const [selectedAvatar, setSelectedAvatar] = useState(currentUser?.avatar || AVATARS[0].url);

  const validate = (values) => {
    const errors = {};
    if (!values.name) errors.name = 'Full name is required';
    if (!values.phone) errors.phone = 'Phone number is required';
    if (!values.address) errors.address = 'Default address is required';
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
      await updateProfile(currentUser.id, formValues.name, formValues.phone, formValues.address, selectedAvatar);
    } catch (err) {
      // Handled in context
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pb-5">
      <Breadcrumb items={[{ label: 'Profile', link: '/profile' }]} />

      <div className="container py-3">
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <div className="card border-0 card-premium p-4 fade-in">
              <div className="d-flex align-items-center gap-2 mb-4 pb-2 border-bottom border-secondary border-opacity-25">
                <FiUser size={24} className="text-warning" />
                <h4 className="fw-bold mb-0 text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                  Profile Settings
                </h4>
              </div>

              {/* Avatar Selector Panel */}
              <div className="text-center mb-4 p-3 bg-dark bg-opacity-25 rounded-4 border border-secondary border-opacity-10">
                <span className="text-muted d-block fw-bold fs-8 mb-2 uppercase tracking-wider">Choose Musician Avatar</span>
                <div className="d-flex justify-content-center gap-3 mb-3">
                  {AVATARS.map((av) => (
                    <div 
                      key={av.id} 
                      onClick={() => setSelectedAvatar(av.url)}
                      className="position-relative cursor-pointer rounded-circle"
                      style={{ 
                        width: '52px', 
                        height: '52px', 
                        border: selectedAvatar === av.url ? '3px solid var(--accent-color)' : '2px solid rgba(255,255,255,0.08)',
                        transform: selectedAvatar === av.url ? 'scale(1.1)' : 'scale(1)',
                        transition: 'all 0.2s ease-in-out'
                      }}
                      title={av.name}
                    >
                      <img src={av.url} alt={av.name} className="w-100 h-100 object-fit-cover rounded-circle" />
                    </div>
                  ))}
                </div>
                <div className="d-flex align-items-center justify-content-center gap-2">
                  <img src={selectedAvatar} alt="Active" className="rounded-circle border" style={{ width: '36px', height: '36px', borderColor: 'rgba(255,255,255,0.2)' }} />
                  <span className="text-white fw-bold fs-7">Active Avatar</span>
                </div>
              </div>

              <form onSubmit={handleSubmit(handleProfileSubmit)}>
                <Input
                  label="Registered Email"
                  name="email"
                  type="email"
                  value={currentUser?.email}
                  disabled
                />

                <Input
                  label="Full Name"
                  name="name"
                  placeholder="John Doe"
                  value={values.name}
                  onChange={handleChange}
                  error={errors.name}
                  required
                />

                <Input
                  label="Phone Number"
                  name="phone"
                  placeholder="123-456-7890"
                  value={values.phone}
                  onChange={handleChange}
                  error={errors.phone}
                  required
                />

                <Input
                  label="Shipping Address"
                  name="address"
                  type="textarea"
                  placeholder="Street address, apartment, ZIP code"
                  value={values.address}
                  onChange={handleChange}
                  error={errors.address}
                  rows={4}
                  required
                />

                <Button
                  type="submit"
                  variant="primary"
                  loading={loading}
                  className="px-4 py-3 rounded-pill mt-3 w-100"
                >
                  <FiSave size={16} /> Save Changes
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

import React, { useState } from 'react';
import { useForm } from '../../hooks/useForm';
import { useToast } from '../../context/ToastContext';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';

const Contact = () => {
  const { addToast } = useToast();
  const [loading, setLoading] = useState(false);

  const validate = (values) => {
    const errors = {};
    if (!values.name) errors.name = 'Name is required';
    if (!values.email) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(values.email)) {
      errors.email = 'Invalid email address';
    }
    if (!values.subject) errors.subject = 'Subject is required';
    if (!values.message) errors.message = 'Message is required';
    return errors;
  };

  const { values, errors, handleChange, resetForm, handleSubmit } = useForm(
    { name: '', email: '', subject: '', message: '' },
    validate
  );

  const handleContactSubmit = (formValues) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      addToast('Thank you for contacting us! We will get back to you shortly.', 'success');
      resetForm();
    }, 1500);
  };

  return (
    <div>
      <Breadcrumb items={[{ label: 'Contact Us', link: '/contact' }]} />
      
      <div className="container py-5">
        <div className="text-center mb-5 fade-in">
          <h2 className="display-6 fw-extrabold text-gradient" style={{ fontFamily: 'var(--font-heading)' }}>Get In Touch</h2>
          <p className="text-muted">Have a query? Drop us a line and our musical experts will answer you.</p>
        </div>

        <div className="row g-4 justify-content-between">
          {/* Contact Details */}
          <div className="col-lg-4">
            <div className="card-premium p-4 h-100">
              <h4 className="fw-bold mb-4 text-white" style={{ fontFamily: 'var(--font-heading)' }}>Contact Info</h4>
              
              <div className="d-flex flex-column gap-4">
                <div className="d-flex align-items-start gap-3">
                  <div className="p-3 bg-warning text-dark rounded-circle d-flex align-items-center justify-content-center">
                    <FiMapPin size={20} />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">Our Location</h6>
                    <span className="text-muted">100 Sound Avenue, Melody District, New York, NY 10001</span>
                  </div>
                </div>

                <div className="d-flex align-items-start gap-3">
                  <div className="p-3 bg-warning text-dark rounded-circle d-flex align-items-center justify-content-center">
                    <FiPhone size={20} />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">Phone Number</h6>
                    <span className="text-muted">+1 (555) 123-4567</span>
                  </div>
                </div>

                <div className="d-flex align-items-start gap-3">
                  <div className="p-3 bg-warning text-dark rounded-circle d-flex align-items-center justify-content-center">
                    <FiMail size={20} />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">Email Address</h6>
                    <span className="text-muted">support@musicmart.com</span>
                  </div>
                </div>
              </div>

              {/* Mock Map placeholder */}
              <div className="mt-4 overflow-hidden rounded-3 border" style={{ height: '180px' }}>
                <img 
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&auto=format&fit=crop&q=60" 
                  alt="Map Placeholder" 
                  className="w-100 h-100 object-fit-cover opacity-75"
                />
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-lg-7">
            <div className="card-premium p-4">
              <h4 className="fw-bold mb-4 text-white" style={{ fontFamily: 'var(--font-heading)' }}>Send Us a Message</h4>
              
              <form onSubmit={handleSubmit(handleContactSubmit)}>
                <div className="row">
                  <div className="col-md-6">
                    <Input
                      label="Your Name"
                      name="name"
                      placeholder="John Doe"
                      value={values.name}
                      onChange={handleChange}
                      error={errors.name}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <Input
                      label="Your Email"
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      value={values.email}
                      onChange={handleChange}
                      error={errors.email}
                      required
                    />
                  </div>
                </div>

                <Input
                  label="Subject"
                  name="subject"
                  placeholder="How can we help you?"
                  value={values.subject}
                  onChange={handleChange}
                  error={errors.subject}
                  required
                />

                <Input
                  label="Message"
                  name="message"
                  type="textarea"
                  placeholder="Enter your message detail..."
                  value={values.message}
                  onChange={handleChange}
                  error={errors.message}
                  rows={5}
                  required
                />

                <Button
                  type="submit"
                  variant="primary"
                  loading={loading}
                  className="px-4 py-3 rounded-3 mt-2"
                >
                  <FiSend size={16} /> Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

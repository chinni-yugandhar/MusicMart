import React from 'react';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';

const About = () => {
  return (
    <div>
      <Breadcrumb items={[{ label: 'About Us', link: '/about' }]} />
      
      <div className="container py-5">
        {/* Story Section */}
        <div className="row align-items-center mb-5 pb-lg-4 fade-in">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <h2 className="display-5 fw-extrabold text-gradient mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
              Our Story & Mission
            </h2>
            <p className="text-muted leading-relaxed mb-3">
              Founded in 2026, MusicMart was born out of a shared passion for music and technology. We believe that everyone, from bedroom beginners to touring professionals, deserves access to the finest musical gear with professional advice.
            </p>
            <p className="text-muted leading-relaxed">
              We curate a stunning selection of electric and acoustic guitars, keyboards, synthesizers, acoustic and electronic drums, brass, woodwinds, and studio monitoring gear. Quality is our standard, and sound is our specialty.
            </p>
          </div>
          <div className="col-lg-6">
            <img 
              src="https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=800&auto=format&fit=crop&q=60" 
              alt="Music Shop" 
              className="img-fluid rounded-4 shadow-md w-100 object-fit-cover" 
              style={{ maxHeight: '350px' }}
            />
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="row g-4 mt-5">
          <h3 className="text-center fw-extrabold mb-5 text-white" style={{ fontFamily: 'var(--font-heading)' }}>Why Choose MusicMart?</h3>
          
          <div className="col-md-4 text-center">
            <div className="card-premium p-4 h-100">
              <span className="fs-1 d-block mb-3">⭐</span>
              <h5 className="fw-bold mb-2 text-white">Premium Quality</h5>
              <p className="text-muted mb-0">We partner directly with leading brands like Fender, Yamaha, Gibson, and Roland to offer certified instruments.</p>
            </div>
          </div>
          
          <div className="col-md-4 text-center">
            <div className="card-premium p-4 h-100">
              <span className="fs-1 d-block mb-3">🚚</span>
              <h5 className="fw-bold mb-2 text-white">Safe Insured Delivery</h5>
              <p className="text-muted mb-0">Instruments are delicate. We pack them with military-grade safety material and ship with fully insured express couriers.</p>
            </div>
          </div>

          <div className="col-md-4 text-center">
            <div className="card-premium p-4 h-100">
              <span className="fs-1 d-block mb-3">🛠️</span>
              <h5 className="fw-bold mb-2 text-white">Professional Setups</h5>
              <p className="text-muted mb-0">Every guitar and wind instrument undergoes a complete structural setup and check by our experts before shipping.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

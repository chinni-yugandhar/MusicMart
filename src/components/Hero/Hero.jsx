import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../Button/Button';
import './Hero.css';

const Hero = () => {
  return (
    <div className="hero-banner position-relative d-flex align-items-center mb-5 overflow-hidden">
      {/* Background Image Overlay */}
      <div className="hero-background-img position-absolute top-0 start-0 w-100 h-100" />
      <div className="hero-gradient-overlay position-absolute top-0 start-0 w-100 h-100" />

      <div className="container position-relative z-3 py-5">
        <div className="row">
          <div className="col-lg-7 col-xl-6 text-light fade-in">
            {/* Tagline */}
            <span className="badge bg-warning text-dark fw-extrabold px-3 py-2 rounded-pill mb-3 text-uppercase tracking-wider" style={{ letterSpacing: '1.5px', fontSize: '0.75rem' }}>
              Explore the Sound of Excellence
            </span>
            
            {/* Title */}
            <h1 className="hero-title display-4 fw-extrabold text-white mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
              Unleash Your <br />
              <span className="text-warning">Musical Potential</span>
            </h1>
            
            {/* Subtitle */}
            <p className="hero-subtitle lead text-light-50 mb-4 fs-5" style={{ lineHeight: '1.6' }}>
              Find the perfect gear to express your creativity. Discover premium acoustic guitars, digital pianos, synthesizers, drum kits, and pro-audio accessories.
            </p>
            
            {/* Buttons */}
            <div className="d-flex flex-wrap gap-3">
              <Link to="/shop">
                <Button variant="secondary" size="lg" className="rounded-pill shadow-lg py-3 px-4">
                  Shop Instruments &rarr;
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" size="lg" className="btn-outline-white rounded-pill py-3 px-4 text-white">
                  Our Story
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Micro elements */}
      <div className="floating-musical-note note-1">🎵</div>
      <div className="floating-musical-note note-2">🎶</div>
      <div className="floating-musical-note note-3">🎸</div>
    </div>
  );
};

export default Hero;

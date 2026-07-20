import React from 'react';
import { Link } from 'react-router-dom';
import { FiFacebook, FiTwitter, FiInstagram, FiYoutube, FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="text-light pt-5 pb-3" style={{ backgroundColor: 'var(--bg-footer)', borderTop: 'var(--glass-border)' }}>
      <div className="container">
        <div className="row g-4 justify-content-between mb-5">
          {/* Brand Info */}
          <div className="col-lg-4 col-md-6">
            <Link className="d-flex align-items-center gap-2 text-decoration-none text-light mb-3" to="/">
              <span className="fs-3">🎵</span>
              <span className="fw-extrabold fs-4 h-auto" style={{ fontFamily: 'var(--font-heading)' }}>Music<span className="text-warning">Mart</span></span>
            </Link>
            <p className="text-muted-custom mb-4">
              Your one-stop destination for premium musical instruments. We provide guitars, keyboards, drums, wind instruments, and accessories with world-class support.
            </p>
            {/* Social Media icons */}
            <div className="d-flex gap-3">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-icon-btn"><FiFacebook size={18} /></a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-icon-btn"><FiTwitter size={18} /></a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-icon-btn"><FiInstagram size={18} /></a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="social-icon-btn"><FiYoutube size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h5 className="fw-bold text-white mb-3">Shop Categories</h5>
            <ul className="list-unstyled d-flex flex-column gap-2">
              <li><Link to="/shop?category=guitars" className="footer-link">Guitars</Link></li>
              <li><Link to="/shop?category=keyboards" className="footer-link">Keyboards</Link></li>
              <li><Link to="/shop?category=drums" className="footer-link">Drums & Percussion</Link></li>
              <li><Link to="/shop?category=winds" className="footer-link">Wind Instruments</Link></li>
              <li><Link to="/shop?category=accessories" className="footer-link">Accessories</Link></li>
            </ul>
          </div>

          {/* Support Links */}
          <div className="col-lg-2 col-md-6">
            <h5 className="fw-bold text-white mb-3">Customer Service</h5>
            <ul className="list-unstyled d-flex flex-column gap-2">
              <li><Link to="/about" className="footer-link">About Us</Link></li>
              <li><Link to="/contact" className="footer-link">Contact Us</Link></li>
              <li><Link to="/faq" className="footer-link">FAQs</Link></li>
              <li><a href="#privacy" className="footer-link">Privacy Policy</a></li>
              <li><a href="#terms" className="footer-link">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="col-lg-3 col-md-6">
            <h5 className="fw-bold text-white mb-3">Contact Store</h5>
            <ul className="list-unstyled d-flex flex-column gap-3 text-muted-custom">
              <li className="d-flex align-items-start gap-2">
                <FiMapPin className="text-warning mt-1" size={18} />
                <span>100 Sound Avenue, Melody District, New York, NY 10001</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <FiPhone className="text-warning" size={18} />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <FiMail className="text-warning" size={18} />
                <span>support@musicmart.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-secondary mb-4" />

        {/* Copyright */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
          <p className="mb-0 text-muted-custom text-center text-md-start">
            &copy; {new Date().getFullYear()} MusicMart. All rights reserved. Built with ❤️ for Musicians.
          </p>
          <div className="d-flex gap-3 text-muted-custom text-center">
            <span>Designed by Antigravity Junior Dev</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

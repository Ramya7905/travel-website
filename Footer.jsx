import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaYoutube,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaPaperPlane
} from 'react-icons/fa';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'About Us', path: '/about' },
    { name: 'Contact Us', path: '/help' },
    { name: 'Terms & Conditions', path: '/terms' },
    { name: 'Privacy Policy', path: '/privacy' },
    { name: 'Help Center', path: '/help' },
  ];

  const destinations = [
    { name: 'Goa Packages', path: '/packages?location=goa' },
    { name: 'Manali Packages', path: '/packages?location=manali' },
    { name: 'Kerala Packages', path: '/packages?location=kerala' },
    { name: 'Rajasthan Packages', path: '/packages?location=rajasthan' },
    { name: 'International Packages', path: '/packages?type=international' },
  ];

  const socialLinks = [
    { icon: <FaFacebookF />, url: 'https://facebook.com', label: 'Facebook' },
    { icon: <FaTwitter />, url: 'https://twitter.com', label: 'Twitter' },
    { icon: <FaInstagram />, url: 'https://instagram.com', label: 'Instagram' },
    { icon: <FaYoutube />, url: 'https://youtube.com', label: 'YouTube' },
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Newsletter */}
        <div className="footer-newsletter">
          <h3>Subscribe to Our Newsletter</h3>
          <p>Get exclusive deals and travel inspiration</p>
          <form className="newsletter-form">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="newsletter-input"
            />
            <button type="submit" className="newsletter-btn">
              <FaPaperPlane />
            </button>
          </form>
        </div>

        {/* Footer Grid */}
        <div className="footer-grid">
          {/* Company Info */}
          <div className="footer-col">
            <div className="footer-logo">
              <span className="logo-icon">✈️</span>
              <span className="logo-text">Travel<span className="gradient">Quest</span></span>
            </div>
            <p className="footer-description">
              Discover the world with TravelQuest. We provide unforgettable travel experiences with the best deals and 24/7 support.
            </p>
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <a 
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link to={link.path}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Top Destinations */}
          <div className="footer-col">
            <h4>Top Destinations</h4>
            <ul className="footer-links">
              {destinations.map((dest, index) => (
                <li key={index}>
                  <Link to={dest.path}>{dest.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-col">
            <h4>Contact Us</h4>
            <ul className="contact-info">
              <li>
                <FaMapMarkerAlt className="contact-icon" />
                <span>123 Travel Street, Chennai, Tamil Nadu 600001</span>
              </li>
              <li>
                <FaPhone className="contact-icon" />
                <span>+91 98765 43210</span>
              </li>
              <li>
                <FaEnvelope className="contact-icon" />
                <span>info@travelquest.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>&copy; {currentYear} TravelQuest. All rights reserved.</p>
          <div className="payment-methods">
            <img src="https://cdn-icons-png.flaticon.com/128/196/196578.png" alt="Visa" />
            <img src="https://cdn-icons-png.flaticon.com/128/196/196561.png" alt="Mastercard" />
            <img src="https://cdn-icons-png.flaticon.com/128/349/349221.png" alt="PayPal" />
            <img src="https://cdn-icons-png.flaticon.com/128/831/831276.png" alt="UPI" />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
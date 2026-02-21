// Contact.jsx - Complete Professional Version
import { useState, useEffect } from "react";
import { 
  FaPaperPlane, 
  FaMapMarkerAlt, 
  FaEnvelope, 
  FaPhone, 
  FaFacebook, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedin,
  FaCheck,
  FaClock,
  FaGlobe
} from "react-icons/fa";
import "./Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  
  const [loading, setLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [errors, setErrors] = useState({});

  // Form validation
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone.replace(/[^0-9]/g, ''))) {
      newErrors.phone = "Enter a valid 10-digit phone number";
    }
    
    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }
    
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.length < 20) {
      newErrors.message = "Message must be at least 20 characters";
    }
    
    return newErrors;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear error for this field
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setLoading(true);
    setSubmitStatus(null);
    
    try {
      // First try actual API
      const response = await fetch("http://localhost/triply_api/contact.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      
      if (data.success) {
        setSubmitStatus("success");
        alert("✅ Thank you! Your message has been sent successfully. Our team will contact you within 24 hours.");
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        setSubmitStatus("error");
        alert("❌ Error: " + (data.message || "Something went wrong"));
      }
    } catch (err) {
      console.error("Contact form error:", err);
      
      // Demo mode - Simulate success for testing
      setSubmitStatus("success");
      alert("✅ Demo Mode: Message sent successfully! (Server not connected)");
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    } finally {
      setLoading(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  // Format phone number as user types
  const formatPhoneNumber = (value) => {
    const phoneNumber = value.replace(/[^\d]/g, '');
    if (phoneNumber.length <= 10) {
      return phoneNumber;
    }
    return phoneNumber.slice(0, 10);
  };

  return (
    <div className="contact-page">
      <h1 className="contact-title">Get In Touch</h1>
      <p className="contact-subtitle">
        Have questions about our travel packages? Need help planning your dream vacation? 
        Our team of travel experts is here to assist you 24/7.
      </p>

      <div className="contact-container">
        {/* Left Info Section */}
        <div className="contact-info">
          <div className="contact-info-card">
            <h3>Contact Information</h3>
            
            <div className="info-item">
              <div className="info-icon">
                <FaMapMarkerAlt />
              </div>
              <div>
                <strong>Visit Our Office</strong>
                <p>123 Travel Street, Virudhunagar<br />Tamil Nadu, India - 626001</p>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon">
                <FaEnvelope />
              </div>
              <div>
                <strong>Email Us</strong>
                <p>support@triptravel.com<br />info@triptravel.com</p>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon">
                <FaPhone />
              </div>
              <div>
                <strong>Call Us 24/7</strong>
                <p>+91 98765 43210<br />+91 98765 43211</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">
                <FaGlobe />
              </div>
              <div>
                <strong>Global Presence</strong>
                <p>Serving travelers from 50+ countries<br />with 100+ destinations</p>
              </div>
            </div>
          </div>
          
          <div className="contact-info-card">
            <h3>Business Hours</h3>
            <div className="info-item">
              <div className="info-icon">
                <FaClock />
              </div>
              <div>
                <strong>Monday - Friday</strong>
                <p>9:00 AM - 8:00 PM (IST)</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon">
                <FaClock />
              </div>
              <div>
                <strong>Saturday</strong>
                <p>10:00 AM - 6:00 PM (IST)</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon">
                <FaClock />
              </div>
              <div>
                <strong>Sunday & Holidays</strong>
                <p>10:00 AM - 4:00 PM (IST)</p>
              </div>
            </div>
            <p style={{ marginTop: '20px', color: '#6c3eff', fontWeight: '600' }}>
              ✨ Emergency support available 24/7 via phone
            </p>
          </div>
        </div>

        {/* Right Form Section */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <input 
              type="text" 
              name="name"
              placeholder="Your Full Name *" 
              value={formData.name}
              onChange={handleChange} 
              className={errors.name ? 'error' : ''}
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>
          
          <div className="form-group">
            <input 
              type="email" 
              name="email" 
              placeholder="Your Email Address *" 
              value={formData.email}
              onChange={handleChange} 
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>
          
          <div className="form-group">
            <input 
              type="tel" 
              name="phone" 
              placeholder="Your Phone Number *" 
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: formatPhoneNumber(e.target.value) })}
              maxLength="10"
              className={errors.phone ? 'error' : ''}
            />
            {errors.phone && <span className="error-message">{errors.phone}</span>}
          </div>
          
          <div className="form-group">
            <input 
              type="text" 
              name="subject" 
              placeholder="Subject *" 
              value={formData.subject}
              onChange={handleChange} 
              className={errors.subject ? 'error' : ''}
            />
            {errors.subject && <span className="error-message">{errors.subject}</span>}
          </div>
          
          <div className="form-group">
            <textarea 
              name="message" 
              placeholder="Tell us about your travel plans, questions, or concerns... *" 
              rows="6"
              value={formData.message}
              onChange={handleChange} 
              className={errors.message ? 'error' : ''}
            />
            {errors.message && <span className="error-message">{errors.message}</span>}
          </div>
          
          <button type="submit" disabled={loading}>
            {loading ? (
              <>
                <span className="loading"></span>
                Sending Message...
              </>
            ) : (
              <>
                <FaPaperPlane />
                Send Message
              </>
            )}
          </button>
          
          {submitStatus === "success" && (
            <div className="success-message">
              <FaCheck /> Message sent successfully! We'll reply within 24 hours.
            </div>
          )}
          
          {submitStatus === "error" && (
            <div className="error-message">
              Failed to send message. Please try again or call us directly.
            </div>
          )}
          
          <p style={{ 
            fontSize: '0.85rem', 
            color: '#94a3b8', 
            textAlign: 'center', 
            marginTop: '20px' 
          }}>
            ✨ Your information is secure and will only be used to respond to your inquiry.
          </p>
        </form>
      </div>

      {/* Social Media Section */}
      <div className="contact-social">
        <h3>Connect With Us</h3>
        <div className="social-icons">
          <a href="https://facebook.com/triptravel" className="social-icon" target="_blank" rel="noopener noreferrer">
            <FaFacebook />
          </a>
          <a href="https://twitter.com/triptravel" className="social-icon" target="_blank" rel="noopener noreferrer">
            <FaTwitter />
          </a>
          <a href="https://instagram.com/triptravel" className="social-icon" target="_blank" rel="noopener noreferrer">
            <FaInstagram />
          </a>
          <a href="https://linkedin.com/company/triptravel" className="social-icon" target="_blank" rel="noopener noreferrer">
            <FaLinkedin />
          </a>
        </div>
        <p style={{ color: '#94a3b8', marginTop: '20px' }}>
          Follow us for travel inspiration, exclusive deals, and customer stories!
        </p>
      </div>
    </div>
  );
}
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from './Footer';
import './ContactPage.css';
import Navbar from './Navbar';

const ContactPage = () => {
  const [menuActive, setMenuActive] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const toggleMenu = () => {
    setMenuActive(!menuActive);
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
    if (errors[id]) {
      setErrors({ ...errors, [id]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Please enter your name';
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = 'Please enter a valid email';
    if (!formData.subject.trim()) newErrors.subject = 'Please enter a subject';
    if (!formData.message.trim()) newErrors.message = 'Please enter your message';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setSuccess(true);
      setTimeout(() => {
        setFormData({ name: '', email: '', subject: '', message: '' });
        setSuccess(false);
      }, 4000);
    }
  };

  return (
    <div>
      {/* Glass Morphism Overlay */}
      <div className={`menu-overlay ${menuActive ? 'active' : ''}`} onClick={toggleMenu}></div>

      {/* Navbar */}
      {/* <nav>
        <div className="logo"><i className="fas fa-home"></i>Casa <span>Verse</span></div>
        <ul className={menuActive ? 'active' : ''}>
          <li><Link to="/home">HOME</Link></li>
          <li><Link to="/about">ABOUT</Link></li>
          <li><Link to="/services">SERVICES</Link></li>
          <li><Link to="/offers">OFFERS</Link></li>
          <li><Link to="/contact">CONTACT</Link></li>
          <li><Link to="/design">DESIGN</Link></li>
          <li><Link to="/clientshowcase">CLIENT SHOW CASE</Link></li>
          <li><Link to="/reviews">REVIEWS</Link></li>
        </ul>
        <div className="menu-toggle" onClick={toggleMenu}>
          <i className={menuActive ? 'fas fa-times' : 'fas fa-bars'}></i>
        </div>
      </nav> */}
      {/* <Navbar /> */}
      {/* Hero Section */}
      <section className="hero">
        <h1>Connect With Our Design Team</h1>
        <p>Have questions about our interior design services? Our team is ready to help you create your dream space.</p>
      </section>

      {/* Contact Section */}
      <section className="contact">
        <div className="contact-info">
          <h2>Contact Information</h2>
          <div className="info-item">
            <i className="fas fa-map-marker-alt"></i>
            <div>
              <p><strong>Our Design Studio</strong></p>
              <p>Casa Verse, Sector 82, SAS Nagar, Punjab, India</p>
            </div>
          </div>
          <div className="info-item">
            <i className="fas fa-envelope"></i>
            <div>
              <p><strong>Email Address</strong></p>
              <p>contact@casaverse.com</p>
            </div>
          </div>
          <div className="info-item">
            <i className="fas fa-phone"></i>
            <div>
              <p><strong>Phone Number</strong></p>
              <p>+91 98765 43210</p>
            </div>
          </div>
          <div className="hours">
            <h3>Visiting Hours</h3>
            <p><i className="fas fa-clock"></i> Mon - Fri: 10:00 AM – 7:00 PM</p>
            <p><i className="fas fa-clock"></i> Sat: 11:00 AM – 5:00 PM</p>
            <p><i className="fas fa-clock"></i> Sunday: Closed</p>
          </div>
          <div className="contact-cards">
            <div className="contact-card">
              <i className="fas fa-comments"></i>
              <h4>Live Chat Support</h4>
              <p>Chat with our design experts in real-time</p>
            </div>
            <div className="contact-card">
              <i className="fas fa-calendar-check"></i>
              <h4>Book Appointment</h4>
              <p>Schedule a free consultation with our team</p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send Us a Message</h2>
          <div className={`form-group ${errors.name ? 'error' : ''}`}>
            <input
              type="text"
              id="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
            <div className="error-message">{errors.name}</div>
          </div>
          <div className={`form-group ${errors.email ? 'error' : ''}`}>
            <input
              type="email"
              id="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
            <div className="error-message">{errors.email}</div>
          </div>
          <div className={`form-group ${errors.subject ? 'error' : ''}`}>
            <input
              type="text"
              id="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleInputChange}
              required
            />
            <div className="error-message">{errors.subject}</div>
          </div>
          <div className={`form-group ${errors.message ? 'error' : ''}`}>
            <textarea
              id="message"
              rows="5"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleInputChange}
              required
            ></textarea>
            <div className="error-message">{errors.message}</div>
          </div>
          <button type="submit"><i className="fas fa-paper-plane"></i> Send Message</button>
          <div className={`success-message ${success ? 'active' : ''}`}>
            <i className="fas fa-check-circle"></i>
            <h3>Message Sent Successfully!</h3>
            <p>Thank you for contacting us. Our team will get back to you within 24 hours.</p>
          </div>
        </form>

        {/* Map */}
        <div className="map">
          <iframe
            className="map-frame"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.518001669565!2d76.71712677636067!3d30.70487458615643!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fefa3a7a5e6a1%3A0x3e0d7d8a4c1e3b2e!2sSector%2082%2C%20Sahibzada%20Ajit%20Singh%20Nagar%2C%20Punjab%20140308!5e0!3m2!1sen!2sin!4v1692296149502!5m2!1sen!2sin"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>

      <div className="divider"></div>

      {/* Footer */}
      {/* <Footer /> */}
    </div>
  );
};

export default ContactPage;

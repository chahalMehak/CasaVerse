import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Footer from './Footer';
import './BookConsultation.css';
import Navbar from './Navbar';

const BookConsultation = () => {
  const [menuActive, setMenuActive] = useState(false);
  const [navbarScrolled, setNavbarScrolled] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [userSelections, setUserSelections] = useState({
    bhk: null,
    rooms: null,
    roomType: null
  });
  const [formData, setFormData] = useState({
    service: '',
    date: '',
    time: '',
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [formSuccess, setFormSuccess] = useState(false);

  const basePrices = {
    1: 500000,
    2: 800000,
    3: 1200000,
    4: 1600000
  };

  const roomTypeMultipliers = {
    standard: 1.0,
    premium: 1.5,
    luxury: 2.0,
    deluxe: 2.5
  };

  useEffect(() => {
    const handleScroll = () => {
      setNavbarScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setMenuActive(!menuActive);
  };

  const handleSelection = (step, value) => {
    if (step === 1) {
      setUserSelections({ ...userSelections, bhk: value });
    } else if (step === 2) {
      setUserSelections({ ...userSelections, rooms: value });
    } else if (step === 3) {
      setUserSelections({ ...userSelections, roomType: value });
    }
  };

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const resetCalculator = () => {
    setCurrentStep(0);
    setUserSelections({ bhk: null, rooms: null, roomType: null });
  };

  const calculatePrice = () => {
    if (userSelections.bhk && userSelections.roomType) {
      const basePrice = basePrices[userSelections.bhk];
      const multiplier = roomTypeMultipliers[userSelections.roomType];
      return basePrice * multiplier;
    }
    return 0;
  };

  const formatCurrency = (num) => {
    return '₹' + num.toLocaleString('en-IN');
  };

  const handleFormChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
    if (formErrors[id]) {
      setFormErrors({ ...formErrors, [id]: '' });
    }
  };

  const validateField = (field, value) => {
    if (field === 'email' && value) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailPattern.test(value) ? '' : 'Please enter a valid email address';
    }
    if (field === 'phone' && value) {
      const phonePattern = /^[0-9]{10}$/;
      return phonePattern.test(value) ? '' : 'Please enter a valid phone number';
    }
    if (['service', 'date', 'time', 'name', 'email', 'phone'].includes(field) && !value.trim()) {
      return `Please ${field === 'email' ? 'enter a valid email address' : field === 'phone' ? 'enter a valid phone number' : `select ${field === 'service' ? 'a service' : field === 'date' ? 'a date' : field === 'time' ? 'a time' : 'your ' + field}`}`;
    }
    return '';
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const errors = {};
    Object.keys(formData).forEach(key => {
      if (['service', 'date', 'time', 'name', 'email', 'phone'].includes(key)) {
        const error = validateField(key, formData[key]);
        if (error) errors[key] = error;
      }
    });
    setFormErrors(errors);
    if (Object.keys(errors).length === 0) {
      setFormSuccess(true);
    }
  };

  const generateRoomOptions = () => {
    if (!userSelections.bhk) return [];
    const maxRooms = Math.min(parseInt(userSelections.bhk), 4);
    return Array.from({ length: maxRooms }, (_, i) => i + 1);
  };

  const totalPrice = calculatePrice();

  return (
    <div>
      {/* Navbar */}
      {/* <nav id="navbar" className={navbarScrolled ? 'scrolled' : ''}>
        <div className="logo"><i className="fas fa-home"></i>CASA<span>VERSE</span></div>
        <div className="menu-toggle" onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
        <ul className={menuActive ? 'show' : ''}>
          <li><Link to="/home">HOME</Link></li>
          <li><Link to="/about">ABOUT</Link></li>
          <li><Link to="/services">SERVICES</Link></li>
          <li><Link to="/offers">OFFERS</Link></li>
          <li><Link to="/contact">CONTACT</Link></li>
          <li><Link to="/design">DESIGN</Link></li>
          <li><Link to="/clientshowcase">CLIENT SHOW CASE</Link></li>
          <li><Link to="/reviews">REVIEWS</Link></li>
        </ul>
      </nav> */}
      {/* <Navbar /> */}
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-content">
          <h1>Transform Your Space with Expert Guidance</h1>
          <p>Book a consultation with our interior design experts and bring your vision to life</p>
          <a href="#booking-section" className="btn">Book Now</a>
        </div>
      </section>

      {/* Booking Process */}
      <section className="booking-process">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Choose a Service</h3>
              <p>Select from our range of consultation options that fit your needs</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Pick a Time</h3>
              <p>Select a date and time that works best for your schedule</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Consult & Transform</h3>
              <p>Meet with our experts and start your transformation journey</p>
            </div>
          </div>
        </div>
      </section>

      {/* Combined Calculator and Booking Form Section */}
      <section className="dual-section" id="booking-section">
        <div className="container">
          <h2 className="section-title">Plan Your Project</h2>
          <div className="dual-columns-container">
            {/* Price Calculator */}
            <div className="dual-column">
              <div className="calculator-container">
                <div className="calculator-header">
                  <h1>Casa Verse Price Calculator</h1>
                  <p>Estimate your project cost</p>
                </div>

                <div className="calculator-progress">
                  <div className={`progress-step ${currentStep >= 0 ? 'active' : ''} ${currentStep > 0 ? 'completed' : ''}`}>
                    <div className="step-number">1</div>
                    <div className="step-label">BHK Type</div>
                  </div>
                  <div className={`progress-step ${currentStep >= 1 ? 'active' : ''} ${currentStep > 1 ? 'completed' : ''}`}>
                    <div className="step-number">2</div>
                    <div className="step-label">Rooms</div>
                  </div>
                  <div className={`progress-step ${currentStep >= 2 ? 'active' : ''} ${currentStep > 2 ? 'completed' : ''}`}>
                    <div className="step-number">3</div>
                    <div className="step-label">Room Type</div>
                  </div>
                  <div className={`progress-step ${currentStep >= 3 ? 'active' : ''}`}>
                    <div className="step-number">4</div>
                    <div className="step-label">Estimate</div>
                  </div>
                </div>

                <div className="calculator-body">
                  {/* Step 1: BHK Selection */}
                  <div className={`calculator-step ${currentStep === 0 ? 'active' : ''}`}>
                    <h2 className="step-title">Select BHK Type</h2>
                    <div className="options-vertical">
                      {[1, 2, 3, 4, 5].map(bhk => (
                        <div
                          key={bhk}
                          className={`option-card ${userSelections.bhk == bhk ? 'selected' : ''}`}
                          onClick={() => handleSelection(1, bhk)}
                        >
                          <i className="fas fa-home"></i>
                          <h3>{bhk} BHK</h3>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Step 2: Room Selection */}
                  <div className={`calculator-step ${currentStep === 1 ? 'active' : ''}`}>
                    <h2 className="step-title">Select Number of Rooms</h2>
                    <div className="options-vertical">
                      {generateRoomOptions().map(rooms => (
                        <div
                          key={rooms}
                          className={`option-card ${userSelections.rooms == rooms ? 'selected' : ''}`}
                          onClick={() => handleSelection(2, rooms)}
                        >
                          <i className="fas fa-door-open"></i>
                          <h3>{rooms} Room{rooms > 1 ? 's' : ''}</h3>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Step 3: Room Type Selection */}
                  <div className={`calculator-step ${currentStep === 2 ? 'active' : ''}`}>
                    <h2 className="step-title">Select Room Types</h2>
                    <div className="options-vertical">
                      {Object.entries(roomTypeMultipliers).map(([type, multiplier]) => (
                        <div
                          key={type}
                          className={`option-card ${userSelections.roomType === type ? 'selected' : ''}`}
                          onClick={() => handleSelection(3, type)}
                        >
                          <i className="fas fa-couch"></i>
                          <h3>{type.charAt(0).toUpperCase() + type.slice(1)}</h3>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Step 4: Results */}
                  <div className={`calculator-step ${currentStep === 3 ? 'active' : ''}`}>
                    <div className="result-container">
                      <h2 className="result-title">Your Estimated Price</h2>
                      <div className="price-display">{formatCurrency(totalPrice)}</div>

                      <div className="price-breakdown">
                        <h3>Price Breakdown</h3>
                        <div className="breakdown-item">
                          <span>Base Price ({userSelections.bhk} BHK):</span>
                          <span>{formatCurrency(basePrices[userSelections.bhk] || 0)}</span>
                        </div>
                        <div className="breakdown-item">
                          <span>Room Type Multiplier:</span>
                          <span>x{roomTypeMultipliers[userSelections.roomType] || 1.0}</span>
                        </div>
                        <div className="breakdown-item">
                          <span>Total Price:</span>
                          <span>{formatCurrency(totalPrice)}</span>
                        </div>
                      </div>

                      <button className="calc-btn btn-restart" onClick={resetCalculator}>Start Over</button>
                    </div>
                  </div>
                </div>

                <div className="calculator-footer">
                  <button className="calc-btn btn-prev" onClick={prevStep} disabled={currentStep === 0}>Previous</button>
                  {currentStep < 3 && (
                    <button className="calc-btn btn-next" onClick={nextStep} disabled={
                      (currentStep === 0 && !userSelections.bhk) ||
                      (currentStep === 1 && !userSelections.rooms) ||
                      (currentStep === 2 && !userSelections.roomType)
                    }>Next</button>
                  )}
                </div>
              </div>
            </div>

            {/* Booking Form */}
            <div className="dual-column">
              <div className="booking-form-container">
                <h2 className="section-title">Book Your Consultation</h2>
                {!formSuccess ? (
                  <form onSubmit={handleFormSubmit}>
                    <div className="form-group">
                      <label htmlFor="service">Select Service *</label>
                      <select
                        className={`form-control ${formErrors.service ? 'error' : ''}`}
                        id="service"
                        value={formData.service}
                        onChange={handleFormChange}
                        required
                      >
                        <option value="">-- Please choose a service --</option>
                        <option value="initial">Initial Design Consultation - $150</option>
                        <option value="full">Full Room Design Package - $500</option>
                        <option value="refresh">Design Review & Refresh - $300</option>
                      </select>
                      <div className="error-message">{formErrors.service}</div>
                    </div>
                    <div className="form-group">
                      <label htmlFor="date">Preferred Date *</label>
                      <input
                        type="date"
                        className={`form-control ${formErrors.date ? 'error' : ''}`}
                        id="date"
                        value={formData.date}
                        onChange={handleFormChange}
                        min={new Date().toISOString().split('T')[0]}
                        required
                      />
                      <div className="error-message">{formErrors.date}</div>
                    </div>
                    <div className="form-group">
                      <label htmlFor="time">Preferred Time *</label>
                      <select
                        className={`form-control ${formErrors.time ? 'error' : ''}`}
                        id="time"
                        value={formData.time}
                        onChange={handleFormChange}
                        required
                      >
                        <option value="">-- Select a time --</option>
                        <option value="9:00">9:00 AM</option>
                        <option value="10:30">10:30 AM</option>
                        <option value="12:00">12:00 PM</option>
                        <option value="14:00">2:00 PM</option>
                        <option value="15:30">3:30 PM</option>
                        <option value="17:00">5:00 PM</option>
                      </select>
                      <div className="error-message">{formErrors.time}</div>
                    </div>
                    <div className="form-group">
                      <label htmlFor="name">Your Name *</label>
                      <input
                        type="text"
                        className={`form-control ${formErrors.name ? 'error' : ''}`}
                        id="name"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={handleFormChange}
                        required
                      />
                      <div className="error-message">{formErrors.name}</div>
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email Address *</label>
                      <input
                        type="email"
                        className={`form-control ${formErrors.email ? 'error' : ''}`}
                        id="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleFormChange}
                        required
                      />
                      <div className="error-message">{formErrors.email}</div>
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number *</label>
                      <input
                        type="tel"
                        className={`form-control ${formErrors.phone ? 'error' : ''}`}
                        id="phone"
                        placeholder="Enter your phone number"
                        value={formData.phone}
                        onChange={handleFormChange}
                        required
                      />
                      <div className="error-message">{formErrors.phone}</div>
                    </div>
                    <div className="form-group">
                      <label htmlFor="message">Special Requests or Notes</label>
                      <textarea
                        className="form-control"
                        id="message"
                        rows="4"
                        placeholder="Tell us about your project or any specific requirements"
                        value={formData.message}
                        onChange={handleFormChange}
                      ></textarea>
                    </div>
                    <button type="submit" className="btn btn-block">Book Consultation</button>
                  </form>
                ) : (
                  <div className="form-success">
                    <i className="fas fa-check-circle"></i>
                    <h3>Thank You for Your Booking!</h3>
                    <p>We have received your consultation request and will contact you shortly to confirm your appointment.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      {/* <Footer /> */}
    </div>
  );
};

export default BookConsultation;

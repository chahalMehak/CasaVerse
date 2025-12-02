import React, { useState } from 'react';

const DesignerLoginPage = ({ setCurrentPage }) => {
  const [activeForm, setActiveForm] = useState('signup'); // 'signup', 'login', 'forgot', 'success'
  const [signupData, setSignupData] = useState({ name: '', email: '', specialty: '', password: '', confirmPassword: '' });
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [forgotEmail, setForgotEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validatePassword = (password) => {
    const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return re.test(password);
  };

  const getPasswordStrength = (password) => {
    if (password.length === 0) return 0;
    if (password.length < 6) return 1;
    if (password.length < 8) return 2;
    if (validatePassword(password)) return 3;
    return 2;
  };

  const updatePasswordStrength = (password) => {
    const strength = getPasswordStrength(password);
    setPasswordStrength(strength);
  };

  const showError = (field, message) => {
    setErrors(prev => ({ ...prev, [field]: message }));
  };

  const clearError = (field) => {
    setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const clearAllErrors = () => {
    setErrors({});
  };

  const toggleForm = (form) => {
    setActiveForm(form);
    setShowSuccess(false);
    clearAllErrors();
    if (form === 'signup') {
      setSignupData({ name: '', email: '', specialty: '', password: '', confirmPassword: '' });
    } else if (form === 'login') {
      setLoginData({ email: '', password: '' });
    } else if (form === 'forgot') {
      setForgotEmail('');
    }
  };

  const handleSignupChange = (e) => {
    const { name, value } = e.target;
    setSignupData(prev => ({ ...prev, [name]: value }));
    if (name === 'password') {
      updatePasswordStrength(value);
    }
    clearError(name);
  };

  const handleSignupBlur = (e) => {
    const { name, value } = e.target;
    switch (name) {
      case 'name':
        if (value.trim().length < 2) {
          showError('name', 'Name must be at least 2 characters');
        }
        break;
      case 'email':
        if (!validateEmail(value)) {
          showError('email', 'Please enter a valid email address');
        }
        break;
      case 'specialty':
        if (value === '') {
          showError('specialty', 'Please select your design specialty');
        }
        break;
      case 'password':
        if (!validatePassword(value)) {
          showError('password', 'Password must be at least 8 characters with uppercase, lowercase, and number');
        }
        break;
      case 'confirmPassword':
        if (value !== signupData.password) {
          showError('confirmPassword', 'Passwords do not match');
        }
        break;
      default:
        break;
    }
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    let isValid = true;

    if (signupData.name.trim().length < 2) {
      showError('name', 'Name must be at least 2 characters');
      isValid = false;
    }

    if (!validateEmail(signupData.email)) {
      showError('email', 'Please enter a valid email address');
      isValid = false;
    }

    if (signupData.specialty === '') {
      showError('specialty', 'Please select your design specialty');
      isValid = false;
    }

    if (!validatePassword(signupData.password)) {
      showError('password', 'Password must be at least 8 characters with uppercase, lowercase, and number');
      isValid = false;
    }

    if (signupData.confirmPassword !== signupData.password) {
      showError('confirmPassword', 'Passwords do not match');
      isValid = false;
    }

    if (!document.getElementById('agree-terms').checked) {
      showError('terms', 'You must agree to the terms and conditions');
      isValid = false;
    }

    if (isValid) {
      console.log('Signup attempt:', signupData);
      setSuccessMessage('Your designer account has been created successfully! Welcome to CasaVerse.');
      setShowSuccess(true);
      setActiveForm('success');
    }
  };

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData(prev => ({ ...prev, [name]: value }));
    clearError(name);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    let isValid = true;

    if (!validateEmail(loginData.email)) {
      showError('login-email', 'Please enter a valid email address');
      isValid = false;
    }

    if (loginData.password.length === 0) {
      showError('login-password', 'Please enter your password');
      isValid = false;
    }

    if (isValid) {
      console.log('Login attempt:', loginData);
      setSuccessMessage('Login successful! Redirecting to your designer dashboard...');
      setShowSuccess(true);
      setActiveForm('success');

      // keep auto redirect but now with nicer UI
      setTimeout(() => {
        setCurrentPage('designer-dashboard');
      }, 2000);
    }
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    if (!validateEmail(forgotEmail)) {
      showError('forgot-email', 'Please enter a valid email address');
      return;
    }
    console.log('Password reset requested for:', forgotEmail);
    setSuccessMessage('Password reset link sent to your email!');
    setShowSuccess(true);
    setActiveForm('success');
  };

  const handleContinue = () => {
    setCurrentPage('dashboard');
  };

  const handleSocialClick = (platform) => {
    alert(`${platform} login would be implemented here`);
  };

  const getStrengthClass = () => {
    if (passwordStrength === 0) return '';
    if (passwordStrength === 1) return 'strength-weak';
    if (passwordStrength === 2) return 'strength-medium';
    return 'strength-strong';
  };

  const isLoginSuccess = successMessage.includes('Login successful');

  return (
    <div>
      <style>{`
        :root {
          --primary-color: #7a4b2b;
          --secondary-color: #c7922b;
          --accent-color: #8a6d3b;
          --dark-color: #3a2c1a;
          --light-color: #f9f5f0;
          --text-color: #333;
          --white: #ffffff;
          --error-color: #e74c3c;
          --success-color: #27ae60;
        }
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        body {
          background: var(--light-color);
          color: var(--text-color);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow-x: hidden;
        }
        
        .container {
          display: flex;
          width: 100%;
          max-width: 1200px;
          min-height: 700px;
          background: white;
          border-radius: 25px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
          margin: 2rem;
        }
        
        .designer-side {
          flex: 1;
          background: url('https://i.pinimg.com/736x/db/95/21/db95211d87e3c41c8fd996c470d9aff1.jpg');
          background-size: cover;
          background-position: center;
          color: white;
          padding: 3rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }
        
        .designer-side::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.4);
        }
        
        .logo {
          display: flex;
          align-items: center;
          margin-bottom: 2rem;
          font-size: 1.8rem;
          font-weight: 700;
          z-index: 1;
        }
        
        .logo i {
          margin-right: 10px;
          color: var(--secondary-color);
        }
        
        .logo span {
          color: var(--secondary-color);
        }
        
        .designer-side h1 {
          font-size: 2.5rem;
          margin-bottom: 1rem;
          z-index: 1;
        }
        
        .designer-side p {
          font-size: 1.1rem;
          margin-bottom: 2rem;
          opacity: 0.9;
          z-index: 1;
        }
        
        .features {
          list-style: none;
          margin-top: 2rem;
          z-index: 1;
        }
        
        .features li {
          padding: 0.8rem 0;
          display: flex;
          align-items: center;
        }
        
        .features li i {
          margin-right: 10px;
          color: var(--secondary-color);
          font-size: 1.2rem;
        }
        
        .auth-side {
          flex: 1;
          padding: 3rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
        }
        
        .form-container {
          width: 100%;
          max-width: 400px;
          margin: 0 auto;
        }
        
        .form-toggle {
          display: flex;
          margin-bottom: 2rem;
          background: rgba(122, 75, 43, 0.1);
          border-radius: 50px;
          padding: 5px;
        }
        
        .toggle-btn {
          flex: 1;
          padding: 0.8rem 1rem;
          text-align: center;
          background: transparent;
          border: none;
          border-radius: 50px;
          font-weight: 600;
          cursor: pointer;
          color: var(--primary-color);
        }
        
        .toggle-btn.active {
          background: var(--primary-color);
          color: white;
        }
        
        .form-title {
          font-size: 1.8rem;
          margin-bottom: 1.5rem;
          color: var(--dark-color);
          text-align: center;
        }
        
        .social-login {
          display: flex;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }
        
        .social-btn {
          flex: 1;
          padding: 0.8rem;
          border: 1px solid rgba(122, 75, 43, 0.2);
          border-radius: 10px;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          cursor: pointer;
          font-weight: 500;
        }
        
        .divider {
          text-align: center;
          margin: 1.5rem 0;
          position: relative;
          color: var(--accent-color);
        }
        
        .divider::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 0;
          width: 45%;
          height: 1px;
          background: rgba(122, 75, 43, 0.2);
        }
        
        .divider::after {
          content: '';
          position: absolute;
          top: 50%;
          right: 0;
          width: 45%;
          height: 1px;
          background: rgba(122, 75, 43, 0.2);
        }
        
        .form-group {
          margin-bottom: 1.5rem;
          position: relative;
        }
        
        .form-label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 500;
          color: var(--dark-color);
        }
        
        .input-with-icon {
          position: relative;
        }
        
        .form-input {
          width: 100%;
          padding: 1rem 1rem 1rem 3rem;
          border: 1px solid rgba(122, 75, 43, 0.2);
          border-radius: 10px;
          font-size: 1rem;
          background: white;
        }
        
        .form-input:focus {
          outline: none;
          border-color: var(--primary-color);
        }
        
        .form-input.error {
          border-color: var(--error-color);
        }
        
        .form-input.success {
          border-color: var(--success-color);
        }
        
        .input-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--accent-color);
        }
        
        .error-message {
          color: var(--error-color);
          font-size: 0.8rem;
          margin-top: 0.3rem;
        }
        
        .checkbox-group {
          display: flex;
          align-items: center;
          margin-bottom: 1.5rem;
        }
        
        .checkbox-group input {
          margin-right: 0.5rem;
        }
        
        .checkbox-group label {
          font-size: 0.9rem;
          color: var(--primary-color);
        }
        
        .checkbox-group label a {
          color: var(--secondary-color);
          text-decoration: none;
        }
        
        .forgot-password {
          text-align: right;
          margin-bottom: 1.5rem;
        }
        
        .forgot-password a {
          color: var(--primary-color);
          text-decoration: none;
          font-size: 0.9rem;
        }
        
        .submit-btn {
          width: 100%;
          padding: 1rem;
          background: var(--primary-color);
          color: white;
          border: none;
          border-radius: 10px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
        }
        
        .submit-btn:disabled {
          background: #cccccc;
          cursor: not-allowed;
        }
        
        .form-footer {
          text-align: center;
          margin-top: 2rem;
          color: var(--primary-color);
        }
        
        .form-footer a {
          color: var(--secondary-color);
          text-decoration: none;
          font-weight: 600;
        }
        
        .form-page {
          display: none;
        }
        
        .form-page.active {
          display: block;
        }
        
        /* SUCCESS STATE – nicer UI/UX */
        .success-message {
          display: none;
          text-align: center;
          padding: 2.5rem 2rem;
          border-radius: 20px;
          margin-top: 1rem;
          background: linear-gradient(135deg, #fdf7f0, #f2e1ce);
          box-shadow: 0 18px 40px rgba(0, 0, 0, 0.08);
          position: relative;
          overflow: hidden;
          animation: popIn 0.45s ease-out;
        }
        
        .success-message::before {
          content: '';
          position: absolute;
          width: 180%;
          height: 180%;
          top: -40%;
          left: -40%;
          background: radial-gradient(circle at top, rgba(199,146,43,0.25), transparent 55%);
          opacity: 0.8;
          pointer-events: none;
        }
        
        .success-message.active {
          display: block;
        }
        
        .success-message i {
          font-size: 3rem;
          color: var(--secondary-color);
          margin-bottom: 1rem;
          z-index: 1;
          position: relative;
        }
        
        .success-message h3 {
          margin-bottom: 0.3rem;
          color: var(--dark-color);
          position: relative;
          z-index: 1;
        }
        
        .success-main-text {
          margin-bottom: 0.5rem;
          color: var(--primary-color);
          font-size: 0.95rem;
          position: relative;
          z-index: 1;
        }
        
        .success-subtext {
          font-size: 0.85rem;
          margin-bottom: 1.2rem;
          opacity: 0.8;
          position: relative;
          z-index: 1;
        }
        
        .loading-bar {
          width: 100%;
          height: 4px;
          border-radius: 999px;
          background: rgba(122, 75, 43, 0.15);
          overflow: hidden;
          margin-top: 0.5rem;
          position: relative;
          z-index: 1;
        }
        
        .loading-bar-inner {
          height: 100%;
          width: 0%;
          background: linear-gradient(90deg, var(--secondary-color), var(--primary-color));
          animation: loadingProgress 2s forwards;
        }
        
        @keyframes loadingProgress {
          from { width: 0%; }
          to { width: 100%; }
        }
        
        @keyframes popIn {
          0% {
            opacity: 0;
            transform: translateY(10px) scale(0.96);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        
        .password-strength {
          margin-top: 0.5rem;
          height: 4px;
          border-radius: 2px;
          background: #e0e0e0;
          overflow: hidden;
        }
        
        .strength-bar {
          height: 100%;
          width: 0%;
          transition: width 0.3s;
        }
        
        .strength-weak {
          background: var(--error-color);
          width: 33%;
        }
        
        .strength-medium {
          background: #f39c12;
          width: 66%;
        }
        
        .strength-strong {
          background: var(--success-color);
          width: 100%;
        }
        
        @media (max-width: 900px) {
          .container {
            flex-direction: column;
            margin: 1rem;
          }
          .designer-side {
            padding: 2rem;
          }
          .auth-side {
            padding: 2rem;
          }
        }
        
        @media (max-width: 480px) {
          .social-login {
            flex-direction: column;
          }
          .designer-side h1 {
            font-size: 2rem;
          }
        }
      `}</style>
      <div className="container">
        <div className="designer-side">
          <div className="logo">
            <i className="fas fa-home"></i>Casa <span>Verse</span>
          </div>
          <h1>Designer Portal</h1>
          <p>Join our exclusive community of professional interior designers and architects. Showcase your portfolio, connect with premium clients, and grow your design business.</p>
          <ul className="features">
            <li><i className="fas fa-check-circle"></i> Showcase your portfolio to thousands of potential clients</li>
            <li><i className="fas fa-check-circle"></i> Manage projects and client communications in one place</li>
            <li><i className="fas fa-check-circle"></i> Get discovered through our premium designer directory</li>
            <li><i className="fas fa-check-circle"></i> Access exclusive design resources and tools</li>
            <li><i className="fas fa-check-circle"></i> Receive premium project leads matching your expertise</li>
          </ul>
        </div>

        <div className="auth-side">
          <div className="form-container">
            <div className="form-toggle">
              <button 
                className={`toggle-btn ${activeForm === 'signup' ? 'active' : ''}`} 
                onClick={() => toggleForm('signup')}
              >
                Sign Up
              </button>
              <button 
                className={`toggle-btn ${activeForm === 'login' ? 'active' : ''}`} 
                onClick={() => toggleForm('login')}
              >
                Login
              </button>
            </div>

            {activeForm === 'signup' && (
              <div className="form-page active">
                <h2 className="form-title">Join CasaVerse</h2>

                <div className="social-login">
                  <button className="social-btn" onClick={() => handleSocialClick('Google')}>
                    <i className="fab fa-google"></i> Google
                  </button>
                  <button className="social-btn" onClick={() => handleSocialClick('LinkedIn')}>
                    <i className="fab fa-linkedin-in"></i> LinkedIn
                  </button>
                </div>

                <div className="divider">or sign up with email</div>

                <form onSubmit={handleSignupSubmit}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="signup-name">Full Name</label>
                    <div className="input-with-icon">
                      <i className="fas fa-user input-icon"></i>
                      <input 
                        type="text" 
                        id="signup-name" 
                        name="name"
                        className={`form-input ${errors.name ? 'error' : ''}`} 
                        placeholder="Your full name"
                        value={signupData.name}
                        onChange={handleSignupChange}
                        onBlur={handleSignupBlur}
                        required
                      />
                    </div>
                    {errors.name && <div className="error-message">{errors.name}</div>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="signup-email">Email Address</label>
                    <div className="input-with-icon">
                      <i className="fas fa-envelope input-icon"></i>
                      <input 
                        type="email" 
                        id="signup-email" 
                        name="email"
                        className={`form-input ${errors.email ? 'error' : ''}`} 
                        placeholder="your@email.com"
                        value={signupData.email}
                        onChange={handleSignupChange}
                        onBlur={handleSignupBlur}
                        required
                      />
                    </div>
                    {errors.email && <div className="error-message">{errors.email}</div>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="signup-specialty">Design Specialty</label>
                    <div className="input-with-icon">
                      <i className="fas fa-pencil-ruler input-icon"></i>
                      <select 
                        id="signup-specialty" 
                        name="specialty"
                        className={`form-input ${errors.specialty ? 'error' : ''}`} 
                        value={signupData.specialty}
                        onChange={handleSignupChange}
                        onBlur={handleSignupBlur}
                        required
                      >
                        <option value="">Select your specialty</option>
                        <option value="residential">Residential Interior Design</option>
                        <option value="commercial">Commercial Interior Design</option>
                        <option value="hospitality">Hospitality Design</option>
                        <option value="office">Office Design</option>
                        <option value="sustainable">Sustainable Design</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    {errors.specialty && <div className="error-message">{errors.specialty}</div>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="signup-password">Password</label>
                    <div className="input-with-icon">
                      <i className="fas fa-lock input-icon"></i>
                      <input 
                        type="password" 
                        id="signup-password" 
                        name="password"
                        className={`form-input ${errors.password ? 'error' : ''}`} 
                        placeholder="Create a password"
                        value={signupData.password}
                        onChange={handleSignupChange}
                        onBlur={handleSignupBlur}
                        required
                      />
                    </div>
                    <div className="password-strength">
                      <div className={`strength-bar ${getStrengthClass()}`}></div>
                    </div>
                    {errors.password && <div className="error-message">{errors.password}</div>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="signup-confirm">Confirm Password</label>
                    <div className="input-with-icon">
                      <i className="fas fa-lock input-icon"></i>
                      <input 
                        type="password" 
                        id="signup-confirm" 
                        name="confirmPassword"
                        className={`form-input ${errors.confirmPassword ? 'error' : ''}`} 
                        placeholder="Confirm your password"
                        value={signupData.confirmPassword}
                        onChange={handleSignupChange}
                        onBlur={handleSignupBlur}
                        required
                      />
                    </div>
                    {errors.confirmPassword && <div className="error-message">{errors.confirmPassword}</div>}
                  </div>

                  <div className="checkbox-group">
                    <input type="checkbox" id="agree-terms" />
                    <label htmlFor="agree-terms">I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a></label>
                  </div>
                  {errors.terms && <div className="error-message">{errors.terms}</div>}

                  <button type="submit" className="submit-btn">Create Designer Account</button>
                </form>

                <div className="form-footer">
                  Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); toggleForm('login'); }}>Login here</a>
                </div>
              </div>
            )}

            {activeForm === 'login' && (
              <div className="form-page active">
                <h2 className="form-title">Welcome Back</h2>

                <div className="social-login">
                  <button className="social-btn" onClick={() => handleSocialClick('Google')}>
                    <i className="fab fa-google"></i> Google
                  </button>
                  <button className="social-btn" onClick={() => handleSocialClick('LinkedIn')}>
                    <i className="fab fa-linkedin-in"></i> LinkedIn
                  </button>
                </div>

                <div className="divider">or continue with email</div>

                <form onSubmit={handleLoginSubmit}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="login-email">Email Address</label>
                    <div className="input-with-icon">
                      <i className="fas fa-envelope input-icon"></i>
                      <input 
                        type="email" 
                        id="login-email" 
                        name="email"
                        className={`form-input ${errors['login-email'] ? 'error' : ''}`} 
                        placeholder="your@email.com"
                        value={loginData.email}
                        onChange={handleLoginChange}
                        required
                      />
                    </div>
                    {errors['login-email'] && <div className="error-message">{errors['login-email']}</div>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="login-password">Password</label>
                    <div className="input-with-icon">
                      <i className="fas fa-lock input-icon"></i>
                      <input 
                        type="password" 
                        id="login-password" 
                        name="password"
                        className={`form-input ${errors['login-password'] ? 'error' : ''}`} 
                        placeholder="Your password"
                        value={loginData.password}
                        onChange={handleLoginChange}
                        required
                      />
                    </div>
                    {errors['login-password'] && <div className="error-message">{errors['login-password']}</div>}
                  </div>

                  <div className="checkbox-group">
                    <input type="checkbox" id="remember-me" />
                    <label htmlFor="remember-me">Remember me</label>
                  </div>

                  <div className="forgot-password">
                    <a href="#" onClick={(e) => { e.preventDefault(); toggleForm('forgot'); }}>Forgot your password?</a>
                  </div>

                  <button type="submit" className="submit-btn">Login to Dashboard</button>
                </form>

                <div className="form-footer">
                  Don't have an account? <a href="#" onClick={(e) => { e.preventDefault(); toggleForm('signup'); }}>Sign up here</a>
                </div>
              </div>
            )}

            {activeForm === 'forgot' && (
              <div className="form-page active">
                <h2 className="form-title">Reset Password</h2>
                <p style={{textAlign: 'center', marginBottom: '1.5rem', color: 'var(--primary-color)'}}>Enter your email address and we'll send you a link to reset your password.</p>

                <form onSubmit={handleForgotSubmit}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="forgot-email">Email Address</label>
                    <div className="input-with-icon">
                      <i className="fas fa-envelope input-icon"></i>
                      <input 
                        type="email" 
                        id="forgot-email" 
                        className={`form-input ${errors['forgot-email'] ? 'error' : ''}`} 
                        placeholder="your@email.com"
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                        required
                      />
                    </div>
                    {errors['forgot-email'] && <div className="error-message">{errors['forgot-email']}</div>}
                  </div>

                  <button type="submit" className="submit-btn">Send Reset Link</button>
                </form>

                <div className="form-footer">
                  Remember your password? <a href="#" onClick={(e) => { e.preventDefault(); toggleForm('login'); }}>Back to login</a>
                </div>
              </div>
            )}

            {showSuccess && (
              <div className="success-message active">
                <i className="fas fa-check-circle"></i>
                <h3>{isLoginSuccess ? 'Welcome back, Designer!' : 'Success!'}</h3>
                <p className="success-main-text">{successMessage}</p>
                {isLoginSuccess && (
                  <>
                    <p className="success-subtext">Setting up your designer workspace...</p>
                    <div className="loading-bar">
                      <div className="loading-bar-inner"></div>
                    </div>
                  </>
                )}

                {!isLoginSuccess && (
                  <button className="submit-btn" onClick={handleContinue} style={{marginTop: '1rem'}}>
                    Continue to Dashboard
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesignerLoginPage;

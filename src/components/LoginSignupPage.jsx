import React, { useState } from 'react';

const LoginSignupPage = ({ setCurrentPage }) => {
  const [isLogin, setIsLogin] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState({
    password: false,
    confirmPassword: false,
    loginPassword: false,
  });
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    loginEmail: '',
    loginPassword: '',
  });
  const [errors, setErrors] = useState({});

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  const passPattern = /^(?=.*[A-Z])(?=.*[!@#$%^&])(?!.*\s).{8,}$/;
  const phonePattern = /^[0-9]{10}$/;

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
    validateField(id, value);
  };

  const validateField = (id, value) => {
    let error = '';
    if (id === 'username') {
      error = value.trim() === '' ? 'Username is required' : '';
    } else if (id === 'email') {
      error = !value.match(emailPattern) ? 'Enter a valid email' : '';
    } else if (id === 'password') {
      error = !value.match(passPattern) ? 'Password must be at least 8 characters, start with a capital letter, include a special character, and must not contain spaces' : '';
    } else if (id === 'confirmPassword') {
      if (value === '') {
        error = '';
      } else if (value !== formData.password) {
        error = 'Passwords do not match';
      } else {
        error = 'Passwords match';
      }
    } else if (id === 'phone') {
      error = !value.match(phonePattern) ? 'Enter 10 digit number' : '';
    } else if (id === 'loginEmail') {
      error = !value.match(emailPattern) ? 'Enter a valid email' : '';
    } else if (id === 'loginPassword') {
      error = !value.match(passPattern) ? 'Password must be at least 8 characters, start with a capital letter, include a special character, and must not contain spaces' : '';
    }
    setErrors({ ...errors, [id]: error });
  };

  const togglePasswordVisibility = (field) => {
    setPasswordVisible({ ...passwordVisible, [field]: !passwordVisible[field] });
  };

  const handleFormToggle = (login) => {
    setIsLogin(login);
  };

  const handleSubmit = (e, isSignup) => {
    e.preventDefault();
    if (isSignup) {
      if (
        formData.username.trim() !== '' &&
        formData.email.match(emailPattern) &&
        formData.password.match(passPattern) &&
        formData.confirmPassword === formData.password &&
        formData.phone.match(phonePattern)
      ) {
        alert('Sign Up Successful!');
        setCurrentPage('user-dashboard');
      } else {
        alert('Please fix the errors before submitting');
      }
    } else {
      if (
        formData.loginEmail.match(emailPattern) &&
        formData.loginPassword.match(passPattern)
      ) {
        alert('Login Successful!');
        setCurrentPage('user-dashboard');
      } else {
        alert('Please enter valid login credentials');
      }
    }
  };

  return (
    <div style={{ height: '100vh', display: 'flex', fontFamily: "'Nunito', sans-serif", background: '#faf7f2', overflow: 'hidden' }}>
      <div style={{ width: '50%', position: 'relative', overflow: 'hidden' }}>
        <div style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}>
          <div style={{ width: '100%', height: '100%', position: 'absolute', opacity: 0, animation: 'fade 16s infinite' }}>
            <video autoPlay muted loop style={{ width: '100%', height: '100%', objectFit: 'cover' }}>
              <source src="/loginani.mp4" type="video/mp4" />
            </video>
          </div>
          <div style={{ width: '100%', height: '100%', position: 'absolute', opacity: 0, animation: 'fade 16s infinite', animationDelay: '4s' }}>
            <video autoPlay muted loop style={{ width: '100%', height: '100%', objectFit: 'cover' }}>
              <source src="/moon.mp4" type="video/mp4" />
            </video>
          </div>
          <div style={{ width: '100%', height: '100%', position: 'absolute', opacity: 0, animation: 'fade 16s infinite', animationDelay: '8s' }}>
            <video autoPlay muted loop style={{ width: '100%', height: '100%', objectFit: 'cover' }}>
              <source src="/flower.mp4" type="video/mp4" />
            </video>
          </div>
          <div style={{ width: '100%', height: '100%', position: 'absolute', opacity: 0, animation: 'fade 16s infinite', animationDelay: '12s' }}>
            <video autoPlay muted loop style={{ width: '100%', height: '100%', objectFit: 'cover' }}>
              <source src="/foreign.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </div>
      <div style={{ width: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'linear-gradient(135deg, #fdf9f3 0%, #f8f1e4 100%)', padding: '20px' }}>
        <div style={{ width: '85%', maxWidth: '450px', background: '#ffffff', padding: '40px 35px', borderRadius: '20px', boxShadow: '0 10px 30px rgba(143, 110, 78, 0.12)', textAlign: 'center' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '15px', color: '#7e5c3c', animation: 'bounce 2s ease-in-out infinite' }}>
            {isLogin ? 'Welcome Back' : 'Join Casaverse'}
          </h1>
          <div style={{ display: 'flex', background: '#f3e9dd', borderRadius: '12px', padding: '6px', marginBottom: '30px', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '6px', left: isLogin ? '50%' : '0', width: '50%', height: 'calc(100% - 12px)', background: '#ffffff', borderRadius: '10px', boxShadow: '0 4px 10px rgba(126, 92, 60, 0.15)', transition: 'all 0.4s ease', zIndex: 0 }}></div>
            <button
              style={{ flex: 1, background: 'none', border: 'none', fontSize: '1rem', color: isLogin ? '#a78a6d' : '#7e5c3c', cursor: 'pointer', padding: '12px 20px', fontWeight: 600, zIndex: 1, position: 'relative' }}
              onClick={() => handleFormToggle(false)}
            >
              Sign Up
            </button>
            <button
              style={{ flex: 1, background: 'none', border: 'none', fontSize: '1rem', color: isLogin ? '#7e5c3c' : '#a78a6d', cursor: 'pointer', padding: '12px 20px', fontWeight: 600, zIndex: 1, position: 'relative' }}
              onClick={() => handleFormToggle(true)}
            >
              Login
            </button>
          </div>
          {!isLogin ? (
            <form onSubmit={(e) => handleSubmit(e, true)}>
              <div style={{ position: 'relative', marginBottom: '25px', textAlign: 'left' }}>
                <input
                  type="text"
                  id="username"
                  required
                  placeholder=" "
                  value={formData.username}
                  onChange={handleInputChange}
                  style={{ width: '100%', padding: '16px 45px 16px 20px', fontSize: '1rem', border: '2px solid #e8daca', borderRadius: '12px', background: '#fdfaf7', color: '#7e5c3c', animation: 'pulse 2s ease-in-out infinite', transition: 'all 0.3s ease' }}
                />
                <label htmlFor="username" style={{ position: 'absolute', top: formData.username ? '-8px' : '16px', left: '20px', color: '#a78a6d', fontSize: formData.username ? '0.8rem' : '1rem', pointerEvents: 'none', transition: '0.3s ease', background: formData.username ? '#fff' : 'none', padding: formData.username ? '0 5px' : '0', borderRadius: formData.username ? '5px' : '0' }}>
                  Your Name
                </label>
                <i className="fa fa-user" style={{ position: 'absolute', top: '50%', right: '15px', transform: 'translateY(-50%)', color: '#a78a6d', fontSize: '1rem', cursor: 'default' }}></i>
                <div style={{ color: 'red', fontSize: '0.8rem', marginTop: '3px' }}>{errors.username}</div>
              </div>
              <div style={{ position: 'relative', marginBottom: '25px', textAlign: 'left' }}>
                <input
                  type="email"
                  id="email"
                  required
                  placeholder=" "
                  value={formData.email}
                  onChange={handleInputChange}
                  style={{ width: '100%', padding: '16px 45px 16px 20px', fontSize: '1rem', border: '2px solid #e8daca', borderRadius: '12px', background: '#fdfaf7', color: '#7e5c3c', animation: 'pulse 2s ease-in-out infinite', transition: 'all 0.3s ease' }}
                />
                <label htmlFor="email" style={{ position: 'absolute', top: formData.email ? '-8px' : '16px', left: '20px', color: '#a78a6d', fontSize: formData.email ? '0.8rem' : '1rem', pointerEvents: 'none', transition: '0.3s ease', background: formData.email ? '#fff' : 'none', padding: formData.email ? '0 5px' : '0', borderRadius: formData.email ? '5px' : '0' }}>
                  Email Address
                </label>
                <i className="fa fa-envelope" style={{ position: 'absolute', top: '50%', right: '15px', transform: 'translateY(-50%)', color: '#a78a6d', fontSize: '1rem', cursor: 'default' }}></i>
                <div style={{ color: 'red', fontSize: '0.8rem', marginTop: '3px' }}>{errors.email}</div>
              </div>
              <div style={{ position: 'relative', marginBottom: '25px', textAlign: 'left' }}>
                <input
                  type={passwordVisible.password ? 'text' : 'password'}
                  id="password"
                  required
                  placeholder=" "
                  value={formData.password}
                  onChange={handleInputChange}
                  style={{ width: '100%', padding: '16px 45px 16px 20px', fontSize: '1rem', border: '2px solid #e8daca', borderRadius: '12px', background: '#fdfaf7', color: '#7e5c3c', animation: 'pulse 2s ease-in-out infinite', transition: 'all 0.3s ease' }}
                />
                <label htmlFor="password" style={{ position: 'absolute', top: formData.password ? '-8px' : '16px', left: '20px', color: '#a78a6d', fontSize: formData.password ? '0.8rem' : '1rem', pointerEvents: 'none', transition: '0.3s ease', background: formData.password ? '#fff' : 'none', padding: formData.password ? '0 5px' : '0', borderRadius: formData.password ? '5px' : '0' }}>
                  Create Password
                </label>
                <i className={`fa ${passwordVisible.password ? 'fa-eye-slash' : 'fa-eye'}`} style={{ position: 'absolute', top: '50%', right: '15px', transform: 'translateY(-50%)', color: '#a78a6d', fontSize: '1rem', cursor: 'pointer' }} onClick={() => togglePasswordVisibility('password')}></i>
                <div style={{ color: 'red', fontSize: '0.8rem', marginTop: '3px' }}>{errors.password}</div>
              </div>
              <div style={{ position: 'relative', marginBottom: '25px', textAlign: 'left' }}>
                <input
                  type={passwordVisible.confirmPassword ? 'text' : 'password'}
                  id="confirmPassword"
                  required
                  placeholder=" "
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  style={{ width: '100%', padding: '16px 45px 16px 20px', fontSize: '1rem', border: '2px solid #e8daca', borderRadius: '12px', background: '#fdfaf7', color: '#7e5c3c', animation: 'pulse 2s ease-in-out infinite', transition: 'all 0.3s ease' }}
                />
                <label htmlFor="confirmPassword" style={{ position: 'absolute', top: formData.confirmPassword ? '-8px' : '16px', left: '20px', color: '#a78a6d', fontSize: formData.confirmPassword ? '0.8rem' : '1rem', pointerEvents: 'none', transition: '0.3s ease', background: formData.confirmPassword ? '#fff' : 'none', padding: formData.confirmPassword ? '0 5px' : '0', borderRadius: formData.confirmPassword ? '5px' : '0' }}>
                  Confirm Password
                </label>
                <i className={`fa ${passwordVisible.confirmPassword ? 'fa-eye-slash' : 'fa-eye'}`} style={{ position: 'absolute', top: '50%', right: '15px', transform: 'translateY(-50%)', color: '#a78a6d', fontSize: '1rem', cursor: 'pointer' }} onClick={() => togglePasswordVisibility('confirmPassword')}></i>
                <div style={{ color: errors.confirmPassword === 'Passwords match' ? 'green' : 'red', fontSize: '0.8rem', marginTop: '3px' }}>{errors.confirmPassword}</div>
              </div>
              <div style={{ position: 'relative', marginBottom: '25px', textAlign: 'left' }}>
                <input
                  type="tel"
                  id="phone"
                  required
                  placeholder=" "
                  value={formData.phone}
                  onChange={handleInputChange}
                  style={{ width: '100%', padding: '16px 45px 16px 20px', fontSize: '1rem', border: '2px solid #e8daca', borderRadius: '12px', background: '#fdfaf7', color: '#7e5c3c', animation: 'pulse 2s ease-in-out infinite', transition: 'all 0.3s ease' }}
                />
                <label htmlFor="phone" style={{ position: 'absolute', top: formData.phone ? '-8px' : '16px', left: '20px', color: '#a78a6d', fontSize: formData.phone ? '0.8rem' : '1rem', pointerEvents: 'none', transition: '0.3s ease', background: formData.phone ? '#fff' : 'none', padding: formData.phone ? '0 5px' : '0', borderRadius: formData.phone ? '5px' : '0' }}>
                  Phone Number
                </label>
                <i className="fa fa-phone" style={{ position: 'absolute', top: '50%', right: '15px', transform: 'translateY(-50%)', color: '#a78a6d', fontSize: '1rem', cursor: 'default' }}></i>
                <div style={{ color: 'red', fontSize: '0.8rem', marginTop: '3px' }}>{errors.phone}</div>
              </div>
              <button type="submit" style={{ width: '100%', padding: '16px', fontSize: '1.1rem', background: 'linear-gradient(to right, #9f8359, #7e5c3c)', color: '#fff', border: 'none', borderRadius: '12px', cursor: 'pointer', transition: '0.3s ease', fontWeight: 600, marginTop: '10px' }}>
                Step to Casaverse
              </button>
            </form>
          ) : (
            <form onSubmit={(e) => handleSubmit(e, false)}>
              <div style={{ position: 'relative', marginBottom: '25px', textAlign: 'left' }}>
                <input
                  type="email"
                  id="loginEmail"
                  required
                  placeholder=" "
                  value={formData.loginEmail}
                  onChange={handleInputChange}
                  style={{ width: '100%', padding: '16px 45px 16px 20px', fontSize: '1rem', border: '2px solid #e8daca', borderRadius: '12px', background: '#fdfaf7', color: '#7e5c3c', animation: 'pulse 2s ease-in-out infinite', transition: 'all 0.3s ease' }}
                />
                <label htmlFor="loginEmail" style={{ position: 'absolute', top: formData.loginEmail ? '-8px' : '16px', left: '20px', color: '#a78a6d', fontSize: formData.loginEmail ? '0.8rem' : '1rem', pointerEvents: 'none', transition: '0.3s ease', background: formData.loginEmail ? '#fff' : 'none', padding: formData.loginEmail ? '0 5px' : '0', borderRadius: formData.loginEmail ? '5px' : '0' }}>
                  Email Address
                </label>
                <i className="fa fa-envelope" style={{ position: 'absolute', top: '50%', right: '15px', transform: 'translateY(-50%)', color: '#a78a6d', fontSize: '1rem', cursor: 'default' }}></i>
                <div style={{ color: 'red', fontSize: '0.8rem', marginTop: '3px' }}>{errors.loginEmail}</div>
              </div>
              <div style={{ position: 'relative', marginBottom: '25px', textAlign: 'left' }}>
                <input
                  type={passwordVisible.loginPassword ? 'text' : 'password'}
                  id="loginPassword"
                  required
                  placeholder=" "
                  value={formData.loginPassword}
                  onChange={handleInputChange}
                  style={{ width: '100%', padding: '16px 45px 16px 20px', fontSize: '1rem', border: '2px solid #e8daca', borderRadius: '12px', background: '#fdfaf7', color: '#7e5c3c', animation: 'pulse 2s ease-in-out infinite', transition: 'all 0.3s ease' }}
                />
                <label htmlFor="loginPassword" style={{ position: 'absolute', top: formData.loginPassword ? '-8px' : '16px', left: '20px', color: '#a78a6d', fontSize: formData.loginPassword ? '0.8rem' : '1rem', pointerEvents: 'none', transition: '0.3s ease', background: formData.loginPassword ? '#fff' : 'none', padding: formData.loginPassword ? '0 5px' : '0', borderRadius: formData.loginPassword ? '5px' : '0' }}>
                  Password
                </label>
                <i className={`fa ${passwordVisible.loginPassword ? 'fa-eye-slash' : 'fa-eye'}`} style={{ position: 'absolute', top: '50%', right: '15px', transform: 'translateY(-50%)', color: '#a78a6d', fontSize: '1rem', cursor: 'pointer' }} onClick={() => togglePasswordVisibility('loginPassword')}></i>
                <div style={{ color: 'red', fontSize: '0.8rem', marginTop: '3px' }}>{errors.loginPassword}</div>
              </div>
              <button type="submit" style={{ width: '100%', padding: '16px', fontSize: '1.1rem', background: 'linear-gradient(to right, #9f8359, #7e5c3c)', color: '#fff', border: 'none', borderRadius: '12px', cursor: 'pointer', transition: '0.3s ease', fontWeight: 600, marginTop: '10px' }}>
                Sign In
              </button>
            </form>
          )}
        </div>
      </div>
      <style>
        {`
          @keyframes fade {
            0% { opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { opacity: 0; }
          }
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px) scale(1.1); }
          }
          @keyframes pulse {
            0% { box-shadow: 0 0 0px rgba(194, 162, 126, 0.3); }
            50% { box-shadow: 0 0 12px rgba(194, 162, 126, 0.6); }
            100% { box-shadow: 0 0 0px rgba(194, 162, 126, 0.3); }
          }
          @media (max-width: 992px) {
            div[style*="display: flex"] {
              flex-direction: column;
            }
            div[style*="width: 50%"]:first-child, div[style*="width: 50%"]:last-child {
              width: 100%;
            }
            div[style*="width: 50%"]:first-child {
              height: 40vh;
            }
            div[style*="width: 50%"]:last-child {
              height: 60vh;
            }
          }
        `}
      </style>
    </div>
  );
};

export default LoginSignupPage;

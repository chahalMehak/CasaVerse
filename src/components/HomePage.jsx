import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';

const HomePage = ({ setCurrentPage }) => {
  const [activeImage, setActiveImage] = useState('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80');
  const [showPopup, setShowPopup] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const navbar = document.getElementById('navbar');
    const handleScroll = () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleImageClick = (image) => {
    setActiveImage(image);
  };

  const togglePopup = () => {
    setShowPopup(!showPopup);
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
    document.body.style.overflow = menuOpen ? 'auto' : 'hidden';
  };

  const closeMenu = () => {
    setMenuOpen(false);
    document.body.style.overflow = 'auto';
  };

  return (
    <div>
      <style>
        {`
          :root {
            --primary-color: #7a4b2b;
            --secondary-color: #c7922b;
            --accent-color: #8a6d3b;
            --dark-color: #3a2c1a;
            --light-color: #f9f5f0;
            --text-color: #333;
            --white: #ffffff;
            --transition: all 0.3s ease;
        }
        
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }
        
        body {
            margin: 0;
            font-family: 'Raleway', sans-serif;
            background-color: var(--white);
            color: var(--text-color);
            line-height: 1.6;
            padding-top: 80px;
            /* Added to prevent content from hiding behind fixed navbar */
        }
        /* Enhanced Navbar */
        
        nav {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20px 5%;
            background: rgba(249, 245, 240, 0.9);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            position: fixed;
            width: 100%;
            top: 0;
            z-index: 1000;
            box-shadow: 0 2px 15px rgba(122, 75, 43, 0.1);
            border-bottom: 1px solid rgba(122, 75, 43, 0.1);
            transition: var(--transition);
        }
        
        nav.scrolled {
            padding: 15px 5%;
            background: rgba(249, 245, 240, 0.95);
            box-shadow: 0 4px 20px rgba(122, 75, 43, 0.15);
        }
        
        nav .logo {
            font-family: 'Playfair Display', serif;
            font-size: 1.8em;
            font-weight: 700;
            letter-spacing: 1px;
            color: var(--primary-color);
            display: flex;
            align-items: center;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
        }
        
        nav .logo span {
            color: var(--secondary-color);
        }
        
        nav .logo i {
            margin-right: 10px;
            font-size: 1.2rem;
        }
        /* Modern 3-line menu */
        
        .menu-toggle {
            display: none;
            cursor: pointer;
            flex-direction: column;
            justify-content: space-between;
            width: 30px;
            height: 21px;
            position: relative;
            z-index: 1001;
        }
        
        .menu-toggle .bar {
            height: 3px;
            width: 100%;
            background-color: var(--primary-color);
            border-radius: 10px;
            transition: var(--transition);
            transform-origin: center;
        }
        
        .menu-toggle.active .bar:nth-child(1) {
            transform: translateY(9px) rotate(45deg);
            background-color: var(--light-color);
        }
        
        .menu-toggle.active .bar:nth-child(2) {
            opacity: 0;
        }
        
        .menu-toggle.active .bar:nth-child(3) {
            transform: translateY(-9px) rotate(-45deg);
            background-color: var(--light-color);
        }
        /* Menu items */
        
        nav ul {
            list-style: none;
            display: flex;
            gap: 20px;
            margin: 0;
            padding: 0;
        }
        
        nav ul li a,
        nav ul li button {
            text-decoration: none;
            color: var(--text-color);
            font-weight: 500;
            font-size: 1rem;
            padding: 8px 15px;
            border-radius: 6px;
            transition: var(--transition);
            position: relative;
            background: none;
            border: none;
            cursor: pointer;
        }

        nav ul li a::after,
        nav ul li button::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 0;
            height: 2px;
            background: var(--secondary-color);
            transition: var(--transition);
        }

        nav ul li a:hover::after,
        nav ul li button:hover::after {
            width: 60%;
        }

        nav ul li a:hover,
        nav ul li button:hover {
            color: var(--primary-color);
        }
        /* Mobile menu with glass morphism */
        
        @media (max-width: 768px) {
            body {
                padding-top: 70px;
                /* Adjust for mobile navbar height */
            }
            nav {
                padding: 15px 5%;
            }
            .menu-toggle {
                display: flex;
            }
            nav ul {
                display: none;
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100vh;
                background: rgba(58, 44, 26, 0.9);
                backdrop-filter: blur(15px);
                -webkit-backdrop-filter: blur(15px);
                flex-direction: column;
                align-items: center;
                justify-content: center;
                gap: 30px;
                padding: 0;
                margin: 0;
                z-index: 999;
                /* Lower than toggle button */
                transition: var(--transition);
            }
            nav ul.show {
                display: flex;
                animation: fadeIn 0.4s ease forwards;
            }
            nav ul li a,
            nav ul li button {
                color: var(--light-color);
                font-size: 1.5rem;
                padding: 10px 25px;
            }
            nav ul li a::after,
            nav ul li button::after {
                background: var(--secondary-color);
            }
            nav ul li a:hover,
            nav ul li button:hover {
                color: var(--secondary-color);
            }
            @keyframes fadeIn {
                from {
                    opacity: 0;
                    transform: translateY(-20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        }
        /* Hero Section - Fixed height to fit viewport */
        
        .hero {
            height: 100vh;
            /* Full viewport height */
            background: url('${activeImage}') center/cover no-repeat;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            transition: background-image 0.8s ease-in-out;
        }
        
        .hero-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(58, 44, 26, 0.3);
        }
        
        .image-selector {
            position: absolute;
            left: 30px;
            top: 50%;
            transform: translateY(-50%);
            display: flex;
            flex-direction: column;
            gap: 15px;
            z-index: 10;
        }
        
        .image-btn {
            width: 50px;
            height: 50px;
            border-radius: 50%;
            border: 2px solid var(--light-color);
            background-size: cover;
            background-position: center;
            cursor: pointer;
            transition: var(--transition);
            box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
        }
        
        .image-btn:hover {
            transform: scale(1.1);
            border-color: var(--secondary-color);
        }
        
        .image-btn.active {
            border-color: var(--secondary-color);
            transform: scale(1.1);
            box-shadow: 0 0 0 3px rgba(199, 146, 43, 0.3);
        }
        
        .popup {
            background: rgba(255, 255, 255, 0.15);
            color: var(--light-color);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            padding: 30px;
            /* Increased padding for larger button */
            max-width: 450px;
            /* Slightly increased width */
            border-radius: 12px;
            display: flex;
            flex-direction: column;
            gap: 20px;
            /* Increased gap for larger button */
            z-index: 5;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.1);
            margin: 0 20px;
            border: 1px solid rgba(255, 255, 255, 0.18);
            opacity: 0;
            visibility: hidden;
            transform: translateY(20px);
            transition: all 0.4s ease;
            position: absolute;
        }
        
        .popup.show {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
        }
        
        .popup h1 {
            margin: 0;
            font-size: 2rem;
            /* Slightly increased font size */
            line-height: 1.2;
            font-family: 'Playfair Display', serif;
            font-weight: 700;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
        }
        
        .popup p {
            font-size: 1.05rem;
            /* Slightly increased font size */
            opacity: 0.9;
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }
        
        .popup button {
            background: var(--secondary-color);
            border: none;
            padding: 16px 28px;
            /* Increased padding for larger button */
            border-radius: 8px;
            font-size: 1.1rem;
            /* Increased font size */
            cursor: pointer;
            color: var(--white);
            font-weight: 600;
            transition: var(--transition);
            align-self: flex-start;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            display: flex;
            align-items: center;
            gap: 12px;
            /* Increased gap for larger button */
            border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .popup button:hover {
            background: #dba12e;
            transform: translateY(-2px);
            box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
        }
        
        .trigger {
            position: absolute;
            bottom: 40px;
            right: 40px;
            background: var(--accent-color);
            border: none;
            padding: 16px 28px;
            /* Increased padding for larger button */
            border-radius: 8px;
            font-size: 1.1rem;
            /* Increased font size */
            cursor: pointer;
            color: var(--light-color);
            font-weight: 600;
            z-index: 10;
            display: flex;
            align-items: center;
            gap: 12px;
            /* Increased gap for larger button */
            transition: var(--transition);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .trigger:hover {
            background: #9a7a42;
            transform: translateY(-2px);
            box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
        }
        
        @media (max-width: 768px) {
            .hero {
                height: calc(100vh - 70px);
                /* Adjust for mobile navbar height */
            }
            .image-selector {
                left: 15px;
            }
            .image-btn {
                width: 40px;
                height: 40px;
            }
            .trigger {
                bottom: 25px;
                right: 25px;
                padding: 14px 22px;
                /* Adjusted for mobile */
                font-size: 1rem;
                /* Adjusted for mobile */
            }
            .popup {
                max-width: 85%;
                padding: 25px;
                /* Adjusted for mobile */
            }
            .popup h1 {
                font-size: 1.7rem;
                /* Adjusted for mobile */
            }
            .popup p {
                font-size: 0.95rem;
                /* Adjusted for mobile */
            }
            .popup button {
                padding: 14px 22px;
                /* Adjusted for mobile */
                font-size: 1rem;
                /* Adjusted for mobile */
            }
        }
        
        footer {
            background: var(--primary-color);
            color: white;
            padding: 60px 0 30px;
        }
        
        .footer-content {
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            margin-bottom: 40px;
        }
        
        .footer-column {
            flex: 1;
            min-width: 250px;
            margin-bottom: 30px;
        }
        
        .footer-column h3 {
            color: white;
            margin-bottom: 20px;
            font-size: 20px;
        }
        
        .footer-column ul {
            list-style: none;
        }
        
        .footer-column ul li {
            margin-bottom: 10px;
        }
        
        .footer-column button {
            color: #ddd;
            background: none;
            border: none;
            text-decoration: none;
            transition: var(--transition);
            cursor: pointer;
        }

        .footer-column button:hover {
            color: var(--secondary-color);
        }
        
        .social-links {
            display: flex;
            gap: 15px;
        }
        
        .social-links a {
            display: inline-block;
            width: 40px;
            height: 40px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 50%;
            text-align: center;
            line-height: 40px;
        }
        
        .copyright {
            text-align: center;
            padding-top: 30px;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        `}
      </style>

      {/* Enhanced Navbar */}
      {/* <nav id="navbar">
        <div className="logo"><i className="fas fa-home"></i>Casa <span>Verse</span></div>
        <div className={`menu-toggle ${menuOpen ? 'active' : ''}`} id="mobile-menu" onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
        <ul id="nav-menu" className={menuOpen ? 'show' : ''}>
          <li><button onClick={() => { setCurrentPage('home'); closeMenu(); }}>HOME</button></li>
          <li><button onClick={() => { setCurrentPage('about'); closeMenu(); }}>ABOUT</button></li>
          <li><button onClick={() => { setCurrentPage('services'); closeMenu(); }}>SERVICES</button></li>
          <li><button onClick={() => { setCurrentPage('offers'); closeMenu(); }}>OFFERS</button></li>
          <li><button onClick={() => { setCurrentPage('contact'); closeMenu(); }}>CONTACT</button></li>
          <li><button onClick={() => { setCurrentPage('design-gallery'); closeMenu(); }}>DESIGN</button></li>
          <li><button onClick={() => { setCurrentPage('client-showcase'); closeMenu(); }}>CLIENT SHOW CASE</button></li>
          <li><button onClick={() => { setCurrentPage('reviews'); closeMenu(); }}>REVIEWS</button></li>
        </ul>
      </nav> */}
      {/* <Navbar /> */}
      {/* Hero Section */}
      <div className="hero" id="hero" style={{ backgroundImage: `url('${activeImage}')` }}>
        <div className="hero-overlay"></div>

        {/* Image selector buttons */}
        <div className="image-selector">
          <div
            className={`image-btn ${activeImage === 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80' ? 'active' : ''}`}
            data-image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80')" }}
            onClick={() => handleImageClick('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80')}
          ></div>
          <div
            className={`image-btn ${activeImage === 'https://i.pinimg.com/1200x/da/6e/6e/da6e6e1cbca87c7fb59e56ca905533c9.jpg' ? 'active' : ''}`}
            data-image="https://i.pinimg.com/1200x/da/6e/6e/da6e6e1cbca87c7fb59e56ca905533c9.jpg"
            style={{ backgroundImage: "url('https://i.pinimg.com/1200x/da/6e/6e/da6e6e1cbca87c7fb59e56ca905533c9.jpg')" }}
            onClick={() => handleImageClick('https://i.pinimg.com/1200x/da/6e/6e/da6e6e1cbca87c7fb59e56ca905533c9.jpg')}
          ></div>
          <div
            className={`image-btn ${activeImage === 'https://i.pinimg.com/1200x/af/94/a4/af94a4695f5f04ecd4e510a79939d406.jpg' ? 'active' : ''}`}
            data-image="https://i.pinimg.com/1200x/af/94/a4/af94a4695f5f04ecd4e510a79939d406.jpg"
            style={{ backgroundImage: "url('https://i.pinimg.com/1200x/af/94/a4/af94a4695f5f04ecd4e510a79939d406.jpg')" }}
            onClick={() => handleImageClick('https://i.pinimg.com/1200x/af/94/a4/af94a4695f5f04ecd4e510a79939d406.jpg')}
          ></div>
        </div>

        {/* Elegant Spaces Box - Glass Morphism Effect */}
        <div className={`popup ${showPopup ? 'show' : ''}`} id="popupBox">
          <h1>Elegant Spaces,<br />Endless Possibilities</h1>
          <p>Discover designs that inspire and elevate every corner for you. Our team creates warm, inviting spaces that feel like an extension of you.</p>
          <button id="faqButton" onClick={() => setCurrentPage('faq')}><i className="fas fa-pencil-alt"></i>FAQ'S</button>
        </div>
        <button className="trigger" id="openPopup" onClick={togglePopup}><i className="fas fa-info-circle"></i> Information</button>
      </div>

      {/* <footer>
        <div className="container">
          <div className="footer-content">
            <div className="footer-column">
              <h3>CasaVerse</h3>
              <p>Transforming spaces into personalized sanctuaries that reflect your unique style.</p>
            </div>
            <div className="footer-column">
              <h3>Quick Links</h3>
              <ul>
                <li><button onClick={() => setCurrentPage('home')}>Home</button></li>
                <li><button onClick={() => setCurrentPage('about')}>About</button></li>
                <li><button onClick={() => setCurrentPage('services')}>Services</button></li>
                <li><button onClick={() => setCurrentPage('offers')}>Offers</button></li>
                <li><button onClick={() => setCurrentPage('contact')}>Contact</button></li>
                <li><button onClick={() => setCurrentPage('design-gallery')}>Design</button></li>
                <li><button onClick={() => setCurrentPage('client-showcase')}>CLIENT SHOW CASE</button></li>
                <li><button onClick={() => setCurrentPage('reviews')}>REVIEWS</button></li>
              </ul>
            </div>
            <div className="footer-column">
              <h3>Contact Us</h3>
              <ul>
                <li><i className="fas fa-map-marker-alt"></i> Casa Verse, Sec-82, SAS Nagar, Punjab</li>
                <li><i className="fas fa-phone"></i> (+91) 98765*</li>
                <li><i className="fas fa-envelope"></i> contact@casaverse.com</li>
              </ul>
            </div>
            <div className="footer-column">
              <h3>Follow Us</h3>
              <div className="social-links">
                <a href="#"><i className="fab fa-facebook-f"></i></a>
                <a href="#"><i className="fab fa-instagram"></i></a>
                <a href="#"><i className="fab fa-pinterest-p"></i></a>
                <a href="#"><i className="fab fa-houzz"></i></a>
              </div>
            </div>
          </div>
          <div className="copyright">
            <p>&copy; 2025 CasaVerse Interior Design. All rights reserved.</p>
          </div>
        </div>
      </footer> */}
    </div>
  );
};

export default HomePage;

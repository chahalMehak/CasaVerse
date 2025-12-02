import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Footer from './Footer';
import Navbar from './Navbar';

const OffersPage = () => {
  useEffect(() => {
    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    const handleScroll = () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll);

    // Ribbon hover effects
    const ribbons = document.querySelectorAll('.ribbon');
    ribbons.forEach(ribbon => {
      ribbon.addEventListener('mouseenter', () => {
        ribbon.style.transform = 'translateY(-10px)';
        ribbon.style.boxShadow = '0 30px 60px rgba(0, 0, 0, 0.15)';
      });

      ribbon.addEventListener('mouseleave', () => {
        ribbon.style.transform = 'translateY(0)';
        ribbon.style.boxShadow = '0 10px 30px rgba(122, 75, 43, 0.15)';
      });
    });

    // Parallax effect for hero section
    const handleParallax = () => {
      const scrolled = window.pageYOffset;
      const hero = document.querySelector('.offers-hero');
      if (hero) {
        hero.style.backgroundPositionY = -(scrolled * 0.2) + 'px';
      }
    };
    window.addEventListener('scroll', handleParallax);

    // Animate elements on scroll
    const animateOnScroll = () => {
      const elements = document.querySelectorAll('.ribbon');
      elements.forEach((element, index) => {
        const elementPosition = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementPosition < windowHeight - 100) {
          element.style.opacity = '1';
          element.style.transform = 'translateX(0)';
        }
      });
    };

    // Set initial state for animation
    document.querySelectorAll('.ribbon').forEach((element, index) => {
      element.style.opacity = '0';
      element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
      if (index % 2 === 0) {
        element.style.transform = 'translateX(-50px)';
      } else {
        element.style.transform = 'translateX(50px)';
      }
    });

    // Trigger on load and scroll
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scroll', handleParallax);
      window.removeEventListener('load', animateOnScroll);
      window.removeEventListener('scroll', animateOnScroll);
    };
  }, []);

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
            --transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            --border-radius: 16px;
            --box-shadow: 0 10px 30px rgba(122, 75, 43, 0.15);
          }

          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          }

          body {
            background: linear-gradient(135deg, #f9f5f0 0%, #f0e6d8 100%);
            color: var(--text-color);
            line-height: 1.6;
            overflow-x: hidden;
            min-height: 100vh;
          }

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

          nav ul {
            list-style: none;
            display: flex;
            gap: 20px;
            margin: 0;
            padding: 0;
          }

          nav ul li a {
            text-decoration: none;
            color: var(--text-color);
            font-weight: 500;
            font-size: 1rem;
            padding: 8px 15px;
            border-radius: 6px;
            transition: var(--transition);
            position: relative;
          }

          nav ul li a::after {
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

          nav ul li a:hover::after {
            width: 60%;
          }

          nav ul li a:hover {
            color: var(--primary-color);
          }

          .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
          }

          .offers-hero {
            padding: 180px 0 100px;
            text-align: center;
            position: relative;
            overflow: hidden;
          }

          .hero-content {
            position: relative;
            z-index: 2;
          }

          .offers-hero h1 {
            font-size: 4rem;
            margin-bottom: 1.5rem;
            letter-spacing: 1px;
            color: var(--primary-color);
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
            font-weight: 800;
          }

          .offers-hero p {
            font-size: 1.3rem;
            max-width: 700px;
            margin: 0 auto 2.5rem;
            color: var(--dark-color);
          }

          .ribbon-offers {
            padding: 100px 0;
            position: relative;
          }

          .ribbon-container {
            position: relative;
            margin: 60px 0;
          }

          .ribbon {
            position: relative;
            padding: 40px;
            margin: 80px 0;
            background: var(--white);
            border-radius: var(--border-radius);
            box-shadow: var(--box-shadow);
            transition: var(--transition);
            overflow: hidden;
            display: flex;
            align-items: center;
            transform-style: preserve-3d;
          }

          .ribbon:nth-child(odd) {
            flex-direction: row-reverse;
            background: linear-gradient(to right, var(--white) 70%, rgba(122, 75, 43, 0.05));
          }

          .ribbon:nth-child(even) {
            background: linear-gradient(to left, var(--white) 70%, rgba(199, 146, 43, 0.05));
          }

          .ribbon-content {
            flex: 1;
            padding: 30px;
            z-index: 2;
          }

          .ribbon-title {
            font-size: 2.2rem;
            margin-bottom: 15px;
            color: var(--primary-color);
            position: relative;
            display: inline-block;
          }

          .ribbon-title::after {
            content: '';
            position: absolute;
            bottom: -5px;
            left: 0;
            width: 60px;
            height: 4px;
            background: var(--secondary-color);
            border-radius: 2px;
          }

          .ribbon-price {
            font-size: 2.8rem;
            font-weight: 800;
            margin: 20px 0;
            color: var(--secondary-color);
            display: flex;
            align-items: center;
          }

          .original-price {
            font-size: 1.5rem;
            text-decoration: line-through;
            opacity: 0.7;
            margin-left: 15px;
            color: var(--dark-color);
          }

          .ribbon-description {
            font-size: 1.1rem;
            line-height: 1.7;
            margin-bottom: 25px;
          }

          .ribbon-image {
            flex: 1;
            position: relative;
            overflow: hidden;
            border-radius: var(--border-radius);
            box-shadow: 0 10px 30px rgba(122, 75, 43, 0.15);
            transform: rotate(5deg);
            transition: var(--transition);
            height: 350px;
          }

          .ribbon:nth-child(odd) .ribbon-image {
            transform: rotate(-5deg);
          }

          .ribbon-image img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: var(--transition);
          }

          .ribbon:hover .ribbon-image {
            transform: rotate(0) scale(1.05);
            box-shadow: 0 25px 50px rgba(0, 0, 0, 0.2);
          }

          .ribbon:hover .ribbon-image img {
            transform: scale(1.1);
          }

          .offer-tag {
            position: absolute;
            top: 20px;
            right: 20px;
            background: var(--secondary-color);
            color: var(--white);
            padding: 10px 20px;
            border-radius: 30px;
            font-weight: 700;
            font-size: 1rem;
            box-shadow: 0 4px 15px rgba(199, 146, 43, 0.3);
            z-index: 3;
            animation: pulse 2s infinite;
          }

          @keyframes pulse {
            0% {
              transform: scale(1);
            }
            50% {
              transform: scale(1.05);
            }
            100% {
              transform: scale(1);
            }
          }

          .ribbon:nth-child(odd) .offer-tag {
            right: auto;
            left: 20px;
          }

          .floating-elements {
            position: absolute;
            width: 100%;
            height: 100%;
            top: 0;
            left: 0;
            pointer-events: none;
            z-index: 1;
          }

          .floating-element {
            position: absolute;
            width: 80px;
            height: 80px;
            border-radius: 50%;
            background: linear-gradient(135deg, var(--secondary-color), var(--accent-color));
            opacity: 0.1;
            animation: float 15s infinite ease-in-out;
          }

          .floating-element:nth-child(1) {
            top: 10%;
            left: 5%;
            width: 100px;
            height: 100px;
            animation-delay: 0s;
          }

          .floating-element:nth-child(2) {
            top: 70%;
            right: 10%;
            width: 60px;
            height: 60px;
            animation-delay: 2s;
          }

          .floating-element:nth-child(3) {
            bottom: 20%;
            left: 15%;
            width: 80px;
            height: 80px;
            animation-delay: 4s;
          }

          .floating-element:nth-child(4) {
            top: 30%;
            right: 5%;
            width: 70px;
            height: 70px;
            animation-delay: 6s;
          }

          @keyframes float {
            0% {
              transform: translateY(0) rotate(0deg);
            }
            33% {
              transform: translateY(-20px) rotate(120deg);
            }
            66% {
              transform: translateY(10px) rotate(240deg);
            }
            100% {
              transform: translateY(0) rotate(360deg);
            }
          }

          .cta-section {
            padding: 100px 0;
            text-align: center;
            background: linear-gradient(135deg, var(--primary-color) 0%, var(--dark-color) 100%);
            color: var(--white);
            position: relative;
            overflow: hidden;
          }

          .cta-content {
            max-width: 800px;
            margin: 0 auto;
            position: relative;
            z-index: 2;
          }

          .cta-title {
            font-size: 2.8rem;
            margin-bottom: 1.5rem;
          }

          .cta-text {
            font-size: 1.2rem;
            margin-bottom: 2.5rem;
            opacity: 0.9;
          }

          .btn {
            display: inline-block;
            background-color: var(--secondary-color);
            color: var(--white);
            padding: 15px 35px;
            border: none;
            border-radius: 30px;
            font-weight: 600;
            cursor: pointer;
            transition: var(--transition);
            text-decoration: none;
            box-shadow: 0 4px 15px rgba(199, 146, 43, 0.3);
            text-transform: uppercase;
            letter-spacing: 1px;
            font-size: 1rem;
            position: relative;
            overflow: hidden;
          }

          .btn:hover {
            background-color: var(--accent-color);
            transform: translateY(-3px);
            box-shadow: 0 8px 20px rgba(199, 146, 43, 0.4);
          }

          .btn::after {
            content: '';
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0));
            transform: rotate(30deg);
            transition: var(--transition);
          }

          .btn:hover::after {
            transform: rotate(30deg) translate(10%, 10%);
          }

          @media (max-width: 968px) {
            .offers-hero h1 {
              font-size: 3rem;
            }
            .ribbon {
              flex-direction: column !important;
              text-align: center;
            }
            .ribbon-title::after {
              left: 50%;
              transform: translateX(-50%);
            }
            .ribbon-image {
              margin-top: 30px;
              width: 100%;
            }
            .ribbon:nth-child(odd) .offer-tag,
            .ribbon:nth-child(even) .offer-tag {
              left: 50%;
              right: auto;
              transform: translateX(-50%);
            }
          }

          @media (max-width: 768px) {
            .offers-hero {
              padding: 150px 0 80px;
            }
            .offers-hero h1 {
              font-size: 2.5rem;
            }
            .ribbon-title {
              font-size: 1.8rem;
            }
            .ribbon-price {
              font-size: 2.2rem;
            }
            .cta-title {
              font-size: 2.2rem;
            }
          }
        `}
      </style>

      {/* <nav id="navbar">
        <div className="logo"><i className="fas fa-home"></i>Casa <span>Verse</span></div>
        <ul id="nav-menu">
          <li><Link to="/home">HOME</Link></li>
          <li><Link to="/faq">ABOUT</Link></li>
          <li><Link to="/design">SERVICES</Link></li>
          <li><Link to="/offers">OFFERS</Link></li>
          <li><Link to="/contact">CONTACT</Link></li>
          <li><Link to="/design">DESIGN</Link></li>
          <li><Link to="/clientshowcase">CLIENT SHOW CASE</Link></li>
          <li><Link to="/faq">REVIEWS</Link></li>
        </ul>
      </nav> */}
    {/* <Navbar /> */}
      <section className="offers-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Exclusive <span style={{ color: 'var(--secondary-color)' }}>Design Offers</span></h1>
            <p>Discover our limited-time promotions and transform your space with our special interior design packages.</p>
            <a href="#offers" className="btn">View Offers</a>
          </div>
        </div>
      </section>

      <section className="ribbon-offers" id="offers">
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: '2.8rem', color: 'var(--primary-color)', marginBottom: '2rem' }}>Current Promotions</h2>

          <div className="ribbon-container">
            <div className="ribbon">
              <div className="floating-elements">
                <div className="floating-element"></div>
                <div className="floating-element"></div>
              </div>
              <div className="offer-tag">Limited Time</div>
              <div className="ribbon-content">
                <h3 className="ribbon-title">Living Space Transformation</h3>
                <div className="ribbon-price">Rs 1,50,000 <span className="original-price">Rs 2,10,450</span></div>
                <p className="ribbon-description">Completely redesign your living area with our premium package. Includes furniture selection, color consultation, and custom decor elements.</p>
                <Link to="/bookconsultation" className="btn">Claim Offer by booking us</Link>
              </div>
              <div className="ribbon-image">
                <img src="https://images.unsplash.com/photo-1540638349517-3abd5afc5847?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8NzB8fGludGVyaW9yJTIwZGVzaWdufGVufDB8fDB8fA%3D%3D&auto=format&fit=crop&w=600&q=80" alt="Living Room Design" />
              </div>
            </div>

            <div className="ribbon">
              <div className="floating-elements">
                <div className="floating-element"></div>
                <div className="floating-element"></div>
              </div>
              <div className="offer-tag">Popular</div>
              <div className="ribbon-content">
                <h3 className="ribbon-title">Kitchen Makeover Package</h3>
                <div className="ribbon-price">Rs 2,40,000 <span className="original-price">Rs 3,15,450</span></div>
                <p className="ribbon-description">Transform your kitchen with our expert design service. Includes layout optimization, cabinet design, and premium material selection.</p>
                <Link to="/bookconsultation" className="btn">Claim Offer by booking us</Link>
              </div>
              <div className="ribbon-image">
                <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8NjR8fGludGVyaW9yJTIwZGVzaWdufGVufDB8fDB8fA%3D%3D&auto=format&fit=crop&w=600&q=80" alt="Kitchen Design" />
              </div>
            </div>

            <div className="ribbon">
              <div className="floating-elements">
                <div className="floating-element"></div>
                <div className="floating-element"></div>
              </div>
              <div className="offer-tag">New</div>
              <div className="ribbon-content">
                <h3 className="ribbon-title">Bedroom Sanctuary Design</h3>
                <div className="ribbon-price">Rs 1,00000 <span className="original-price">Rs 2,40,000</span></div>
                <p className="ribbon-description">Create your dream bedroom retreat with our special package. Includes lighting design, textile selection, and custom storage solutions.</p>
                <Link to="/bookconsultation" className="btn">Claim Offer by booking us</Link>
              </div>
              <div className="ribbon-image">
                <img src="https://i.pinimg.com/736x/70/68/d2/7068d265e955acadd225f74067b0e5a4.jpg" alt="Bedroom Design" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Transform Your Space?</h2>
            <p className="cta-text">Contact us today to claim your special offer and begin your interior design journey with Casaverse.</p>
            <Link to="/contact" className="btn">Claim Your Offer Now</Link>
          </div>
        </div>
      </section>

      {/* <Footer /> */}
    </div>
  );
};

export default OffersPage;

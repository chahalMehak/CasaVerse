import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Footer from './Footer';
import Navbar from './Navbar';

const ServicesPage = ({ setCurrentPage }) => {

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

    // Mobile menu toggle with enhanced animation
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenuBtn.classList.toggle('active');
      navMenu.classList.toggle('show');

      // Disable scroll when menu is open
      if (navMenu.classList.contains('show')) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = 'auto';
      }
    });

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('#nav-menu a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('active');
        navMenu.classList.remove('show');
        document.body.style.overflow = 'auto';
      });
    });

    // Animation on scroll
    const animateOnScroll = () => {
      const elements = document.querySelectorAll('.animate');
      elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementPosition < windowHeight - 100) {
          element.classList.add('animated');
        }
      });
    };

    // Initialize animations
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);

    // Service card interaction
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.style.zIndex = '10';
      });

      card.addEventListener('mouseleave', () => {
        card.style.zIndex = '1';
      });
    });

    // Parallax effect for hero section
    const handleParallax = () => {
      const scrolled = window.pageYOffset;
      const hero = document.querySelector('.services-hero');
      if (hero) {
        hero.style.backgroundPositionY = -(scrolled * 0.2) + 'px';
      }
    };
    window.addEventListener('scroll', handleParallax);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('load', animateOnScroll);
      window.removeEventListener('scroll', animateOnScroll);
      window.removeEventListener('scroll', handleParallax);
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
            --transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            --border-radius: 12px;
            --box-shadow: 0 10px 30px rgba(122, 75, 43, 0.15);
            --card-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
          }

          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          }

          body {
            background-color: var(--light-color);
            color: var(--text-color);
            line-height: 1.6;
            overflow-x: hidden;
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

          @media (max-width: 768px) {
            body {
              padding-top: 70px;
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
              transition: var(--transition);
            }
            nav ul.show {
              display: flex;
              animation: fadeIn 0.4s ease forwards;
            }
            nav ul li a {
              color: var(--light-color);
              font-size: 1.5rem;
              padding: 10px 25px;
            }
            nav ul li a::after {
              background: var(--secondary-color);
            }
            nav ul li a:hover {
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

          .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
          }

          .services-hero {
            background: linear-gradient(135deg, rgba(122, 75, 43, 0.9) 0%, rgba(58, 44, 26, 0.8) 100%), url('https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MTB8fGludGVyaW9yJTIwZGVzaWduJTIwc2VydmljZXN8ZW58MHx8MHx8&auto=format&fit=crop&w=1200&q=80') center/cover no-repeat;
            color: var(--white);
            padding: 150px 0 100px;
            text-align: center;
            position: relative;
            overflow: hidden;
          }

          .services-hero h1 {
            font-size: 3.5rem;
            margin-bottom: 1.5rem;
            letter-spacing: 1px;
            text-shadow: 2px 2px 10px rgba(0, 0, 0, 0.3);
          }

          .services-hero p {
            font-size: 1.2rem;
            max-width: 700px;
            margin: 0 auto 2.5rem;
            opacity: 0.9;
          }

          .services-container {
            padding: 100px 0;
            position: relative;
          }

          .services-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 30px;
            margin-top: 50px;
          }

          .service-card {
            background: var(--white);
            border-radius: var(--border-radius);
            overflow: hidden;
            box-shadow: var(--card-shadow);
            transition: var(--transition);
            position: relative;
            height: 400px;
            perspective: 1000px;
            cursor: pointer;
          }

          .service-card-inner {
            position: relative;
            width: 100%;
            height: 100%;
            transition: transform 0.8s;
            transform-style: preserve-3d;
          }

          .service-card:hover .service-card-inner {
            transform: rotateY(180deg);
          }

          .service-card-front,
          .service-card-back {
            position: absolute;
            width: 100%;
            height: 100%;
            -webkit-backface-visibility: hidden;
            backface-visibility: hidden;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            padding: 30px;
          }

          .service-card-front {
            background: linear-gradient(45deg, var(--primary-color), var(--accent-color));
            color: var(--white);
          }

          .service-card-back {
            background: var(--white);
            color: var(--text-color);
            transform: rotateY(180deg);
            text-align: center;
          }

          .service-icon {
            font-size: 3.5rem;
            margin-bottom: 20px;
            color: var(--secondary-color);
            transition: var(--transition);
          }

          .service-card:hover .service-icon {
            transform: scale(1.2);
          }

          .service-title {
            font-size: 1.8rem;
            margin-bottom: 15px;
            font-weight: 700;
          }

          .service-description {
            font-size: 1rem;
            line-height: 1.6;
            margin-bottom: 20px;
          }

          .service-features {
            list-style: none;
            margin-bottom: 25px;
            text-align: left;
          }

          .service-features li {
            margin-bottom: 10px;
            display: flex;
            align-items: center;
          }

          .service-features li i {
            color: var(--secondary-color);
            margin-right: 10px;
          }

          .process-section {
            background: var(--dark-color);
            color: var(--white);
            padding: 100px 0;
            position: relative;
          }

          .process-container {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 40px;
            margin-top: 50px;
          }

          .process-step {
            flex: 1;
            min-width: 250px;
            max-width: 300px;
            text-align: center;
            position: relative;
            padding: 30px 20px;
            background: rgba(255, 255, 255, 0.05);
            border-radius: var(--border-radius);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            transition: var(--transition);
          }

          .process-step:hover {
            transform: translateY(-10px);
            background: rgba(255, 255, 255, 0.1);
          }

          .process-number {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 60px;
            height: 60px;
            background: var(--secondary-color);
            color: var(--white);
            font-size: 1.5rem;
            font-weight: 700;
            border-radius: 50%;
            margin: 0 auto 20px;
            position: relative;
          }

          .process-number::after {
            content: '';
            position: absolute;
            width: 80px;
            height: 80px;
            border: 2px solid var(--secondary-color);
            border-radius: 50%;
            opacity: 0.3;
            animation: pulse 2s infinite;
          }

          @keyframes pulse {
            0% {
              transform: scale(0.8);
              opacity: 0.3;
            }
            50% {
              transform: scale(1.1);
              opacity: 0.1;
            }
            100% {
              transform: scale(0.8);
              opacity: 0.3;
            }
          }

          .cta-section {
            padding: 100px 0;
            text-align: center;
            background: linear-gradient(to right, var(--light-color), #f0e6d8);
          }

          .cta-content {
            max-width: 800px;
            margin: 0 auto;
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

          .footer-column:first-child {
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

          .footer-column a {
            color: #ddd;
            text-decoration: none;
            transition: var(--transition);
          }

          .footer-column a:hover {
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
            transition: var(--transition);
          }

          .social-links a:hover {
            background: var(--secondary-color);
            transform: translateY(-5px);
          }

          .copyright {
            text-align: center;
            padding-top: 30px;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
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

          .section-title {
            text-align: center;
            margin-bottom: 3rem;
            position: relative;
            color: var(--primary-color);
            font-size: 2.5rem;
          }

          .section-title::after {
            content: '';
            display: block;
            width: 80px;
            height: 4px;
            background: var(--secondary-color);
            margin: 15px auto;
            border-radius: 2px;
          }

          .light-title {
            color: var(--white);
          }

          .light-title::after {
            background: var(--secondary-color);
          }

          @media (max-width: 968px) {
            .services-hero h1 {
              font-size: 2.8rem;
            }
            .services-grid {
              grid-template-columns: 1fr;
            }
            .process-container {
              flex-direction: column;
              align-items: center;
            }
          }

          @media (max-width: 768px) {
            .services-hero {
              padding: 120px 0 80px;
            }
            .services-hero h1 {
              font-size: 2.3rem;
            }
            .service-card {
              height: 350px;
            }
            .section-title {
              font-size: 2rem;
            }
          }

          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .animate {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.8s ease, transform 0.8s ease;
          }

          .animate.animated {
            opacity: 1;
            transform: translateY(0);
          }
        `}
      </style>

      {/* <nav id="navbar">
        <div className="logo"><i className="fas fa-home"></i>Casa <span>Verse</span></div>
        <div className="menu-toggle" id="mobile-menu">
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
        <ul id="nav-menu">
          <li><Link to="/home">HOME</Link></li>
          <li><Link to="/faq">ABOUT</Link></li>
          <li><Link to="/services">SERVICES</Link></li>
          <li><Link to="/offers">OFFERS</Link></li>
          <li><Link to="/contact">CONTACT</Link></li>
          <li><Link to="/design">DESIGN</Link></li>
          <li><Link to="/clientshowcase">CLIENT SHOW CASE</Link></li>
          <li><Link to="/faq">REVIEWS</Link></li>
        </ul>
      </nav> */}
      {/* <Navbar /> */}
      <section className="services-hero">
        <div className="container">
          <h1>Transform Your Space with Our Expert Services</h1>
          <p>Discover how Casaverse can bring your vision to life with our comprehensive interior design solutions tailored to your unique style and needs.</p>
          <a href="#services" className="btn">Explore Our Services</a>
        </div>
      </section>

      <section className="services-container" id="services">
        <div className="container">
          <h2 className="section-title">Our Premium Services</h2>
          <div className="services-grid">
            <div className="service-card animate">
              <div className="service-card-inner">
                <div className="service-card-front">
                  <div className="service-icon"><i className="fas fa-couch"></i></div>
                  <h3 className="service-title">Residential Design</h3>
                  <p>Click to learn more</p>
                </div>
                <div className="service-card-back">
                  <h3 className="service-title">Residential Design</h3>
                  <p className="service-description">Transform your home into a personalized sanctuary that reflects your unique style.</p>
                  <ul className="service-features">
                    <li><i className="fas fa-check"></i> Space planning & layout</li>
                    <li><i className="fas fa-check"></i> Furniture selection</li>
                    <li><i className="fas fa-check"></i> Color scheme development</li>
                    <li><i className="fas fa-check"></i> Lighting design</li>
                  </ul>
                  <a href="#" className="btn" style={{ padding: '8px 35px' }}>Learn More</a>
                </div>
              </div>
            </div>

            <div className="service-card animate">
              <div className="service-card-inner">
                <div className="service-card-front">
                  <div className="service-icon"><i className="fas fa-building"></i></div>
                  <h3 className="service-title">Commercial Design</h3>
                  <p>Click to learn more</p>
                </div>
                <div className="service-card-back">
                  <h3 className="service-title">Commercial Design</h3>
                  <p className="service-description">Create inspiring workspaces that boost productivity, reflect your brand identity.</p>
                  <ul className="service-features">
                    <li><i className="fas fa-check"></i> Office space planning</li>
                    <li><i className="fas fa-check"></i> Brand integration</li>
                    <li><i className="fas fa-check"></i> Ergonomic solutions</li>
                    <li><i className="fas fa-check"></i> Reception area design</li>
                  </ul>
                  <a href="#" className="btn" style={{ padding: '8px 35px' }}>Learn More</a>
                </div>
              </div>
            </div>

            <div className="service-card animate">
              <div className="service-card-inner">
                <div className="service-card-front">
                  <div className="service-icon"><i className="fas fa-palette"></i></div>
                  <h3 className="service-title">Color Consultation</h3>
                  <p>Click to learn more</p>
                </div>
                <div className="service-card-back">
                  <h3 className="service-title">Color Consultation</h3>
                  <p className="service-description">Choose the perfect color palette that enhances your space's mood.</p>
                  <ul className="service-features">
                    <li><i className="fas fa-check"></i> Color psychology analysis</li>
                    <li><i className="fas fa-check"></i> Paint selection</li>
                    <li><i className="fas fa-check"></i> Finish recommendations</li>
                    <li><i className="fas fa-check"></i> Whole-home color harmony</li>
                  </ul>
                  <a href="#" className="btn" style={{ padding: '8px 35px' }}>Learn More</a>
                </div>
              </div>
            </div>

            <div className="service-card animate">
              <div className="service-card-inner">
                <div className="service-card-front">
                  <div className="service-icon"><i className="fas fa-ruler-combined"></i></div>
                  <h3 className="service-title">Space Planning</h3>
                  <p>Click to learn more</p>
                </div>
                <div className="service-card-back">
                  <h3 className="service-title">Space Planning</h3>
                  <p className="service-description">Maximize your space's potential with intelligent layouts that improve flow.</p>
                  <ul className="service-features">
                    <li><i className="fas fa-check"></i> Furniture arrangement</li>
                    <li><i className="fas fa-check"></i> Traffic flow optimization</li>
                    <li><i className="fas fa-check"></i> Storage solutions</li>
                    <li><i className="fas fa-check"></i> 3D layout visualization</li>
                  </ul>
                  <a href="#" className="btn" style={{ padding: '8px 35px' }}>Learn More</a>
                </div>
              </div>
            </div>

            <div className="service-card animate">
              <div className="service-card-inner">
                <div className="service-card-front">
                  <div className="service-icon"><i className="fas fa-lightbulb"></i></div>
                  <h3 className="service-title">Lighting Design</h3>
                  <p>Click to learn more</p>
                </div>
                <div className="service-card-back">
                  <h3 className="service-title">Lighting Design</h3>
                  <p className="service-description">Illuminate your space with carefully planned lighting that enhances ambiance.</p>
                  <ul className="service-features">
                    <li><i className="fas fa-check"></i> Ambient lighting design</li>
                    <li><i className="fas fa-check"></i> Task lighting solutions</li>
                    <li><i className="fas fa-check"></i> Accent lighting features</li>
                    <li><i className="fas fa-check"></i> Energy-efficient options</li>
                  </ul>
                  <a href="#" className="btn" style={{ padding: '8px 35px' }}>Learn More</a>
                </div>
              </div>
            </div>

            <div className="service-card animate">
              <div className="service-card-inner">
                <div className="service-card-front">
                  <div className="service-icon"><i className="fas fa-truck"></i></div>
                  <h3 className="service-title">Project Management</h3>
                  <p>Click to learn more</p>
                </div>
                <div className="service-card-back">
                  <h3 className="service-title">Project Management</h3>
                  <p className="service-description">Let us handle the details from concept to completion for design experience.</p>
                  <ul className="service-features">
                    <li><i className="fas fa-check"></i> Contractor coordination</li>
                    <li><i className="fas fa-check"></i> Timeline management</li>
                    <li><i className="fas fa-check"></i> Budget oversight</li>
                    <li><i className="fas fa-check"></i> Quality control</li>
                  </ul>
                  <a href="#" className="btn" style={{ padding: '8px 35px' }}>Learn More</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="process-section">
        <div className="container">
          <h2 className="section-title light-title">Our Design Process</h2>
          <div className="process-container">
            <div className="process-step animate">
              <div className="process-number">1</div>
              <h3>Consultation</h3>
              <p>We begin with an in-depth conversation to understand your vision, needs, and budget.</p>
            </div>
            <div className="process-step animate">
              <div className="process-number">2</div>
              <h3>Concept Development</h3>
              <p>Our team creates initial concepts and mood boards tailored to your preferences.</p>
            </div>
            <div className="process-step animate">
              <div className="process-number">3</div>
              <h3>Design Presentation</h3>
              <p>We present detailed designs, including floor plans, 3D renderings, and material samples.</p>
            </div>
            <div className="process-step animate">
              <div className="process-number">4</div>
              <h3>Implementation</h3>
              <p>We manage the entire process from procurement to installation, ensuring flawless execution.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="section-title">Ready to Transform Your Space?</h2>
            <p>Schedule a free consultation with our design experts to discuss your project and how we can bring your vision to life.</p><br /><br />
            <button
              className="btn"
              onClick={() => setCurrentPage('book-consultation')}
            >
              Book a Consultation
            </button>

          </div>
        </div>
      </section>

      {/* <Footer /> */}
    </div>
  );
};

export default ServicesPage;

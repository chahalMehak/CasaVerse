 import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';

const ReviewsPage = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    rating: '',
    review: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const [expandedReviews, setExpandedReviews] = useState({});

  useEffect(() => {
    // Initialize AOS
    if (window.AOS) {
      window.AOS.init({
        duration: 800,
        once: true,
        offset: 100
      });
    }

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    const handleScroll = () => {
      if (navbar) {
        if (window.scrollY > 50) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
      }
    };
    window.addEventListener('scroll', handleScroll);

    // Back to top button
    const backToTop = document.getElementById('backToTop');
    const handleScrollBackToTop = () => {
      if (backToTop) {
        if (window.pageYOffset > 300) {
          backToTop.classList.add('show');
        } else {
          backToTop.classList.remove('show');
        }
      }
    };
    window.addEventListener('scroll', handleScrollBackToTop);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scroll', handleScrollBackToTop);
    };
  }, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
    document.body.style.overflow = menuOpen ? 'auto' : 'hidden';
  };

  const closeMenu = () => {
    setMenuOpen(false);
    document.body.style.overflow = 'auto';
  };

  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
  };

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setShowSuccess(true);
    setFormData({
      name: '',
      email: '',
      service: '',
      rating: '',
      review: ''
    });
    setTimeout(() => {
      setShowSuccess(false);
    }, 5000);
  };

  const toggleReadMore = (index) => {
    setExpandedReviews({
      ...expandedReviews,
      [index]: !expandedReviews[index]
    });
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div>
      <style>
        {`
          :root {
            --primary-color: #7a4b2b;
            --secondary-color: #d4af37;
            --light-color: #f9f5f0;
            --text-color: #333;
            --transition: all 0.3s ease;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Poppins', sans-serif;
            line-height: 1.6;
            color: var(--text-color);
            background: linear-gradient(135deg, var(--light-color) 0%, #e8e2d8 100%);
            overflow-x: hidden;
        }

        .animated-bg {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: -1;
            overflow: hidden;
        }

        .bg-shape {
            position: absolute;
            border-radius: 50%;
            background: rgba(212, 175, 55, 0.1);
            animation: float 15s infinite ease-in-out;
        }

        .shape-1 {
            width: 300px;
            height: 300px;
            top: 10%;
            left: 5%;
            animation-delay: 0s;
        }

        .shape-2 {
            width: 200px;
            height: 200px;
            top: 60%;
            left: 80%;
            animation-delay: 3s;
        }

        .shape-3 {
            width: 150px;
            height: 150px;
            top: 20%;
            left: 80%;
            animation-delay: 6s;
        }

        .shape-4 {
            width: 250px;
            height: 250px;
            top: 70%;
            left: 10%;
            animation-delay: 9s;
        }

        @keyframes float {
            0%, 100% {
                transform: translateY(0) rotate(0deg);
            }
            33% {
                transform: translateY(-20px) rotate(120deg);
            }
            66% {
                transform: translateY(10px) rotate(240deg);
            }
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

        .main-content {
            padding-top: 100px;
            min-height: 100vh;
        }

        .reviews-header {
            text-align: center;
            padding: 60px 20px;
            background: rgba(255, 255, 255, 0.8);
            backdrop-filter: blur(10px);
            margin: 20px;
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
            position: relative;
            overflow: hidden;
        }

        .reviews-header::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 5px;
            background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
            animation: shimmer 3s infinite;
        }

        @keyframes shimmer {
            0% {
                transform: translateX(-100%);
            }
            100% {
                transform: translateX(100%);
            }
        }

        .reviews-header h1 {
            font-family: 'Playfair Display', serif;
            font-size: 3em;
            color: var(--primary-color);
            margin-bottom: 20px;
            animation: fadeInUp 1s ease;
        }

        .reviews-header p {
            font-size: 1.2em;
            color: var(--text-color);
            max-width: 600px;
            margin: 0 auto;
            animation: fadeInUp 1s ease 0.2s both;
        }

        .stats-section {
            display: flex;
            justify-content: center;
            gap: 30px;
            padding: 40px 5%;
            flex-wrap: wrap;
        }

        .stat-card {
            background: rgba(255, 255, 255, 0.8);
            backdrop-filter: blur(10px);
            border-radius: 15px;
            padding: 25px;
            text-align: center;
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
            transition: var(--transition);
            min-width: 200px;
        }

        .stat-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
        }

        .stat-number {
            font-size: 2.5em;
            font-weight: 700;
            color: var(--primary-color);
            margin-bottom: 10px;
        }

        .stat-label {
            color: var(--text-color);
            font-size: 1.1em;
        }

        .filter-section {
            text-align: center;
            padding: 20px 5%;
            background: rgba(255, 255, 255, 0.6);
            backdrop-filter: blur(5px);
        }

        .filter-buttons {
            display: flex;
            justify-content: center;
            gap: 15px;
            flex-wrap: wrap;
        }

        .filter-btn {
            background: var(--primary-color);
            color: var(--light-color);
            border: none;
            padding: 10px 20px;
            border-radius: 25px;
            cursor: pointer;
            transition: var(--transition);
            font-weight: 500;
        }

        .filter-btn:hover,
        .filter-btn.active {
            background: var(--secondary-color);
            color: var(--primary-color);
            transform: translateY(-3px);
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }

        .reviews-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 30px;
            padding: 40px 5%;
        }

        .review-card {
            background: rgba(255, 255, 255, 0.9);
            backdrop-filter: blur(15px);
            border-radius: 15px;
            padding: 25px;
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
            transition: var(--transition);
            opacity: 0;
            transform: translateY(30px);
            animation: fadeInUp 0.8s ease-out forwards;
            position: relative;
            overflow: hidden;
        }

        .review-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, rgba(122, 75, 43, 0.05) 0%, rgba(212, 175, 55, 0.05) 100%);
            opacity: 0;
            transition: var(--transition);
            z-index: 1;
        }

        .review-card:hover::before {
            opacity: 1;
        }

        .review-card:nth-child(1) {
            animation-delay: 0.1s;
        }

        .review-card:nth-child(2) {
            animation-delay: 0.2s;
        }

        .review-card:nth-child(3) {
            animation-delay: 0.3s;
        }

        .review-card:nth-child(4) {
            animation-delay: 0.4s;
        }

        .review-card:nth-child(5) {
            animation-delay: 0.5s;
        }

        .review-card:nth-child(6) {
            animation-delay: 0.6s;
        }

        .review-card:nth-child(7) {
            animation-delay: 0.7s;
        }

        .review-card:nth-child(8) {
            animation-delay: 0.8s;
        }

        @keyframes fadeInUp {
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .review-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
        }

        .review-header {
            display: flex;
            align-items: center;
            margin-bottom: 15px;
            position: relative;
            z-index: 2;
        }

        .review-avatar {
            width: 60px;
            height: 60px;
            border-radius: 50%;
            margin-right: 15px;
            object-fit: cover;
            border: 2px solid var(--secondary-color);
            transition: var(--transition);
        }

        .review-card:hover .review-avatar {
            transform: scale(1.1);
        }

        .review-info h4 {
            font-family: 'Playfair Display', serif;
            color: var(--primary-color);
            margin-bottom: 5px;
            transition: var(--transition);
        }

        .review-card:hover .review-info h4 {
            color: var(--secondary-color);
        }

        .stars {
            color: var(--secondary-color);
            margin-bottom: 10px;
        }

        .review-text {
            color: var(--text-color);
            line-height: 1.6;
            position: relative;
            z-index: 2;
            max-height: 120px;
            overflow: hidden;
            transition: max-height 0.5s ease;
        }

        .review-text.expanded {
            max-height: 500px;
        }

        .read-more {
            color: var(--secondary-color);
            font-weight: 600;
            cursor: pointer;
            display: inline-block;
            margin-top: 10px;
            transition: var(--transition);
        }

        .read-more:hover {
            color: var(--primary-color);
        }

        .review-date {
            color: #888;
            font-size: 0.9em;
            margin-top: 10px;
            text-align: right;
        }

        .add-review-section {
            padding: 40px 5%;
            background: rgba(255, 255, 255, 0.8);
            backdrop-filter: blur(10px);
            margin: 20px;
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
            position: relative;
            overflow: hidden;
        }

        .add-review-section::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 5px;
            background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
        }

        .add-review-section h2 {
            text-align: center;
            font-family: 'Playfair Display', serif;
            color: var(--primary-color);
            margin-bottom: 30px;
        }

        .review-form {
            max-width: 600px;
            margin: 0 auto;
        }

        .form-group {
            margin-bottom: 20px;
        }

        .form-group label {
            display: block;
            margin-bottom: 5px;
            font-weight: 500;
            color: var(--primary-color);
        }

        .form-group input,
        .form-group textarea,
        .form-group select {
            width: 100%;
            padding: 12px;
            border: 1px solid rgba(122, 75, 43, 0.2);
            border-radius: 8px;
            font-family: 'Poppins', sans-serif;
            transition: var(--transition);
            background: rgba(255, 255, 255, 0.8);
        }

        .form-group input:focus,
        .form-group textarea:focus,
        .form-group select:focus {
            outline: none;
            border-color: var(--secondary-color);
            box-shadow: 0 0 0 2px rgba(212, 175, 55, 0.2);
        }

        .rating-input {
            display: flex;
            flex-direction: row-reverse;
            gap: 5px;
        }

        .rating-input input[type="radio"] {
            display: none;
        }

        .rating-input label {
            font-size: 25px;
            color: #ddd;
            cursor: pointer;
            transition: var(--transition);
        }

        .rating-input input[type="radio"]:checked + label,
        .rating-input input[type="radio"]:checked ~ label,
        .rating-input label:hover,
        .rating-input label:hover ~ label {
            color: var(--secondary-color);
        }

        .submit-btn {
            background: var(--primary-color);
            color: var(--light-color);
            border: none;
            padding: 12px 30px;
            border-radius: 25px;
            cursor: pointer;
            font-weight: 600;
            transition: var(--transition);
            display: block;
            margin: 0 auto;
        }

        .submit-btn:hover {
            background: var(--secondary-color);
            color: var(--primary-color);
            transform: translateY(-3px);
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }

        .success-message {
            background: rgba(212, 175, 55, 0.1);
            border: 1px solid var(--secondary-color);
            border-radius: 8px;
            padding: 15px;
            margin-top: 20px;
            text-align: center;
            color: var(--primary-color);
            display: none;
        }

        .success-message.show {
            display: block;
        }

        .back-to-top {
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: var(--primary-color);
            color: var(--light-color);
            border: none;
            border-radius: 50%;
            width: 50px;
            height: 50px;
            font-size: 20px;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: var(--transition);
            z-index: 1000;
            box-shadow: 0 4px 12px rgba(122, 75, 43, 0.6);
            animation: pulse 2s infinite;
        }

        @keyframes pulse {
            0% {
                box-shadow: 0 0 0 0 rgba(122, 75, 43, 0.7);
            }
            70% {
                box-shadow: 0 0 0 10px rgba(122, 75, 43, 0);
            }
            100% {
                box-shadow: 0 0 0 0 rgba(122, 75, 43, 0);
            }
        }

        .back-to-top.show {
            opacity: 1;
            visibility: visible;
        }

        .back-to-top:hover {
            background: var(--secondary-color);
            color: var(--primary-color);
            transform: translateY(-5px);
        }

        footer {
            background: var(--primary-color);
            color: white;
            padding: 60px 0 30px;
            position: relative;
        }

        .footer-content {
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            margin-bottom: 40px;
            padding: 0 5%;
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
            color: white;
            font-size: 1.3em;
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
            font-size: 0.95em;
            opacity: 0.9;
        }

        @media (max-width: 768px) {
            .reviews-header h1 {
                font-size: 2em;
            }
            .reviews-grid {
                grid-template-columns: 1fr;
                padding: 20px 5%;
            }
            .filter-buttons {
                flex-direction: column;
                align-items: center;
            }
            .review-card {
                padding: 20px;
            }
            .footer-content {
                flex-direction: column;
                gap: 25px;
            }
            .stats-section {
                flex-direction: column;
                align-items: center;
            }
        }

        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        `}
      </style>

      {/* Animated Background */}
      <div className="animated-bg">
        <div className="bg-shape shape-1"></div>
        <div className="bg-shape shape-2"></div>
        <div className="bg-shape shape-3"></div>
        <div className="bg-shape shape-4"></div>
      </div>

      {/* Enhanced Navbar */}
      {/* <nav id="navbar">
        <div className="logo"><i className="fas fa-home"></i>Casa <span>Verse</span></div>
        <div className={`menu-toggle ${menuOpen ? 'active' : ''}`} id="mobile-menu" onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
        <ul id="nav-menu" className={menuOpen ? 'show' : ''}>
          <li><Link to="/" onClick={closeMenu}>HOME</Link></li>
          <li><Link to="/about" onClick={closeMenu}>ABOUT</Link></li>
          <li><Link to="/services" onClick={closeMenu}>SERVICES</Link></li>
          <li><Link to="/offers" onClick={closeMenu}>OFFERS</Link></li>
          <li><Link to="/contact" onClick={closeMenu}>CONTACT</Link></li>
          <li><Link to="/design" onClick={closeMenu}>DESIGN</Link></li>
          <li><Link to="/clientshowcase" onClick={closeMenu}>CLIENT SHOW CASE</Link></li>
          <li><Link to="/reviews" onClick={closeMenu}>REVIEWS</Link></li>
        </ul>
      </nav> */}
      {/* <Navbar /> */}
      {/* Back to Top Button */}
      <button className="back-to-top" id="backToTop" onClick={scrollToTop}><i className="fas fa-arrow-up"></i></button>

      {/* Main Content */}
      <div className="main-content">
        <div className="reviews-header">
          <h1>Customer Reviews</h1>
          <p>Hear what our satisfied clients have to say about their transformative interior design experiences with CasaVerse.</p>
        </div>

        {/* Stats Section */}
        <div className="stats-section">
          <div className="stat-card" data-aos="fade-up" data-aos-delay="100">
            <div className="stat-number">4.9</div>
            <div className="stat-label">Average Rating</div>
          </div>
          <div className="stat-card" data-aos="fade-up" data-aos-delay="200">
            <div className="stat-number">250+</div>
            <div className="stat-label">Happy Clients</div>
          </div>
          <div className="stat-card" data-aos="fade-up" data-aos-delay="300">
            <div className="stat-number">98%</div>
            <div className="stat-label">Would Recommend</div>
          </div>
        </div>

        {/* Filter Section */}
        <div className="filter-section">
          <div className="filter-buttons">
            <button className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`} data-filter="all" onClick={() => handleFilterClick('all')}>All Reviews</button>
            <button className={`filter-btn ${activeFilter === '5' ? 'active' : ''}`} data-filter="5" onClick={() => handleFilterClick('5')}>5 Stars</button>
            <button className={`filter-btn ${activeFilter === '4' ? 'active' : ''}`} data-filter="4" onClick={() => handleFilterClick('4')}>4 Stars</button>
            <button className={`filter-btn ${activeFilter === '3' ? 'active' : ''}`} data-filter="3" onClick={() => handleFilterClick('3')}>3 Stars & Below</button>
          </div>
        </div>

        <div className="reviews-grid" id="reviewsGrid">
          {[
            { id: 1, name: 'Dilan Yagmur', avatar: 'https://i.pinimg.com/736x/00/44/75/00447583f0468dd43d588e2939293f70.jpg', rating: 5, text: 'CasaVerse transformed our outdated living room into a modern sanctuary. Their attention to detail and creative vision exceeded our expectations. The team was professional and delivered on time! The transformation was so incredible that our friends and family can\'t believe it\'s the same space. We\'re thrilled with every aspect of the design process and final result.', date: 'March 15, 2024' },
            { id: 2, name: 'Michael Chen', avatar: 'https://i.pinimg.com/736x/c1/fb/8e/c1fb8eeec5172b1d3e12ce76ca4e2741.jpg', rating: 5, text: 'Working with CasaVerse was an absolute pleasure. They understood our aesthetic immediately and brought our vision to life. The quality of materials and craftsmanship is outstanding. Every detail was carefully considered, from the custom cabinetry to the lighting fixtures. The project management was seamless, and we felt supported throughout the entire process.', date: 'February 28, 2024' },
            { id: 3, name: 'Hendey Ercel', avatar: 'https://i.pinimg.com/736x/3d/e5/f0/3de5f0bc3ba5399047b9fb6d45b5c249.jpg', rating: 4, text: 'Great experience overall! The design team was creative and responsive. There was a slight delay in delivery, but they communicated well throughout the process. The final result was worth the wait. The color palette they suggested perfectly complemented our existing furniture, and the space feels both luxurious and comfortable.', date: 'January 12, 2024' },
            { id: 4, name: 'Baris Baktas', avatar: 'https://i.pinimg.com/736x/e2/ed/f0/e2edf0bcec0d3eae83a65e0560056665.jpg', rating: 5, text: 'I can\'t recommend CasaVerse enough! They transformed our entire home with such elegance and sophistication. The team was professional, creative, and truly listened to our needs. They managed to incorporate our family heirlooms into a modern design seamlessly. Every room now tells a story while maintaining a cohesive aesthetic throughout the house.', date: 'December 5, 2023' },
            { id: 5, name: 'Jessica Williams', avatar: 'https://i.pinimg.com/736x/21/fa/6b/21fa6b828b44aca77a79b4219c12371f.jpg', rating: 4, text: 'Beautiful work on our kitchen renovation. The designers were attentive to our budget and created a space that\'s both functional and stunning. Minor communication issues, but overall very satisfied. The custom island has become the heart of our home, and the lighting design makes the space feel warm and inviting at all times of day.', date: 'November 18, 2023' },
            { id: 6, name: 'Robert Garcia', avatar: 'https://i.pinimg.com/736x/69/ec/26/69ec26f892e2cb8ae6dfa88e22347001.jpg', rating: 5, text: 'CasaVerse exceeded all our expectations. They transformed our bland office space into an inspiring work environment. The team was professional, creative, and delivered ahead of schedule! The acoustic solutions they implemented have dramatically improved our focus, and the biophilic design elements have boosted team morale significantly.', date: 'October 30, 2023' },
            { id: 7, name: 'Sophia Lee', avatar: 'https://i.pinimg.com/736x/05/6f/16/056f16598bc68e81108968e7433f810b.jpg', rating: 3, text: 'The design was beautiful, but there were some delays in the project timeline. The final result was good, though not exactly what we had envisioned. Communication could have been better. However, the team did make efforts to address our concerns, and the quality of the finished work is commendable. We appreciate their willingness to make adjustments.', date: 'September 22, 2023' },
            { id: 8, name: 'Olivia Martinez', avatar: 'https://i.pinimg.com/736x/63/1e/d2/631ed257a95f91f5c7baa0bdfb6b9faa.jpg', rating: 5, text: 'Absolutely thrilled with our bedroom makeover! CasaVerse captured our style perfectly and created a serene retreat. The quality is exceptional and the team was wonderful to work with. The custom headboard and lighting create such a cozy atmosphere, and the walk-in closet organization system has completely transformed my morning routine. Worth every penny!', date: 'August 15, 2023' }
          ].filter(review => {
            if (activeFilter === 'all') return true;
            if (activeFilter === '3') return review.rating <= 3;
            return review.rating == activeFilter;
          }).map((review) => (
            <div key={review.id} className="review-card" data-rating={review.rating}>
              <div className="review-header">
                <img src={review.avatar} alt={review.name} className="review-avatar" />
                <div className="review-info">
                  <h4>{review.name}</h4>
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className={`fas fa-star ${i < review.rating ? '' : 'far'}`}></i>
                    ))}
                  </div>
                </div>
              </div>
              <div className={`review-text ${expandedReviews[review.id] ? 'expanded' : ''}`}>
                <p>{review.text}</p>
              </div>
              <span className="read-more" onClick={() => toggleReadMore(review.id)}>
                {expandedReviews[review.id] ? 'Read Less' : 'Read More'}
              </span>
              <div className="review-date">{review.date}</div>
            </div>
          ))}
        </div>

        {/* Add Review Form */}
        <div className="add-review-section">
          <h2>Share Your Experience</h2>
          <form className="review-form" id="reviewForm" onSubmit={handleFormSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input type="text" id="name" name="name" value={formData.name} onChange={handleFormChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" name="email" value={formData.email} onChange={handleFormChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="service">Service Used</label>
              <select id="service" name="service" value={formData.service} onChange={handleFormChange} required>
                <option value="">Select a service</option>
                <option value="residential">Residential Design</option>
                <option value="commercial">Commercial Design</option>
                <option value="renovation">Renovation</option>
                <option value="consultation">Design Consultation</option>
              </select>
            </div>
            <div className="form-group">
              <label>Your Rating</label>
              <div className="rating-input">
                {[5,4,3,2,1].map(num => (
                  <React.Fragment key={num}>
                    <input type="radio" id={`star${num}`} name="rating" value={num} checked={formData.rating == num} onChange={handleFormChange} />
                    <label htmlFor={`star${num}`}>★</label>
                  </React.Fragment>
                ))}
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="review">Your Review</label>
              <textarea id="review" name="review" rows="5" value={formData.review} onChange={handleFormChange} required></textarea>
            </div>
            <button type="submit" className="submit-btn">Submit Review</button>
            <div className={`success-message ${showSuccess ? 'show' : ''}`}>
              Thank you for your review! It will be published after moderation.
            </div>
          </form>
        </div>

        {/* Footer */}
        {/* <footer>
          <div className="footer-content">
            <div className="footer-column">
              <h3>CasaVerse</h3>
              <p>Transforming spaces into dreams with innovative interior design solutions.</p>
            </div>
            <div className="footer-column">
              <h3>Quick Links</h3>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/offers">Offers</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>
            <div className="footer-column">
              <h3>Services</h3>
              <ul>
                <li><Link to="/services">Residential Design</Link></li>
                <li><Link to="/services">Commercial Design</Link></li>
                <li><Link to="/services">Renovation</Link></li>
                <li><Link to="/services">Consultation</Link></li>
              </ul>
            </div>
            <div className="footer-column">
              <h3>Follow Us</h3>
              <div className="social-links">
                <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
                <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
                <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
                <a href="#" aria-label="Pinterest"><i className="fab fa-pinterest"></i></a>
              </div>
            </div>
          </div>
          <div className="copyright">
            <p>&copy; 2024 CasaVerse. All rights reserved.</p>
          </div>
        </footer> */}
      </div>
    </div>
  );
};

export default ReviewsPage;

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Footer from './Footer';
import Navbar from './Navbar';

const FAQPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFAQ, setActiveFAQ] = useState(null);

  const faqData = [
    {
      category: 'Services & Process',
      icon: 'fas fa-box',
      items: [
        {
          question: 'What interior design services do you offer?',
          answer: 'We offer a comprehensive range of services including residential design, commercial spaces, color consultation, furniture selection, space planning, 3D visualization, and project management. Each project is tailored to your specific needs and vision.'
        },
        {
          question: 'How does the design process work?',
          answer: 'Our process begins with an initial consultation to understand your vision and requirements. We then develop a concept, create detailed designs, present them for your feedback, and once approved, we assist with implementation and sourcing of materials and furnishings.'
        },
        {
          question: 'Do you work with contractors and architects?',
          answer: 'Yes, we collaborate with a network of trusted contractors, architects, and craftsmen to ensure your project is executed seamlessly. We can manage these relationships on your behalf or work with your existing team.'
        }
      ]
    },
    {
      category: 'Pricing & Packages',
      icon: 'fas fa-dollar-sign',
      items: [
        {
          question: 'What are your pricing structures?',
          answer: 'We offer flexible pricing options including flat fee packages, hourly rates, and percentage-based pricing for larger projects. During our initial consultation, we\'ll recommend the best approach for your specific needs and provide a detailed estimate.'
        },
        {
          question: 'Do you offer free consultations?',
          answer: 'Yes, we offer a complimentary 30-minute initial consultation either virtually or in-person to discuss your project, understand your needs, and determine if we\'re a good fit for your vision.'
        },
        {
          question: 'What is included in your design packages?',
          answer: 'Our packages typically include concept development, floor plans, color schemes, material selection, furniture recommendations, lighting plans, and access to trade discounts. Higher-tier packages include 3D renderings and project management services.'
        }
      ]
    },
    {
      category: 'Timeline & Scheduling',
      icon: 'fas fa-clock',
      items: [
        {
          question: 'How long does a typical project take?',
          answer: 'Project timelines vary based on scope and complexity. A single room refresh may take 2-4 weeks, while a full home renovation can take 3-6 months. We\'ll provide a detailed timeline during the planning phase and keep you updated throughout the process.'
        },
        {
          question: 'How far in advance should I book your services?',
          answer: 'We recommend booking 4-8 weeks in advance, especially for larger projects. However, we sometimes have availability for smaller consultations with shorter notice. Feel free to contact us to check our current availability.'
        }
      ]
    },
    {
      category: 'Style & Customization',
      icon: 'fas fa-palette',
      items: [
        {
          question: 'Can you work with my existing furniture?',
          answer: 'Absolutely! We love incorporating cherished pieces into new designs. During our consultation, we\'ll assess your existing furniture and recommend how to best integrate it with new elements for a cohesive look.'
        },
        {
          question: 'What if I\'m not sure about my style preferences?',
          answer: 'Many clients come to us unsure of their style preferences. We have a structured process to help you discover your design aesthetic through questionnaires, inspiration boards, and samples. We\'ll guide you toward a style that reflects your personality and meets your functional needs.'
        }
      ]
    }
  ];

  const toggleFAQ = (index) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  const highlightText = (text, term) => {
    if (!term) return text;
    const regex = new RegExp(`(${term})`, 'gi');
    return text.replace(regex, '<span class="highlight">$1</span>');
  };

  const filteredFAQs = faqData.map(category => ({
    ...category,
    items: category.items.filter(item =>
      item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.items.length > 0);

  useEffect(() => {
    const animateOnScroll = () => {
      const elements = document.querySelectorAll('.animate-fadeIn');
      elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementPosition < windowHeight - 100) {
          element.style.opacity = '1';
          element.style.transform = 'translateY(0)';
        }
      });
    };

    document.querySelectorAll('.animate-fadeIn').forEach(element => {
      element.style.opacity = '0';
      element.style.transform = 'translateY(20px)';
      element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);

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

    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenuBtn.classList.toggle('active');
      navMenu.classList.toggle('show');
      document.body.style.overflow = navMenu.classList.contains('show') ? 'hidden' : 'auto';
    });

    document.querySelectorAll('#nav-menu a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('active');
        navMenu.classList.remove('show');
        document.body.style.overflow = 'auto';
      });
    });

    return () => {
      window.removeEventListener('load', animateOnScroll);
      window.removeEventListener('scroll', animateOnScroll);
      window.removeEventListener('scroll', handleScroll);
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
            --transition: all 0.3s ease;
            --border-radius: 8px;
            --box-shadow: 0 4px 12px rgba(122, 75, 43, 0.15);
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
            padding-top: 80px;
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
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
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
            background-color: var(--white);
          }

          .menu-toggle.active .bar:nth-child(2) {
            opacity: 0;
          }

          .menu-toggle.active .bar:nth-child(3) {
            transform: translateY(-9px) rotate(-45deg);
            background-color: var(--white);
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
              color: var(--white);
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
            margin: 2rem auto;
            padding: 0 20px;
          }

          .page-title {
            text-align: center;
            margin-bottom: 3rem;
            position: relative;
            color: var(--primary-color);
            font-size: 2.5rem;
          }

          .page-title::after {
            content: '';
            display: block;
            width: 80px;
            height: 4px;
            background: var(--secondary-color);
            margin: 10px auto;
            border-radius: 2px;
          }

          .search-container {
            max-width: 600px;
            margin: 0 auto 3rem;
            position: relative;
          }

          .search-box {
            width: 100%;
            padding: 15px 20px;
            border: 2px solid var(--primary-color);
            border-radius: var(--border-radius);
            font-size: 1rem;
            background-color: var(--white);
            transition: var(--transition);
            box-shadow: var(--box-shadow);
          }

          .search-box:focus {
            outline: none;
            border-color: var(--secondary-color);
            box-shadow: 0 0 0 3px rgba(199, 146, 43, 0.3);
          }

          .faq-container {
            display: grid;
            grid-template-columns: 1fr;
            gap: 1.5rem;
            margin-bottom: 3rem;
          }

          .faq-category {
            background-color: var(--white);
            border-radius: var(--border-radius);
            box-shadow: var(--box-shadow);
            padding: 1.5rem;
            margin-bottom: 1rem;
          }

          .category-title {
            color: var(--primary-color);
            margin-bottom: 1.5rem;
            padding-bottom: 0.5rem;
            border-bottom: 2px solid var(--light-color);
            display: flex;
            align-items: center;
          }

          .category-title i {
            margin-right: 10px;
            color: var(--secondary-color);
          }

          .faq-item {
            margin-bottom: 1rem;
            border-radius: var(--border-radius);
            overflow: hidden;
            transition: var(--transition);
          }

          .faq-question {
            background-color: var(--light-color);
            color: var(--dark-color);
            padding: 1rem 1.5rem;
            cursor: pointer;
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-weight: 600;
            transition: var(--transition);
          }

          .faq-question:hover {
            background-color: rgba(122, 75, 43, 0.1);
          }

          .faq-question i {
            transition: var(--transition);
          }

          .faq-answer {
            background-color: var(--white);
            padding: 0;
            max-height: 0;
            overflow: hidden;
            transition: var(--transition);
          }

          .faq-answer-content {
            padding: 1.5rem;
          }

          .faq-item.active .faq-question {
            background-color: var(--primary-color);
            color: var(--white);
          }

          .faq-item.active .faq-question i {
            transform: rotate(180deg);
          }

          .faq-item.active .faq-answer {
            max-height: 500px;
            border-left: 3px solid var(--secondary-color);
          }

          .contact-section {
            background: linear-gradient(to right, var(--primary-color), var(--accent-color));
            padding: 3rem 2rem;
            border-radius: var(--border-radius);
            color: var(--white);
            text-align: center;
            margin-bottom: 2rem;
          }

          .contact-section h2 {
            margin-bottom: 1.5rem;
          }

          .btn {
            display: inline-block;
            background-color: var(--secondary-color);
            color: var(--white);
            padding: 12px 25px;
            border: none;
            border-radius: var(--border-radius);
            font-weight: 600;
            cursor: pointer;
            transition: var(--transition);
            text-decoration: none;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          }

          .btn:hover {
            background-color: var(--accent-color);
            transform: translateY(-2px);
            box-shadow: 0 6px 8px rgba(0, 0, 0, 0.15);
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .animate-fadeIn {
            animation: fadeIn 0.5s ease forwards;
          }

          .decorative-element {
            position: absolute;
            width: 200px;
            height: 200px;
            background: rgba(199, 146, 43, 0.1);
            border-radius: 50%;
            z-index: -1;
          }

          .decor-1 {
            top: 10%;
            left: -100px;
          }

          .decor-2 {
            bottom: 20%;
            right: -100px;
          }

          .highlight {
            background-color: rgba(199, 146, 43, 0.3);
            padding: 2px 0;
            border-radius: 3px;
          }

          @media (min-width: 768px) {
            .faq-container {
              grid-template-columns: repeat(2, 1fr);
            }
            .page-title {
              font-size: 2.5rem;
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
          }

          .copyright {
            text-align: center;
            padding-top: 30px;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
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

      <div className="decorative-element decor-1"></div>
      <div className="decorative-element decor-2"></div>

      <div className="container">
        <h1 className="page-title">Frequently Asked Questions</h1>

        <div className="search-container">
          <input
            type="text"
            className="search-box"
            placeholder="Search for questions or topics..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="faq-container">
          {filteredFAQs.map((category, categoryIndex) => (
            <div key={categoryIndex} className="faq-category">
              <h2 className="category-title">
                <i className={category.icon}></i> {category.category}
              </h2>
              {category.items.map((item, itemIndex) => {
                const globalIndex = `${categoryIndex}-${itemIndex}`;
                return (
                  <div
                    key={itemIndex}
                    className={`faq-item animate-fadeIn ${activeFAQ === globalIndex ? 'active' : ''}`}
                  >
                    <div className="faq-question" onClick={() => toggleFAQ(globalIndex)}>
                      <span dangerouslySetInnerHTML={{ __html: highlightText(item.question, searchTerm) }} />
                      <i className="fas fa-chevron-down"></i>
                    </div>
                    <div className="faq-answer">
                      <div
                        className="faq-answer-content"
                        dangerouslySetInnerHTML={{ __html: highlightText(item.answer, searchTerm) }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        <div className="contact-section">
          <h2>Still have questions?</h2>
          <p>Get in touch with our team for personalized assistance with your interior design project.</p>
          <Link to="/contact" className="btn">Contact us</Link>
        </div>
      </div>

      {/* <Footer /> */}
    </div>
  );
};

export default FAQPage;

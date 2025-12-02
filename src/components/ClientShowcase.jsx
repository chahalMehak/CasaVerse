import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import './ClientShowcase.css';
import Footer from './Footer';
import Navbar from './Navbar';

const ClientShowcase = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [itemPositions, setItemPositions] = useState([]);
  const showcaseContainerRef = useRef(null);

  const portfolioItems = [
    {
      id: 1,
      title: "Modern Luxury Apartment",
      category: "Residential",
      image: "https://i.pinimg.com/1200x/73/f4/fc/73f4fc255b81c47a77f2af814e4a01d5.jpg",
      description: "A complete transformation of a downtown apartment into a modern luxury living space with custom furniture and smart home integration."
    },
    {
      id: 2,
      title: "Cozy Family Home",
      category: "Residential",
      image: "https://i.pinimg.com/1200x/3a/a4/1c/3aa41c32393ae538c7a2ccde1a28a57e.jpg",
      description: "Warm and inviting family home design with functional spaces for both adults and children, featuring custom storage solutions."
    },
    {
      id: 3,
      title: "Tech Startup Office",
      category: "Commercial",
      image: "https://i.pinimg.com/736x/2e/58/de/2e58de034e9bcfe75ebb236502b2b536.jpg",
      description: "Creative office space designed to foster collaboration and innovation, with flexible workspaces and modern amenities."
    },
    {
      id: 4,
      title: "Boutique Hotel Lobby",
      category: "Hospitality",
      image: "https://i.pinimg.com/1200x/27/3f/d1/273fd144bbd2335c683c15464eba5107.jpg",
      description: "Elegant and welcoming hotel lobby design that creates a memorable first impression for guests with custom lighting and furniture."
    },
    {
      id: 5,
      title: "Minimalist Retail Store",
      category: "Commercial",
      image: "https://i.pinimg.com/736x/17/f1/23/17f123e2f78ec72c9bd8832f13129eba.jpg",
      description: "Clean and minimalist retail space designed to showcase products while providing an enjoyable shopping experience."
    },
    {
      id: 6,
      title: "Executive Conference Room",
      category: "Commercial",
      image: "https://i.pinimg.com/736x/fc/83/c3/fc83c3a1897c75a6305759a3f7ce7ef2.jpg",
      description: "Professional and technology-enabled conference room designed for executive meetings and client presentations."
    }
  ];

  const testimonials = [
    {
      text: "\"Casaverse transformed our outdated living space into a modern, functional, and beautiful area that we love spending time in. Their attention to detail and creative solutions exceeded our expectations.\"",
      author: "Sarah Johnson",
      role: "Residential Client"
    },
    {
      text: "\"The office redesign by Casaverse has significantly improved our work environment. Our employees are happier and more productive, and clients are consistently impressed with our space.\"",
      author: "Michael Thompson",
      role: "CEO, Tech Innovations"
    },
    {
      text: "\"Working with Casaverse on our restaurant redesign was a fantastic experience. They captured our vision perfectly and created an atmosphere that keeps customers coming back.\"",
      author: "Elena Rodriguez",
      role: "Owner, Bella Cucina"
    }
  ];

  const getCardSize = () => {
    let cardW = 250, cardH = 330;
    if (window.innerWidth <= 968) {
      cardW = 220;
      cardH = 300;
    }
    if (window.innerWidth <= 768) {
      cardW = 200;
      cardH = 270;
    }
    if (window.innerWidth <= 600) {
      cardW = 180;
      cardH = 240;
    }
    return { cardW, cardH };
  };

  const initShowcase = () => {
    if (!showcaseContainerRef.current) return;
    const container = showcaseContainerRef.current;
    const { cardW, cardH } = getCardSize();
    const containerWidth = container.offsetWidth;
    const containerHeight = container.offsetHeight;
    const itemCount = portfolioItems.length;
    const minAngle = Math.PI * 2 / itemCount;
    const minRadius = (cardW / 2) / Math.sin(minAngle / 2) + 20;
    let safeTopOffset = 80;
    if (window.innerWidth <= 600) safeTopOffset = 40;
    const radius = Math.max(minRadius, Math.min(containerWidth, containerHeight) * 0.35);
    const centerX = containerWidth / 2;
    const centerY = containerHeight / 2 + safeTopOffset;
    const positions = portfolioItems.map((item, index) => {
      const angle = (index / itemCount) * Math.PI * 2;
      const x = centerX + radius * Math.cos(angle);
      const y = centerY + radius * Math.sin(angle);
      return {
        left: `${x - cardW / 2}px`,
        top: `${y - cardH / 2}px`,
        width: `${cardW}px`,
        height: `${cardH}px`,
        zIndex: index === activeIndex ? '10' : '1',
        transform: ''
      };
    });
    setItemPositions(positions);
  };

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

    // Testimonial auto-rotate
    const testimonialInterval = setInterval(() => {
      setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
    }, 3000);

    // Initialize showcase
    setTimeout(initShowcase, 100);

    // Resize listener
    const handleResize = () => initShowcase();
    window.addEventListener('resize', handleResize);

    // Keyboard navigation
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        prevItem();
      } else if (e.key === 'ArrowRight') {
        nextItem();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
      clearInterval(testimonialInterval);
    };
  }, [testimonials.length, activeIndex]);

  const nextItem = () => {
    setActiveIndex(prev => (prev + 1) >= portfolioItems.length ? 0 : prev + 1);
  };

  const prevItem = () => {
    setActiveIndex(prev => prev - 1 < 0 ? portfolioItems.length - 1 : prev - 1);
  };

  const setActiveItem = (index) => {
    setActiveIndex(index);
  };

  const setTestimonial = (index) => {
    setCurrentTestimonial(index);
  };

  return (
    <div>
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
      <div className="decorative-circle circle-1"></div>
      <div className="decorative-circle circle-2"></div>

      <div className="container">
        <h1 className="page-title">Our Client Showcase</h1>
        <p className="page-subtitle">
          Explore our carefully curated selection of interior design projects. Click on any project to learn more.
        </p>
        <div className="showcase-wrapper">
          <div className="showcase-container" id="showcaseContainer" ref={showcaseContainerRef}>
            {portfolioItems.map((item, index) => (
              <div
                key={item.id}
                className={`showcase-item ${index === activeIndex ? 'active floating' : ''}`}
                onClick={() => setActiveItem(index)}
                style={itemPositions[index] || {}}
              >
                <img src={item.image} alt={item.title} className="showcase-img" />
                <div className="showcase-overlay">
                  <h3 className="showcase-title">{item.title}</h3>
                  <span className="showcase-category">{item.category}</span>
                  <p className="showcase-desc">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="showcase-controls">
          <button className="control-btn" onClick={prevItem}><i className="fas fa-arrow-left"></i></button>
          <button className="control-btn" onClick={nextItem}><i className="fas fa-arrow-right"></i></button>
        </div>
        <div className="testimonials">
          <h2 className="testimonials-title">What Our Clients Say</h2>
          <div className="testimonial-slider">
            {testimonials.map((testimonial, index) => (
              <div key={index} className={`testimonial ${index === currentTestimonial ? 'active' : ''}`}>
                <p className="testimonial-text">{testimonial.text}</p>
                <div className="testimonial-author">{testimonial.author}</div>
                <div className="testimonial-role">{testimonial.role}</div>
              </div>
            ))}
            <div className="testimonial-nav">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`testimonial-btn ${index === currentTestimonial ? 'active' : ''}`}
                  onClick={() => setTestimonial(index)}
                ></button>
              ))}
            </div>
          </div>
        </div>
        <div className="cta-section">
          <h2 className="cta-title">Ready to Transform Your Space?</h2>
          <p className="cta-text">
            Let us bring our expertise and creativity to your next interior design project. Schedule a consultation with our team to discuss your vision and how we can help bring it to life.
          </p>
          <Link to="/book-consultation" className="btn">Schedule a Consultation</Link>
        </div>
      </div>

      {/* <Footer /> */}
    </div>
  );
};

export default ClientShowcase;

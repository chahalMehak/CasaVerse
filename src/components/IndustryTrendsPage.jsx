import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';

const IndustryTrendsPage = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [modalText, setModalText] = useState('');
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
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
      setShowBackToTop(window.scrollY > 300);
      revealOnScroll();
    };
    window.addEventListener('scroll', handleScroll);

    // Enhanced scroll reveal animation for trend cards
    const trendCards = document.querySelectorAll('.trend-card');
    const revealOnScroll = () => {
      const triggerBottom = window.innerHeight * 0.85;
      trendCards.forEach((card, index) => {
        const cardTop = card.getBoundingClientRect().top;
        if (cardTop < triggerBottom) {
          setTimeout(() => {
            card.classList.add('visible');
          }, index * 150); // Staggered animation
        } else {
          card.classList.remove('visible');
        }
      });
    };

    window.addEventListener('load', revealOnScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('load', revealOnScroll);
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

  const openModal = (title, text) => {
    setModalTitle(title);
    setModalText(text);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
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
            background: linear-gradient(135deg, #f9f5f0 0%, #e8e2d8 100%);
            overflow-x: hidden;
        }
        /* Animated Background */
        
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
            0%,
            100% {
                transform: translateY(0) rotate(0deg);
            }
            33% {
                transform: translateY(-20px) rotate(120deg);
            }
            66% {
                transform: translateY(10px) rotate(240deg);
            }
        }
        /* Navbar Styles */
        
        #navbar {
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
        
        #navbar.scrolled {
            padding: 15px 5%;
            background: rgba(249, 245, 240, 0.95);
            box-shadow: 0 4px 20px rgba(122, 75, 43, 0.15);
        }
        
        .logo {
            font-family: 'Playfair Display', serif;
            font-size: 1.8em;
            font-weight: 700;
            letter-spacing: 1px;
            color: var(--primary-color);
            display: flex;
            align-items: center;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
        }
        
        .logo span {
            color: var(--secondary-color);
        }
        
        .logo i {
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
        
        #nav-menu {
            list-style: none;
            display: flex;
            gap: 20px;
            margin: 0;
            padding: 0;
        }
        
        #nav-menu li a {
            text-decoration: none;
            color: var(--text-color);
            font-weight: 500;
            font-size: 1rem;
            padding: 8px 15px;
            border-radius: 6px;
            transition: var(--transition);
            position: relative;
        }
        
        #nav-menu li a::after {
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
        
        #nav-menu li a:hover::after {
            width: 60%;
        }
        
        #nav-menu li a:hover {
            color: var(--primary-color);
        }
        
        @media (max-width: 768px) {
            body {
                padding-top: 70px;
            }
            #navbar {
                padding: 15px 5%;
            }
            .menu-toggle {
                display: flex;
            }
            #nav-menu {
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
            #nav-menu.show {
                display: flex;
                animation: fadeIn 0.4s ease forwards;
            }
            #nav-menu li a {
                color: var(--light-color);
                font-size: 1.5rem;
                padding: 10px 25px;
            }
            #nav-menu li a::after {
                background: var(--secondary-color);
            }
            #nav-menu li a:hover {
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
        /* Main Content */
        
        .main-content {
            padding-top: 100px;
            min-height: 100vh;
        }
        
        .trends-header {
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
        
        .trends-header::before {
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
        
        .trends-header h1 {
            font-family: 'Playfair Display', serif;
            font-size: 3em;
            color: var(--primary-color);
            margin-bottom: 20px;
            animation: fadeInUp 1s ease;
        }
        
        .trends-header p {
            font-size: 1.2em;
            color: var(--text-color);
            max-width: 600px;
            margin: 0 auto;
            animation: fadeInUp 1s ease 0.2s both;
        }
        /* Enhanced Trends Grid with Masonry Layout */
        
        .trends-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
            gap: 30px;
            padding: 40px 5%;
            grid-auto-flow: dense;
        }
        /* Enhanced Trend Card with Modern Animations */
        
        .trend-card {
            background: rgba(255, 255, 255, 0.9);
            backdrop-filter: blur(15px);
            border-radius: 15px;
            overflow: hidden;
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
            transition: var(--transition);
            cursor: pointer;
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease, box-shadow 0.3s ease;
            position: relative;
        }
        
        .trend-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, rgba(122, 75, 43, 0.1) 0%, rgba(212, 175, 55, 0.1) 100%);
            opacity: 0;
            transition: var(--transition);
            z-index: 1;
        }
        
        .trend-card:hover::before {
            opacity: 1;
        }
        
        .trend-card.visible {
            opacity: 1;
            transform: translateY(0);
        }
        
        .trend-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
        }
        
        .trend-card img {
            width: 100%;
            height: 200px;
            object-fit: cover;
            transition: var(--transition);
        }
        
        .trend-card:hover img {
            transform: scale(1.05);
        }
        
        .trend-card-content {
            padding: 20px;
            position: relative;
            z-index: 2;
        }
        
        .trend-card h3 {
            font-family: 'Playfair Display', serif;
            font-size: 1.5em;
            color: var(--primary-color);
            margin-bottom: 10px;
            transition: var(--transition);
        }
        
        .trend-card:hover h3 {
            color: var(--secondary-color);
        }
        
        .trend-card p {
            color: var(--text-color);
            margin-bottom: 15px;
        }
        
        .trend-card .read-more {
            color: var(--secondary-color);
            text-decoration: none;
            font-weight: 600;
            transition: var(--transition);
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 5px;
        }
        
        .trend-card .read-more:hover {
            color: var(--primary-color);
            gap: 10px;
        }
        /* Modal Styles */
        
        .modal {
            display: ${modalOpen ? 'block' : 'none'};
            position: fixed;
            z-index: 2000;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            overflow: auto;
            background-color: rgba(0, 0, 0, 0.6);
            animation: fadeIn 0.3s ease;
        }
        
        .modal-content {
            background: white;
            margin: 10% auto;
            padding: 30px;
            border-radius: 15px;
            max-width: 600px;
            box-shadow: 0 8px 40px rgba(0, 0, 0, 0.3);
            position: relative;
            animation: slideUp 0.4s ease;
        }
        
        @keyframes slideUp {
            from {
                opacity: 0;
                transform: translateY(50px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .close {
            color: #aaa;
            position: absolute;
            top: 15px;
            right: 25px;
            font-size: 28px;
            font-weight: bold;
            cursor: pointer;
            transition: var(--transition);
        }
        
        .close:hover {
            color: var(--primary-color);
            transform: rotate(90deg);
        }
        /* Back to Top Button */
        
        #backToTop {
            display: ${showBackToTop ? 'block' : 'none'};
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: var(--primary-color);
            color: white;
            border: none;
            padding: 12px 18px;
            font-size: 20px;
            cursor: pointer;
            border-radius: 50%;
            box-shadow: 0 4px 12px rgba(122, 75, 43, 0.6);
            z-index: 1200;
            transition: var(--transition);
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
        
        #backToTop:hover {
            background: var(--secondary-color);
            transform: translateY(-5px);
        }
        /* Footer Styles */
        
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
            opacity: .9;
        }
        /* Responsive */
        
        @media (max-width: 768px) {
            .trends-header h1 {
                font-size: 2em;
            }
            .trends-grid {
                grid-template-columns: 1fr;
                padding: 20px 5%;
            }
            .footer-content {
                flex-direction: column;
                gap: 25px;
            }
        }
        /* Animation Keyframes */
        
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
      {/* Main Content */}
      <div className="main-content">
        <div className="trends-header">
          <h1>Latest Industry Trends</h1>
          <p>Stay ahead of the curve with the most innovative and stylish trends shaping the world of interior design. From sustainable materials to smart home integrations, discover what's new and inspiring.</p>
        </div>
        <div className="trends-grid">
          <div className="trend-card" data-modal-title="Sustainable & Eco-Friendly Materials" data-modal-text="Eco-design continues to dominate. Interior designers are opting for bamboo, recycled wood, jute, rattan, and low-VOC paints to combine beauty with sustainability. It's about creating mindful, timeless spaces that respect the environment.">
            <img src="https://i.pinimg.com/736x/29/1c/81/291c814c237f586afa66fb1700800563.jpg" alt="Sustainable Materials" />
            <div className="trend-card-content">
              <h3>Sustainable & Eco-Friendly Materials</h3>
              <p>Embrace the shift towards greener living with bamboo, recycled wood, and low-VOC paints that are both beautiful and environmentally conscious.</p>
              <a href="#" className="read-more" onClick={() => openModal("Sustainable & Eco-Friendly Materials", "Eco-design continues to dominate. Interior designers are opting for bamboo, recycled wood, jute, rattan, and low-VOC paints to combine beauty with sustainability. It's about creating mindful, timeless spaces that respect the environment.")}>Read More <i className="fas fa-arrow-right"></i></a>
            </div>
          </div>
          <div className="trend-card" data-modal-title="Smart Home Integration" data-modal-text="Smart interiors are at the forefront of modern living. Think voice-activated lighting, remote-controlled blinds, touchless switches, integrated sound, and security systems—all seamlessly blending with beautiful decor.">
            <img src="https://i.pinimg.com/736x/e2/57/c3/e257c3a0208ba64028d7f1c5613b7a1f.jpg" alt="Smart Homes" />
            <div className="trend-card-content">
              <h3>Smart Home Integration</h3>
              <p>Seamlessly blend technology with design through voice-activated lighting, automated blinds, and integrated home systems for ultimate convenience.</p>
              <a href="#" className="read-more" onClick={() => openModal("Smart Home Integration", "Smart interiors are at the forefront of modern living. Think voice-activated lighting, remote-controlled blinds, touchless switches, integrated sound, and security systems—all seamlessly blending with beautiful decor.")}>Read More <i className="fas fa-arrow-right"></i></a>
            </div>
          </div>
          <div className="trend-card" data-modal-title="Minimalist Aesthetics" data-modal-text="Minimalist interiors with clean lines, neutral palettes, and clever storage make rooms feel more open, peaceful, and functional—it's serenity and simplicity at their best.">
            <img src="https://i.pinimg.com/1200x/7e/ef/ef/7eefefb5a2ad91513a146a91ef7026bb.jpg" alt="Minimalist Designs" />
            <div className="trend-card-content">
              <h3>Minimalist Aesthetics</h3>
              <p>Less is more with clean lines, neutral palettes, and multifunctional furniture that create serene, clutter-free spaces.</p>
              <a href="#" className="read-more" onClick={() => openModal("Minimalist Aesthetics", "Minimalist interiors with clean lines, neutral palettes, and clever storage make rooms feel more open, peaceful, and functional—it's serenity and simplicity at their best.")}>Read More <i className="fas fa-arrow-right"></i></a>
            </div>
          </div>
          <div className="trend-card" data-modal-title="Biophilic Design" data-modal-text="Biophilic design draws on nature as a core inspiration—lush indoor gardens, plant walls, sunlight optimization, earth tones, and tactile natural materials greatly enhance well-being.">
            <img src="https://i.pinimg.com/1200x/4f/56/33/4f56339f845b256365bf99ddb29e7ab4.jpg" alt="Biophilic Design" />
            <div className="trend-card-content">
              <h3>Biophilic Design</h3>
              <p>Bring nature indoors with indoor gardens, natural textures, and earthy tones to foster a connection with the environment.</p>
              <a href="#" className="read-more" onClick={() => openModal("Biophilic Design", "Biophilic design draws on nature as a core inspiration—lush indoor gardens, plant walls, sunlight optimization, earth tones, and tactile natural materials greatly enhance well-being.")}>Read More <i className="fas fa-arrow-right"></i></a>
            </div>
          </div>
          <div className="trend-card" data-modal-title="Bold Color Accents" data-modal-text="Deep greens, ochre, mustard, teal, or burgundy—paired with neutrals—appear in 2025's trendiest rooms, adding depth, contrast, and personality to spaces.">
            <img src="https://i.pinimg.com/1200x/3e/d4/39/3ed43992fba69cc64e48058ee7692b42.jpg" alt="Bold Colors" />
            <div className="trend-card-content">
              <h3>Bold Color Accents</h3>
              <p>Make a statement with vibrant hues like emerald green or mustard yellow used strategically to add personality and energy.</p>
              <a href="#" className="read-more" onClick={() => openModal("Bold Color Accents", "Deep greens, ochre, mustard, teal, or burgundy—paired with neutrals—appear in 2025's trendiest rooms, adding depth, contrast, and personality to spaces.")}>Read More <i className="fas fa-arrow-right"></i></a>
            </div>
          </div>
          <div className="trend-card" data-modal-title="Flexible & Multifunctional Spaces" data-modal-text="Adaptive spaces are the future. Look for Murphy beds, modular sofas, mobile partitions—these allow rooms to quickly change function for work, play, or sleep.">
            <img src="https://i.pinimg.com/736x/90/75/99/907599ff242b85880d0f31309ddd15d0.jpg" alt="Flexible Spaces" />
            <div className="trend-card-content">
              <h3>Flexible & Multifunctional Spaces</h3>
              <p>Adapt to modern lifestyles with convertible furniture and open layouts that can transform from work to leisure seamlessly.</p>
              <a href="#" className="read-more" onClick={() => openModal("Flexible & Multifunctional Spaces", "Adaptive spaces are the future. Look for Murphy beds, modular sofas, mobile partitions—these allow rooms to quickly change function for work, play, or sleep.")}>Read More <i className="fas fa-arrow-right"></i></a>
            </div>
          </div>
          {/* New Cards Added */}
          <div className="trend-card" data-modal-title="Artisanal & Handcrafted Elements" data-modal-text="There's a growing appreciation for unique, handcrafted pieces that tell a story. Artisanal ceramics, handwoven textiles, and custom-made furniture add character and authenticity to interiors, creating spaces that feel personal and curated.">
            <img src="https://i.pinimg.com/736x/8b/40/c6/8b40c6dfcb7c5af2e12563aece035146.jpg" alt="Artisanal Elements" />
            <div className="trend-card-content">
              <h3>Artisanal & Handcrafted Elements</h3>
              <p>Add character and authenticity with unique, handcrafted pieces that tell a story and create personalized spaces.</p>
              <a href="#" className="read-more" onClick={() => openModal("Artisanal & Handcrafted Elements", "There's a growing appreciation for unique, handcrafted pieces that tell a story. Artisanal ceramics, handwoven textiles, and custom-made furniture add character and authenticity to interiors, creating spaces that feel personal and curated.")}>Read More <i className="fas fa-arrow-right"></i></a>
            </div>
          </div>
          <div className="trend-card" data-modal-title="Wellness-Centric Design" data-modal-text="Wellness is becoming central to interior design. Spaces are being created with mental and physical health in mind—incorporating elements like circadian lighting, air purification systems, meditation corners, and ergonomic furniture to promote overall well-being.">
            <img src="https://i.pinimg.com/1200x/30/37/9d/30379d36a97c316723dd1505a4e45786.jpg" alt="Wellness Design" />
            <div className="trend-card-content">
              <h3>Wellness-Centric Design</h3>
              <p>Create spaces that promote mental and physical well-being with circadian lighting, air purification, and ergonomic furniture.</p>
              <a href="#" className="read-more" onClick={() => openModal("Wellness-Centric Design", "Wellness is becoming central to interior design. Spaces are being created with mental and physical health in mind—incorporating elements like circadian lighting, air purification systems, meditation corners, and ergonomic furniture to promote overall well-being.")}>Read More <i className="fas fa-arrow-right"></i></a>
            </div>
          </div>
        </div>
      </div>

      {/* Read More Modal */}
      <div className="modal" style={{ display: modalOpen ? 'block' : 'none' }}>
        <div className="modal-content">
          <span className="close" onClick={closeModal}>&times;</span>
          <h2>{modalTitle}</h2>
          <p>{modalText}</p>
        </div>
      </div>

      {/* Back to top */}
      <button id="backToTop" style={{ display: showBackToTop ? 'block' : 'none' }} onClick={scrollToTop} title="Back to top">↑</button>

      {/* Single Footer */}
      {/* <footer>
        <div className="container">
          <div className="footer-content">
            <div className="footer-column">
              <h3>CasaVerse</h3>
              <p>Your dream home starts here. We specialize in creating elegant, personalized interior designs.</p>
            </div>
            <div className="footer-column">
              <h3>Quick Links</h3>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>
            <div className="footer-column">
              <h3>Follow Us</h3>
              <div className="social-links">
                <a href="#"><i className="fab fa-facebook-f"></i></a>
                <a href="#"><i className="fab fa-instagram"></i></a>
                <a href="#"><i className="fab fa-twitter"></i></a>
                <a href="#"><i className="fab fa-pinterest"></i></a>
              </div>
            </div>
          </div>
          <div className="copyright">
            <p>&copy; 2025 CasaVerse. All rights reserved.</p>
          </div>
        </div>
      </footer> */}
    </div>
  );
};

export default IndustryTrendsPage;

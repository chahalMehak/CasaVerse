import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = ({ setCurrentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ✅ Use functional update so we always get the latest state
  const toggleMenu = () => {
    setIsMenuOpen(prev => {
      const next = !prev;
      document.body.style.overflow = next ? 'hidden' : 'auto';
      return next;
    });
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.style.overflow = 'auto';
  };

  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (page) => {
    console.log('Navbar: Navigating to page:', page);
    setCurrentPage(page);
    navigate(`/${page}`);
    closeMenu();
  };

  const toggleDropdown = (e) => {
    e.stopPropagation();
    setIsDropdownOpen(prev => !prev);
  };

  const handleDropdownClick = (page) => {
    setCurrentPage(page);
    navigate(`/${page}`);
    setIsDropdownOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest('.user-menu')) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <>
      <style>{`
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
          cursor: pointer;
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

        nav ul li button:hover::after {
          width: 60%;
        }

        nav ul li button:hover {
          color: var(--primary-color);
        }

        .user-menu {
          position: relative;
          margin-left: 20px;
        }

        .user-icon {
          background: none;
          border: none;
          color: var(--primary-color);
          font-size: 1.5rem;
          cursor: pointer;
          padding: 10px;
          border-radius: 50%;
          transition: var(--transition);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .user-icon:hover {
          background: rgba(122, 75, 43, 0.1);
          color: var(--secondary-color);
        }

        .dropdown-menu {
          position: absolute;
          top: 100%;
          right: 0;
          background: linear-gradient(135deg, #9b8b77 0%, #8b7b67 100%);
          border-radius: 12px;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
          min-width: 220px;
          opacity: 0;
          visibility: hidden;
          transform: translateY(-10px);
          transition: var(--transition);
          z-index: 1000;
          border: 1px solid rgba(199, 146, 43, 0.2);
        }

        .dropdown-menu.show {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .dropdown-menu button {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 16px;
          color: var(--text-color);
          background: none;
          border: none;
          text-decoration: none;
          transition: var(--transition);
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
          width: 100%;
          text-align: left;
          cursor: pointer;
        }

        .dropdown-menu button:last-child {
          border-bottom: none;
        }

        .dropdown-menu button:hover {
          background: rgba(199, 146, 43, 0.1);
          color: var(--primary-color);
        }

        .dropdown-menu button i {
          width: 16px;
          color: var(--secondary-color);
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
          nav ul li button {
            color: var(--light-color);
            font-size: 1.5rem;
            padding: 10px 25px;
          }
          nav ul li button::after {
            background: var(--secondary-color);
          }
          nav ul li button:hover {
            color: var(--secondary-color);
          }
          .user-menu {
            margin-left: 15px;
          }
          .dropdown-menu {
            right: -10px;
            min-width: 180px;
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
      `}</style>
      <nav id="navbar" className={isScrolled ? 'scrolled' : ''}>
        <div className="logo" onClick={() => handleNavClick('home')}>
          <i className="fas fa-home"></i>Casa <span>Verse</span>
        </div>

        <div
          className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
          id="mobile-menu"
          onClick={toggleMenu}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>

        <ul id="nav-menu" className={isMenuOpen ? 'show' : ''}>
          <li><button type="button" onClick={() => handleNavClick('home')}>HOME</button></li>
          <li><button type="button" onClick={() => handleNavClick('about')}>ABOUT</button></li>
          <li><button type="button" onClick={() => handleNavClick('services')}>SERVICES</button></li>
          <li><button type="button" onClick={() => handleNavClick('offers')}>OFFERS</button></li>
          <li><button type="button" onClick={() => handleNavClick('contact')}>CONTACT</button></li>
          <li><button type="button" onClick={() => handleNavClick('design-gallery')}>DESIGN</button></li>
          <li><button type="button" onClick={() => handleNavClick('client-showcase')}>CLIENT SHOW CASE</button></li>
          <li><button type="button" onClick={() => handleNavClick('reviews')}>REVIEWS</button></li>
        </ul>

        <div className="user-menu">
          <button
            type="button"
            className="user-icon"
            id="user-icon"
            onClick={toggleDropdown}
          >
            <i className="fas fa-user"></i>
          </button>
          <div
            className={`dropdown-menu ${isDropdownOpen ? 'show' : ''}`}
            id="dropdown-menu"
          >
            <button type="button" onClick={() => handleDropdownClick('dashboard')}>
              <i className="fas fa-tachometer-alt"></i> User Dashboard
            </button>
            <button type="button" onClick={() => handleDropdownClick('designer-login')}>
              <i className="fas fa-palette"></i> Designer Dashboard
            </button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;

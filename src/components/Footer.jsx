import React from 'react';

const Footer = ({ setCurrentPage }) => {
  return (
    <>
      <style>{`
        footer {
          background: linear-gradient(135deg, #5b3a23, var(--primary-color, #7a4b2b));
          color: #fff;
          padding: 60px 0 30px;
          position: relative;
          overflow: hidden;
        }

        footer::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background: linear-gradient(90deg, var(--secondary-color, #c7922b), #f4deb3, var(--secondary-color, #c7922b));
          opacity: 0.8;
        }

        .footer-content {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 30px;
          max-width: 1400px;
          margin: 0 auto 40px auto;
          padding: 0 20px;
          box-sizing: border-box;
        }

        .footer-column {
          flex: 1;
          min-width: 220px;
        }

        .footer-column h3 {
          color: #fff;
          margin-bottom: 18px;
          font-size: 1.1rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          position: relative;
        }

        .footer-column h3::after {
          content: '';
          display: block;
          width: 45px;
          height: 3px;
          border-radius: 999px;
          margin-top: 8px;
          background: var(--secondary-color, #c7922b);
        }

        .footer-column p {
          margin: 0;
          font-size: 0.95rem;
          line-height: 1.7;
          color: rgba(255, 255, 255, 0.85);
        }

        .footer-column ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-column ul li {
          margin-bottom: 10px;
        }

        /* Make quick-link buttons look like clean text links */
        .footer-link-btn {
          background: none;
          border: none;
          padding: 0;
          margin: 0;
          font: inherit;
          color: #ddd;
          cursor: pointer;
          text-align: left;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          position: relative;
          transition: color 0.25s ease, transform 0.25s ease;
        }

        .footer-link-btn::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -3px;
          width: 0;
          height: 2px;
          border-radius: 999px;
          background: var(--secondary-color, #c7922b);
          transition: width 0.25s ease;
        }

        .footer-link-btn:hover {
          color: var(--secondary-color, #c7922b);
          transform: translateX(2px);
        }

        .footer-link-btn:hover::after {
          width: 100%;
        }

        .footer-contact-list li {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 0.95rem;
          color: rgba(255, 255, 255, 0.9);
        }

        .footer-contact-list i {
          margin-top: 3px;
          color: var(--secondary-color, #c7922b);
          min-width: 16px;
        }

        .social-links {
          display: flex;
          gap: 12px;
        }

        .social-links a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          background: rgba(255, 255, 255, 0.08);
          border-radius: 50%;
          text-align: center;
          line-height: 1;
          transition: transform 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;
        }

        .social-links a i {
          color: #fff;
          font-size: 0.9rem;
        }

        .social-links a:hover {
          background: var(--secondary-color, #c7922b);
          transform: translateY(-3px);
          box-shadow: 0 6px 14px rgba(0, 0, 0, 0.35);
        }

        .copyright {
          text-align: center;
          padding-top: 20px;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
          font-size: 0.85rem;
          color: rgba(255, 255, 255, 0.75);
          max-width: 1400px;
          margin: 0 auto;
          padding-inline: 20px;
        }

        @media (max-width: 768px) {
          footer {
            padding: 40px 0 25px;
          }

          .footer-content {
            flex-direction: column;
            gap: 25px;
          }

          .footer-column h3 {
            font-size: 1rem;
          }
        }
      `}</style>

      <footer>
        <div className="footer-content">
          <div className="footer-column">
            <h3>CasaVerse</h3>
            <p>
              Transforming spaces into personalized sanctuaries
              that reflect your unique style and comfort.
            </p>
          </div>

          <div className="footer-column">
            <h3>Quick Links</h3>
            <ul>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => setCurrentPage('home')}
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => setCurrentPage('about')}
                >
                  About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => setCurrentPage('services')}
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => setCurrentPage('offers')}
                >
                  Offers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => setCurrentPage('contact')}
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => setCurrentPage('design-gallery')}
                >
                  Design Gallery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => setCurrentPage('client-showcase')}
                >
                  Client Showcase
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => setCurrentPage('reviews')}
                >
                  Reviews
                </button>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Contact Us</h3>
            <ul className="footer-contact-list">
              <li>
                <i className="fas fa-map-marker-alt" />
                <span>CasaVerse, Sec-82, SAS Nagar, Punjab</span>
              </li>
              <li>
                <i className="fas fa-phone" />
                <span>(+91) 98765*</span>
              </li>
              <li>
                <i className="fas fa-envelope" />
                <span>contact@casaverse.com</span>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Follow Us</h3>
            <div className="social-links">
              <a href="#" aria-label="Facebook">
                <i className="fab fa-facebook-f" />
              </a>
              <a href="#" aria-label="Instagram">
                <i className="fab fa-instagram" />
              </a>
              <a href="#" aria-label="Pinterest">
                <i className="fab fa-pinterest-p" />
              </a>
              <a href="#" aria-label="Houzz">
                <i className="fab fa-houzz" />
              </a>
            </div>
          </div>
        </div>

        <div className="copyright">
          <p>&copy; 2025 CasaVerse Interior Design. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
};

export default Footer;

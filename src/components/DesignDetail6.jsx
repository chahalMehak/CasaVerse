import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './DesignDetail.css';

const DesignDetail6 = ({ setCurrentPage }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="design-detail page-enter">
      <div className="container">
        <header className="detail-header">
          <h1>Elegant Dining</h1>
          <p>A sophisticated setting for memorable meals</p>
        </header>

        <div className="hero">
          <img
            src="https://i.pinimg.com/736x/21/5c/0f/215c0ff43a49987cbc16b21f5bbcb5a1.jpg"
            alt="Elegant dining room with chandelier"
          />
        </div>

        <div className="section">
          <div className="image">
            <img
              src="https://i.pinimg.com/1200x/d1/c3/61/d1c36127ee8179c02fe9722ad6c893cb.jpg"
              alt="Dining table with decor"
            />
          </div>
          <div className="text">
            <h2>Refined Tablescape</h2>
            <p>
              Layered tableware, linen napkins, and a simple centerpiece create a
              restaurant-worthy dining experience at home.
            </p>
          </div>
        </div>

        <div className="section reverse">
          <div className="image">
            <img
              src="https://i.pinimg.com/736x/e1/60/d1/e160d180a81203ab1143387d4f7daea1.jpg"
              alt="Chandelier above dining table"
            />
          </div>
          <div className="text">
            <h2>Statement Lighting</h2>
            <p>
              A bold chandelier or pendant becomes the focal point, casting a warm glow
              and setting the mood for gatherings.
            </p>
          </div>
        </div>

        <div className="section">
          <div className="image">
            <img
              src="https://i.pinimg.com/1200x/f5/1b/09/f51b092ad40d0dec2a1299c826fc1042.jpg"
              alt="Dining room with rich wood finishes"
            />
          </div>
          <div className="text">
            <h2>Rich Finishes</h2>
            <p>
              Deep wood tones and upholstered seating add a luxurious feel while keeping
              the dining area comfortable for long conversations.
            </p>
          </div>
        </div>

        <button onClick={() => setCurrentPage('design-gallery')} className="back-btn">
          <i className="fas fa-arrow-left"></i> Back to Gallery
        </button>
      </div>
    </div>
  );
};

export default DesignDetail6;

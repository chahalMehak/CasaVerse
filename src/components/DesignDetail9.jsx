import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './DesignDetail.css';

const DesignDetail9 = ({ setCurrentPage }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="design-detail page-enter">
      <div className="container">
        <header className="detail-header">
          <h1>Home Temple</h1>
          <p>A serene corner for prayer and peace</p>
        </header>

        <div className="hero">
          <img
            src="https://i.pinimg.com/1200x/52/8c/70/528c70da40588ad4f4156b7ff6dfa392.jpg"
            alt="Beautifully designed home temple"
          />
        </div>

        <div className="section">
          <div className="image">
            <img
              src="https://i.pinimg.com/1200x/39/da/49/39da498f4fb65a626cdc5750aba3a7c9.jpg"
              alt="Wooden mandir design"
            />
          </div>
          <div className="text">
            <h2>Graceful Wooden Design</h2>
            <p>
              Rich wood carvings and traditional craftsmanship bring warmth and a sacred
              feel to your home temple space.
            </p>
          </div>
        </div>

        <div className="section reverse">
          <div className="image">
            <img
              src="https://i.pinimg.com/736x/b9/b2/d7/b9b2d78aaeeacd3b41bc78c914d7f875.jpg"
              alt="Soft lighting in home temple"
            />
          </div>
          <div className="text">
            <h2>Divine Lighting</h2>
            <p>
              Soft golden illumination sets a tranquil mood, ideal for meditation,
              chanting, and daily rituals.
            </p>
          </div>
        </div>

        <div className="section">
          <div className="image">
            <img
              src="https://i.pinimg.com/1200x/f6/fb/b7/f6fbb7c75a37a1660bedc74bce236b53.jpg"
              alt="Temple decor and bells"
            />
          </div>
          <div className="text">
            <h2>Sacred Ambience</h2>
            <p>
              Minimal yet soulful décor, from diyas to bells, turns your pooja corner
              into a spiritual retreat inside your home.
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

export default DesignDetail9;

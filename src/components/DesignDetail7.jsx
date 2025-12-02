import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './DesignDetail.css';

const DesignDetail7 = ({ setCurrentPage }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="design-detail page-enter">
      <div className="container">
        <header className="detail-header">
          <h1>Walk-in Closet</h1>
          <p>A luxurious wardrobe space tailored to your lifestyle</p>
        </header>

        <div className="hero">
          <img
            src="https://i.pinimg.com/736x/04/fc/ef/04fcefeff745e3df092dc840bdb49783.jpg"
            
            
            alt="Elegant walk-in closet with organized shelves"
          />
        </div>

        <div className="section">
          <div className="image">
            <img
              src="https://i.pinimg.com/1200x/66/68/c5/6668c58b4ff0042ab44ce844a695b7e1.jpg"
              alt="Shelving and hanging space in closet"
            />
          </div>
          <div className="text">
            <h2>Smart Storage</h2>
            <p>
              Custom shelves, hanging rails, and drawers make room for clothing,
              shoes, and accessories in a neat, visible way.
            </p>
          </div>
        </div>

        <div className="section reverse">
          <div className="image">
            <img
              src="https://i.pinimg.com/1200x/c6/c2/4f/c6c24fba5dcdd31a856abafa4a26a7b9.jpg"
              alt="Island and seating in walk-in closet"
            />
          </div>
          <div className="text">
            <h2>Closet Island</h2>
            <p>
              A central island adds extra storage and a convenient surface for styling
              outfits or organizing accessories.
            </p>
          </div>
        </div>

        <div className="section">
          <div className="image">
            <img
              src="https://i.pinimg.com/736x/00/d4/f0/00d4f0c14c2dfab75f0cf9e08b7f9236.jpg"
              alt="Lighting in walk-in closet"
            />
          </div>
          <div className="text">
            <h2>Luxurious Lighting</h2>
            <p>
              Spotlights and LED strips inside shelves highlight your wardrobe and add a
              boutique-like feel to the space.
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

export default DesignDetail7;

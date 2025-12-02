import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './DesignDetail.css';

const DesignDetail3 = ({ setCurrentPage }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="design-detail page-enter">
      <div className="container">
        <header className="detail-header">
          <h1>Boho Bedroom</h1>
          <p>A dreamy retreat layered with texture and personality</p>
        </header>

        <div className="hero">
          <img
            src="https://i.pinimg.com/736x/d6/d5/a0/d6d5a0a0e8c82bfe1fea9de1f05823a9.jpg"
            alt="Boho style bedroom with plants and textiles"
          />
        </div>

        <div className="section">
          <div className="image">
            <img
              src="https://i.pinimg.com/736x/84/dd/39/84dd398bce1d0b855e1a8cde9ca68852.jpg"
              alt="Layered bedding in a boho bedroom"
            />
          </div>
          <div className="text">
            <h2>Layered Textiles</h2>
            <p>
              Cozy throws, patterned cushions, and soft bedding create a layered look
              that feels both relaxed and inviting.
            </p>
          </div>
        </div>

        <div className="section reverse">
          <div className="image">
            <img
              src="https://i.pinimg.com/1200x/d7/fa/c0/d7fac08816704ddb6228afe378f7fcf1.jpg"
              alt="Plants and natural materials in bedroom"
            />
          </div>
          <div className="text">
            <h2>Nature-Inspired Details</h2>
            <p>
              Greenery, rattan, and wood accents bring an organic feel, connecting the
              bedroom to nature and enhancing calm vibes.
            </p>
          </div>
        </div>

        <div className="section">
          <div className="image">
            <img
              src="https://i.pinimg.com/736x/27/8c/66/278c66eb94f0e990d0909a4a611a2684.jpg"
              alt="Boho wall decor and lighting"
            />
          </div>
          <div className="text">
            <h2>Art & Atmosphere</h2>
            <p>
              Macramé, wall art, and soft string lights complete the boho look with a
              touch of whimsy and romance.
            </p>
          </div>
        </div>

        <button
          onClick={() => setCurrentPage('design-gallery')}
          className="back-btn"
        >
          <i className="fas fa-arrow-left"></i> Back to Gallery
        </button>
      </div>
    </div>
  );
};

export default DesignDetail3;

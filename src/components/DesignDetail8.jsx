import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './DesignDetail.css';

const DesignDetail8 = ({ setCurrentPage }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="design-detail page-enter">
      <div className="container">
        <header className="detail-header">
          <h1>Industrial Loft</h1>
          <p>Where raw textures meet modern sophistication</p>
        </header>

        <div className="hero">
          <img
            src="https://i.pinimg.com/736x/23/d5/9a/23d59a621fb31e7673274c377132d78c.jpg"
            alt="Industrial loft living space"
          />
        </div>

        <div className="section">
          <div className="image">
            <img
              src="https://i.pinimg.com/1200x/ef/9a/3d/ef9a3dd8558c9890bc033a325e9df360.jpg"
              alt="Exposed brick walls in a loft"
            />
          </div>
          <div className="text">
            <h2>Exposed Brick Charm</h2>
            <p>
              Classic red brick walls highlight the loft&apos;s industrial roots while
              adding warmth, texture, and character to the open space.
            </p>
          </div>
        </div>

        <div className="section reverse">
          <div className="image">
            <img
              src="https://i.pinimg.com/736x/78/ad/b8/78adb833ff499fbb554c7d0fbe06c7c6.jpg"
              alt="Industrial pendant lighting"
            />
          </div>
          <div className="text">
            <h2>Bold Lighting</h2>
            <p>
              Oversized pendant lights and metallic fixtures make a strong design
              statement, reinforcing the industrial aesthetic.
            </p>
          </div>
        </div>

        <div className="section">
          <div className="image">
            <img
              src="https://i.pinimg.com/736x/3a/82/8a/3a828a1415039f412b6b29f189c5d39c.jpg"
              alt="Open concept loft layout"
            />
          </div>
          <div className="text">
            <h2>Open Concept Living</h2>
            <p>
              High ceilings, steel accents, and open layouts bring together form and
              function, creating a flexible space for living and entertaining.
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

export default DesignDetail8;

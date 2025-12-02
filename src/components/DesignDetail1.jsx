import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './DesignDetail.css';

const DesignDetail1 = ({ setCurrentPage }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="design-detail page-enter">
      <div className="container">
        <header className="detail-header">
          <h1>Cozy Living Room</h1>
          <p>A warm and welcoming heart of the home</p>
        </header>

        <div className="hero">
          <img
            src="https://i.pinimg.com/1200x/63/bd/ba/63bdbaed17fbbc102c11ee93a90b7722.jpg"
            alt="Cozy living room with warm lighting and comfortable seating"
          />
        </div>

        <div className="section">
          <div className="image">
            <img
              src="https://i.pinimg.com/736x/b1/69/96/b169967e5e35fd75d276cd67a2182b43.jpg"
              alt="Neutral-toned sofa with textured cushions"
            />
          </div>
          <div className="text">
            <h2>Warm Tones</h2>
            <p>
              Soft earthy colors and textured fabrics make this living room an inviting
              place to gather with family and friends. The palette balances comfort
              and sophistication.
            </p>
          </div>
        </div>

        <div className="section reverse">
          <div className="image">
            <img
              src="https://i.pinimg.com/1200x/da/de/96/dade9673217ab4c6d9b4e09525684f68.jpg"
              alt="Ambient lighting in a cozy living space"
            />
          </div>
          <div className="text">
            <h2>Ambient Lighting</h2>
            <p>
              Layered lamps and soft overhead lighting set a cozy mood, while natural
              light keeps the room bright and uplifting during the day.
            </p>
          </div>
        </div>

        <div className="section">
          <div className="image">
            <img
              src="https://i.pinimg.com/1200x/3a/e1/49/3ae14938e5def9727242a48cb40f835f.jpg"
              alt="Curated decor pieces in a living room"
            />
          </div>
          <div className="text">
            <h2>Thoughtful Decor</h2>
            <p>
              From cushions to wall art, every detail is carefully selected to create a
              cohesive story. The decor adds personality without overwhelming the space.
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

export default DesignDetail1;

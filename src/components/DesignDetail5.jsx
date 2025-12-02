import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './DesignDetail.css';

const DesignDetail5 = ({ setCurrentPage }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="design-detail page-enter">
      <div className="container">
        <header className="detail-header">
          <h1>Artistic Bathroom</h1>
          <p>A functional space turned into a bold statement</p>
        </header>

        <div className="hero">
          <img
            src="https://i.pinimg.com/736x/91/79/58/917958fc3ef49b3182201058bafea502.jpg"
            alt="Artistic bathroom with patterned tiles"
          />
        </div>

        <div className="section">
          <div className="image">
            <img
              src="https://i.pinimg.com/736x/86/83/16/868316124b59c68666f6624359840c6f.jpg"
              alt="Bold tiles in bathroom"
            />
          </div>
          <div className="text">
            <h2>Statement Tiles</h2>
            <p>
              Graphic tiles on the floor or walls instantly turn the bathroom into a
              memorable, art-inspired space.
            </p>
          </div>
        </div>

        <div className="section reverse">
          <div className="image">
            <img
              src="https://i.pinimg.com/1200x/5c/fb/67/5cfb67df160f2059f0a4516f443d4fa0.jpg"
              alt="Bathroom vanity with mirror"
            />
          </div>
          <div className="text">
            <h2>Curated Vanity</h2>
            <p>
              A sleek vanity with an elegant mirror and chic fixtures acts like a
              centerpiece, blending utility with style.
            </p>
          </div>
        </div>

        <div className="section">
          <div className="image">
            <img
              src="https://i.pinimg.com/736x/0d/b5/e5/0db5e5ea6d66e6b6aebf2bb9170231be.jpg"
              alt="Decor elements in a bathroom"
            />
          </div>
          <div className="text">
            <h2>Art & Accents</h2>
            <p>
              Small framed art, plants, and scented candles elevate the bathroom into a
              calm yet expressive wellness corner.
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

export default DesignDetail5;

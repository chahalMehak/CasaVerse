import React, { useEffect } from 'react';
import './DesignDetail.css';

const DesignDetail = ({ designData, setCurrentPage }) => {
  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // If no data is passed
  if (!designData) {
    return (
      <div className="design-detail">
        <div className="container">
          <h2>Design Loading...</h2>
          <p>Please try again.</p>

          <button
            className="back-btn"
            onClick={() => setCurrentPage("design-gallery")}
          >
            <i className="fas fa-arrow-left"></i> Back to Gallery
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="design-detail">
      <div className="container">

        {/* Header */}
        <header className="detail-header">
          <div className="detail-header-top">
            {/* empty div to push wishlist to the right – matches reference */}
            <div></div>

            <button className="wishlist-pill">
              <i className="fas fa-heart"></i>
              <span className="wishlist-text">Wishlist</span>
              <span className="wishlist-count">0</span>
            </button>
          </div>

          <h1>{designData.title}</h1>
          <div className="headline-underline"></div>
          <p>{designData.subtitle}</p>
        </header>

        {/* Hero Image */}
        <div className="hero fade-in">
          <img src={designData.heroImage} alt={designData.title} />
        </div>

        {/* Sections */}
        {designData.sections.map((section, index) => (
          <div
            key={index}
            className={`section fade-in-up ${index % 2 === 1 ? "reverse" : ""}`}
          >
            <div className="image">
              <img src={section.image} alt={section.title} />
            </div>

            <div className="text">
              <h2>{section.title}</h2>
              <p>{section.description}</p>
            </div>
          </div>
        ))}

        {/* Back Button */}
        <div className="back-container">
          <button
            className="back-btn"
            onClick={() => setCurrentPage("design-gallery")}
          >
            <i className="fas fa-arrow-left"></i> Back to Gallery
          </button>
        </div>

      </div>
    </div>
  );
};

export default DesignDetail;

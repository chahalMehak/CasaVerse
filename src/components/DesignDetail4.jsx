import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './DesignDetail.css';

const DesignDetail4 = ({ setCurrentPage }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="design-detail page-enter">
      <div className="container">
        <header className="detail-header">
          <h1>Modern Workspace</h1>
          <p>A clean, focused environment for productive days</p>
        </header>

        <div className="hero">
          <img
            src="https://i.pinimg.com/1200x/f9/4d/62/f94d623fbf218669d7d9dce422f2088d.jpg"
            alt="Modern workspace with desk and natural light"
          />
        </div>

        <div className="section">
          <div className="image">
            <img
              src="https://i.pinimg.com/1200x/40/2a/b6/402ab660bba64a8880c64d5cc8d17821.jpg"
              alt="Ergonomic office chair and desk"
            />
          </div>
          <div className="text">
            <h2>Ergonomic Setup</h2>
            <p>
              A supportive chair and well-sized desk keep posture healthy, helping you
              stay comfortable through long work sessions.
            </p>
          </div>
        </div>

        <div className="section reverse">
          <div className="image">
            <img
              src="https://i.pinimg.com/736x/98/1a/9f/981a9fea2efb95cb5d7ad3509b7307ea.jpg"
              alt="Workspace with large window and natural light"
            />
          </div>
          <div className="text">
            <h2>Natural Light</h2>
            <p>
              Positioning the desk near a window reduces eye strain and keeps the space
              energized and uplifting.
            </p>
          </div>
        </div>

        <div className="section">
          <div className="image">
            <img
              src="https://i.pinimg.com/1200x/dc/7b/9e/dc7b9edfa7857b5919baf2d932a5223b.jpg"
              alt="Minimal accessories on workspace"
            />
          </div>
          <div className="text">
            <h2>Minimal Distractions</h2>
            <p>
              A clutter-free desk with only essentials keeps the mind focused, while a
              few decor pieces add personality without chaos.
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

export default DesignDetail4;

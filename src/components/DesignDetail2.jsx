import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './DesignDetail.css';

const DesignDetail2 = ({ setCurrentPage }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="design-detail page-enter">
      <div className="container">
        <header className="detail-header">
          <h1>Minimalist Kitchen</h1>
          <p>Clean lines, calm colors, and clutter-free cooking</p>
        </header>

        <div className="hero">
          <img
            src="https://i.pinimg.com/736x/e4/cf/28/e4cf28d18835442a6f0f6341e385ca06.jpg"
            alt="Minimalist white kitchen with clean lines"
          />
        </div>

        <div className="section">
          <div className="image">
            <img
              src="https://i.pinimg.com/736x/b8/b2/87/b8b287a2636608540155fab62e567e9d.jpg"
              alt="Streamlined kitchen cabinets"
            />
          </div>
          <div className="text">
            <h2>Streamlined Cabinetry</h2>
            <p>
              Handleless cabinets and flat-front surfaces keep visual noise to a minimum,
              letting the layout feel airy and uninterrupted.
            </p>
          </div>
        </div>

        <div className="section reverse">
          <div className="image">
            <img
              src="https://i.pinimg.com/1200x/c4/21/55/c4215582c3645de338ed0966a6d062f4.jpg"
              alt="Minimalist kitchen island with bar stools"
            />
          </div>
          <div className="text">
            <h2>Functional Island</h2>
            <p>
              A simple island doubles as prep space and a casual dining spot, keeping the
              kitchen highly functional without overcomplicating the design.
            </p>
          </div>
        </div>

        <div className="section">
          <div className="image">
            <img
              src="https://i.pinimg.com/736x/58/59/02/5859025ad2b5cddb209bf587a4588552.jpg"
              alt="Subtle lighting in a minimalist kitchen"
            />
          </div>
          <div className="text">
            <h2>Subtle Lighting</h2>
            <p>
              Discreet under-cabinet lighting and simple pendants add warmth and depth
              while maintaining the kitchen’s clean aesthetic.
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

export default DesignDetail2;

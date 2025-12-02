import React, { useEffect, useState } from 'react';
import './DesignGallery.css';

const DesignGallery = ({ setCurrentPage }) => {
  const [favorites, setFavorites] = useState([]);
  const [wishlistVisible, setWishlistVisible] = useState(false);

  const designs = [
    {
      id: 1,
      title: 'Cozy Living Room',
      description: 'Warm colors and modern textures create an inviting atmosphere.',
      image: 'https://i.pinimg.com/736x/0c/8d/0b/0c8d0b033f65203060ded0825c64b5f1.jpg',
      page: 'design1'
    },
    {
      id: 2,
      title: 'Minimalist Kitchen',
      description: 'Clean lines and neutral palette create a serene cooking environment.',
      image: 'https://i.pinimg.com/1200x/74/07/2f/74072f14571da6ce248414d19a50d2b8.jpg',
      page: 'design2'
    },
    {
      id: 3,
      title: 'Boho Bedroom',
      description: 'Layered textiles and plants create a free-spirited retreat.',
      image: 'https://i.pinimg.com/736x/d6/d5/a0/d6d5a0a0e8c82bfe1fea9de1f05823a9.jpg',
      page: 'design3'
    },
    {
      id: 4,
      title: 'Modern Workspace',
      description: 'Sleek desk design with natural light optimization.',
      image: 'https://i.pinimg.com/1200x/f9/4d/62/f94d623fbf218669d7d9dce422f2088d.jpg',
      page: 'design4'
    },
    {
      id: 5,
      title: 'Artistic Bathroom',
      description: 'Bold tile patterns and pops of color turn it into art.',
      image: 'https://i.pinimg.com/736x/91/79/58/917958fc3ef49b3182201058bafea502.jpg',
      page: 'design5'
    },
    {
      id: 6,
      title: 'Elegant Dining',
      description: 'Statement lighting and rich wood finishes add sophistication.',
      image: 'https://i.pinimg.com/736x/21/5c/0f/215c0ff43a49987cbc16b21f5bbcb5a1.jpg',
      page: 'design6'
    },
    {
      id: 7,
      title: 'Walk-in Closet',
      description: 'Ample storage for clothes and accessories.',
      image: 'https://i.pinimg.com/736x/1b/0d/fc/1b0dfc92d387815b67f120f353400e32.jpg',
      page: 'design7'
    },
    {
      id: 8,
      title: 'Industrial Loft',
      description: 'Exposed elements create an urban contemporary feel.',
      image: 'https://i.pinimg.com/1200x/e0/f1/b8/e0f1b835e5634d38017725b3ab6f0ce0.jpg',
      page: 'design8'
    },
    {
      id: 9,
      title: 'Home Temple',
      description: 'Sacred peaceful sanctuary inside the home.',
      image: 'https://i.pinimg.com/736x/b9/c1/52/b9c1528d5fe691dcf3f08105d1c94c44.jpg',
      page: 'design9'
    }
  ];

  useEffect(() => {
    const savedFavorites = JSON.parse(localStorage.getItem('casaverseFavorites')) || [];
    setFavorites(savedFavorites);
  }, []);

  const addToFavorites = (id, title, image) => {
    if (!favorites.some(item => item.id === id)) {
      const newFavorites = [...favorites, { id, title, image }];
      setFavorites(newFavorites);
      localStorage.setItem('casaverseFavorites', JSON.stringify(newFavorites));
      showNotification(`${title} added to wishlist!`);
    }
  };

  const removeFromFavorites = id => {
    const newFavorites = favorites.filter(item => item.id !== id);
    setFavorites(newFavorites);
    localStorage.setItem('casaverseFavorites', JSON.stringify(newFavorites));
  };

  const toggleFavorite = (id, title, image) => {
    if (favorites.some(item => item.id === id)) {
      removeFromFavorites(id);
    } else {
      addToFavorites(id, title, image);
    }
  };

  const clearWishlist = () => {
    if (favorites.length > 0 && window.confirm('Clear your wishlist?')) {
      setFavorites([]);
      localStorage.setItem('casaverseFavorites', JSON.stringify([]));
    }
  };

  const showNotification = message => {
    const notification = document.createElement('div');
    notification.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: #2e82ff;
      color: white;
      padding: 12px 20px;
      border-radius: 8px;
      z-index: 1000;
      animation: fadeIn 0.3s ease-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    setTimeout(() => {
      notification.style.animation = 'fadeOut 0.3s ease-out';
      setTimeout(() => notification.remove(), 300);
    }, 2500);
  };

  return (
    <div>
      <div className="container">
        <header>
          <h1>Casaverse: Design Gallery</h1>
          <br />
          <p className="subtitle">
            Explore our curated collection of interior design inspirations.
          </p>

          <button
            className="wishlist-toggle"
            onClick={() => setWishlistVisible(!wishlistVisible)}
          >
            <i className="fas fa-heart"></i>
            Wishlist <span className="wishlist-count">{favorites.length}</span>
          </button>
        </header>

        <div className="designs-grid">
          {designs.map(design => (
            <div key={design.id} className="design-card" data-id={design.id}>
              <button
                className={`favorite-btn ${
                  favorites.some(item => item.id === design.id) ? 'active' : ''
                }`}
                onClick={() =>
                  toggleFavorite(design.id, design.title, design.image)
                }
              >
                <i className="fas fa-heart"></i>
              </button>

              <div className="image-container">
                <img src={design.image} alt={design.title} className="design-image" />
                <div className="image-overlay">
                  <div className="view-text">View Project</div>
                </div>
              </div>

              <div className="card-content">
                <div className="design-title">{design.title}</div>
                <p className="design-desc">{design.description}</p>

                {/* Navigate using setCurrentPage */}
                <button
  className="card-btn"
  onClick={() => setCurrentPage(`design-detail-${design.id}`)}
>
  Explore
</button>

              </div>
            </div>
          ))}
        </div>

        {/* Wishlist Panel */}
        <div className={`wishlist-section ${wishlistVisible ? 'visible' : ''}`}>
          <div className="wishlist-header">
            <h2 className="wishlist-title">Your Wishlist</h2>
            <button className="clear-wishlist" onClick={clearWishlist}>
              Clear All
            </button>
          </div>

          <div className="wishlist-grid">
            {favorites.length === 0 ? (
              <div className="empty-wishlist">
                <i className="fas fa-heart"></i>
                <p>Your wishlist is empty</p>
              </div>
            ) : (
              favorites.map(item => (
                <div key={item.id} className="wishlist-item">
                  <img src={item.image} alt={item.title} className="wishlist-image" />
                  <div className="wishlist-content">
                    <div className="wishlist-item-title">{item.title}</div>
                    <button
                      className="remove-wishlist"
                      onClick={() => removeFromFavorites(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesignGallery;

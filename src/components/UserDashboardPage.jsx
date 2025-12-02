import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './UserDashboardPage.css';

const UserDashboardPage = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedStyle, setSelectedStyle] = useState(null);
  const [stats, setStats] = useState({
    budgetSaved: 12450,
    ideasCollected: 47,
    projectsCompleted: 5,
    designStyles: 3
  });

  useEffect(() => {
    // Real-time stats update simulation
    const interval = setInterval(() => {
      setStats(prevStats => ({
        budgetSaved: prevStats.budgetSaved + Math.floor(Math.random() * 5),
        ideasCollected: prevStats.ideasCollected + Math.floor(Math.random() * 2),
        projectsCompleted: prevStats.projectsCompleted,
        designStyles: prevStats.designStyles
      }));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
  };

  const handleStyleSelect = (style) => {
    setSelectedStyle(style);
  };

  const handleActionClick = (action) => {
    alert(`You selected: ${action}`);
  };

  const projects = [
    {
      id: 1,
      category: 'living',
      image: 'https://i.pinimg.com/736x/4e/6d/4e/4e6d4eb03c6518de8b527b4bd30eab55.jpg',
      title: 'Modern Living Room',
      description: 'Minimalist design with neutral colors and natural materials',
      saved: '2 days ago',
      likes: 24
    },
    {
      id: 2,
      category: 'bedroom',
      image: 'https://i.pinimg.com/736x/fb/f0/8e/fbf08e7d5516ed4dca35cc4c0c4ac5bc.jpg',
      title: 'Cozy Bedroom Retreat',
      description: 'Warm tones and soft textures for ultimate comfort',
      saved: '1 week ago',
      likes: 18
    },
    {
      id: 3,
      category: 'kitchen',
      image: 'https://i.pinimg.com/1200x/b8/a0/04/b8a004b463448df3a3024399aad7fa5e.jpg',
      title: 'Kitchen Renovation',
      description: 'Open concept with custom cabinetry and marble countertops',
      saved: '3 weeks ago',
      likes: 32
    }
  ];

  const likedDesigns = [
    {
      id: 1,
      image: 'https://i.pinimg.com/736x/a2/3f/50/a23f50212bb00403b8d2feb68dfe99a3.jpg',
      title: 'Scandinavian Bathroom',
      description: 'Clean lines, natural wood, and minimalist fixtures',
      liked: '1 day ago',
      by: 'DesignStudio Pro'
    },
    {
      id: 2,
      image: 'https://i.pinimg.com/1200x/c9/5e/88/c95e88868652b22537f74146689bc311.jpg',
      title: 'Industrial Loft',
      description: 'Exposed brick, metal accents, and open space',
      liked: '3 days ago',
      by: 'Urban Design Co.'
    },
    {
      id: 3,
      image: 'https://i.pinimg.com/736x/e0/a5/9b/e0a59b7a311f44b7c68f4c035d02fc1f.jpg',
      title: 'Home Office Setup',
      description: 'Ergonomic and stylish workspace design',
      liked: '1 week ago',
      by: 'WorkSpace Design'
    }
  ];

  const activities = [
    {
      icon: 'fas fa-heart',
      title: 'Liked a design',
      description: 'You liked "Modern Living Room" by DesignStudio Pro',
      time: '2 hours ago'
    },
    {
      icon: 'fas fa-save',
      title: 'Saved a project',
      description: 'You saved "Kitchen Renovation" to your collection',
      time: '1 day ago'
    },
    {
      icon: 'fas fa-comment',
      title: 'Added a comment',
      description: 'You commented on "Scandinavian Bathroom" design',
      time: '2 days ago'
    },
    {
      icon: 'fas fa-user-plus',
      title: 'Connected with a designer',
      description: 'You started following Interior Design Expert',
      time: '3 days ago'
    }
  ];

  const filteredProjects = activeFilter === 'all' ? projects : projects.filter(project => project.category === activeFilter);

  return (
    <div className="user-dashboard">
      <div className="background-container">
        <div className="bg-image bg-1"></div>
        <div className="overlay"></div>
      </div>

      <div className="container">
        <header>
          <div className="logo">
            <i className="fas fa-home"></i>Casa<span>Verse</span>
          </div>
          <div className="nav-buttons">
            <Link to="/home" className="btn btn-outline">
              <i className="fas fa-home"></i> Home
            </Link>
            <Link to="/user-dashboard" className="btn">
              <i className="fas fa-user"></i> My Profile
            </Link>
          </div>
        </header>

        <section className="user-info">
          <div className="user-avatar">
            <i className="fas fa-user"></i>
          </div>
          <div className="user-details">
            <h2>Alex Johnson</h2>
            <p>Homeowner & Design Enthusiast</p>
            <p>Member since January 2023</p>
            <div className="user-stats">
              <div className="stat">
                <div className="stat-value">12</div>
                <div className="stat-label">Saved Projects</div>
              </div>
              <div className="stat">
                <div className="stat-value">24</div>
                <div className="stat-label">Liked Designs</div>
              </div>
              <div className="stat">
                <div className="stat-value">3</div>
                <div className="stat-label">Active Projects</div>
              </div>
            </div>
          </div>
        </section>

        <section className="dashboard-section">
          <div className="section-header">
            <h3 className="section-title">My Design Journey</h3>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-piggy-bank"></i>
              </div>
              <div className="stat-card-value">${stats.budgetSaved.toLocaleString()}</div>
              <div className="stat-card-label">Budget Saved</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-lightbulb"></i>
              </div>
              <div className="stat-card-value">{stats.ideasCollected}</div>
              <div className="stat-card-label">Ideas Collected</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-calendar-check"></i>
              </div>
              <div className="stat-card-value">{stats.projectsCompleted}</div>
              <div className="stat-card-label">Projects Completed</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-palette"></i>
              </div>
              <div className="stat-card-value">{stats.designStyles}</div>
              <div className="stat-card-label">Design Styles</div>
            </div>
          </div>

          <div className="budget-tracker">
            <div className="budget-header">
              <h4>Project Budget Tracker</h4>
              <span>$8,250 / $15,000</span>
            </div>
            <div className="budget-progress">
              <div className="budget-progress-bar" style={{ width: '55%' }}></div>
            </div>
            <div className="budget-details">
              <span>Spent: $8,250</span>
              <span>Remaining: $6,750</span>
            </div>
          </div>

          <div className="style-quiz-container">
            <div className="style-quiz">
              <div className="quiz-header">
                <h4>Discover Your Design Style</h4>
                <p>Answer a few questions to find your perfect design aesthetic</p>
              </div>

              <div className="quiz-content">
                <div className="quiz-question">
                  <p>Which color palette appeals to you most?</p>
                  <div className="quiz-options">
                    <div
                      className={`quiz-option ${selectedStyle === 'modern' ? 'selected' : ''}`}
                      onClick={() => handleStyleSelect('modern')}
                    >
                      <div className="option-icon">
                        <i className="fas fa-square-full"></i>
                      </div>
                      <div>Neutral & Monochrome</div>
                    </div>
                    <div
                      className={`quiz-option ${selectedStyle === 'scandinavian' ? 'selected' : ''}`}
                      onClick={() => handleStyleSelect('scandinavian')}
                    >
                      <div className="option-icon">
                        <i className="fas fa-sun"></i>
                      </div>
                      <div>Light & Airy</div>
                    </div>
                    <div
                      className={`quiz-option ${selectedStyle === 'bohemian' ? 'selected' : ''}`}
                      onClick={() => handleStyleSelect('bohemian')}
                    >
                      <div className="option-icon">
                        <i className="fas fa-feather-alt"></i>
                      </div>
                      <div>Warm & Earthy</div>
                    </div>
                    <div
                      className={`quiz-option ${selectedStyle === 'industrial' ? 'selected' : ''}`}
                      onClick={() => handleStyleSelect('industrial')}
                    >
                      <div className="option-icon">
                        <i className="fas fa-industry"></i>
                      </div>
                      <div>Cool & Moody</div>
                    </div>
                  </div>
                </div>

                <div className="quiz-progress">
                  <div className="progress-bar">
                    <div className="progress-fill"></div>
                  </div>
                  <div className="progress-text">Question 1 of 5</div>
                </div>

                <button className="btn" style={{ width: '100%', marginTop: '1rem' }}>Next Question</button>
              </div>
            </div>

            <div className="style-visualization">
              <div className="visualization-header">
                <h4>Your Style Matches</h4>
                <p>Based on your preferences</p>
              </div>

              <div className="style-grid">
                <div className={`style-item modern ${selectedStyle === 'modern' ? 'highlighted' : ''}`}>
                  <div className="style-icon">
                    <i className="fas fa-cube"></i>
                  </div>
                  <div className="style-title">Modern</div>
                  <div className="style-match">85% Match</div>
                </div>
                <div className={`style-item scandinavian ${selectedStyle === 'scandinavian' ? 'highlighted' : ''}`}>
                  <div className="style-icon">
                    <i className="fas fa-leaf"></i>
                  </div>
                  <div className="style-title">Scandinavian</div>
                  <div className="style-match">72% Match</div>
                </div>
                <div className={`style-item industrial ${selectedStyle === 'industrial' ? 'highlighted' : ''}`}>
                  <div className="style-icon">
                    <i className="fas fa-cogs"></i>
                  </div>
                  <div className="style-title">Industrial</div>
                  <div className="style-match">65% Match</div>
                </div>
                <div className={`style-item bohemian ${selectedStyle === 'bohemian' ? 'highlighted' : ''}`}>
                  <div className="style-icon">
                    <i className="fas fa-palette"></i>
                  </div>
                  <div className="style-title">Bohemian</div>
                  <div className="style-match">58% Match</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mood-board">
            <div className="section-header">
              <h4 className="section-title">My Mood Board</h4>
              <a href="#" className="view-all">Add Inspiration <i className="fas fa-plus"></i></a>
            </div>

            <div className="mood-grid">
              <div className="mood-item" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80')" }}>
                <div className="mood-overlay">Cozy Bedroom</div>
              </div>
              <div className="mood-item" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1615529182904-14819c35db37?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80')" }}>
                <div className="mood-overlay">Modern Living Room</div>
              </div>
              <div className="mood-item" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80')" }}>
                <div className="mood-overlay">Kitchen Ideas</div>
              </div>
              <div className="mood-item" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80')" }}>
                <div className="mood-overlay">Bathroom Design</div>
              </div>
            </div>
          </div>
        </section>

        <section className="dashboard-section">
          <div className="section-header">
            <h3 className="section-title">Saved Projects</h3>
            <a href="#" className="view-all">View All <i className="fas fa-arrow-right"></i></a>
          </div>

          <div className="filter-section">
            <button
              className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => handleFilterChange('all')}
            >
              All
            </button>
            <button
              className={`filter-btn ${activeFilter === 'living' ? 'active' : ''}`}
              onClick={() => handleFilterChange('living')}
            >
              Living Rooms
            </button>
            <button
              className={`filter-btn ${activeFilter === 'bedroom' ? 'active' : ''}`}
              onClick={() => handleFilterChange('bedroom')}
            >
              Bedrooms
            </button>
            <button
              className={`filter-btn ${activeFilter === 'kitchen' ? 'active' : ''}`}
              onClick={() => handleFilterChange('kitchen')}
            >
              Kitchens
            </button>
            <button
              className={`filter-btn ${activeFilter === 'bathroom' ? 'active' : ''}`}
              onClick={() => handleFilterChange('bathroom')}
            >
              Bathrooms
            </button>
          </div>

          <div className="projects-grid">
            {filteredProjects.map(project => (
              <div key={project.id} className="project-card" data-category={project.category}>
                <div className="project-image" style={{ backgroundImage: `url('${project.image}')` }}>
                  <div className="project-overlay">
                    <div className="project-actions">
                      <a href="#" className="action-btn"><i className="fas fa-eye"></i></a>
                      <a href="#" className="action-btn"><i className="fas fa-edit"></i></a>
                      <a href="#" className="action-btn"><i className="fas fa-trash"></i></a>
                    </div>
                  </div>
                </div>
                <div className="project-info">
                  <h4 className="project-title">{project.title}</h4>
                  <p className="project-description">{project.description}</p>
                  <div className="project-meta">
                    <span><i className="far fa-calendar"></i> Saved: {project.saved}</span>
                    <span><i className="far fa-heart"></i> {project.likes} likes</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="dashboard-section">
          <div className="section-header">
            <h3 className="section-title">Liked Designs</h3>
            <a href="#" className="view-all">View All <i className="fas fa-arrow-right"></i></a>
          </div>
          <div className="projects-grid">
            {likedDesigns.map(design => (
              <div key={design.id} className="project-card">
                <div className="project-image" style={{ backgroundImage: `url('${design.image}')` }}>
                  <div className="project-overlay">
                    <div className="project-actions">
                      <a href="#" className="action-btn"><i className="fas fa-eye"></i></a>
                      <a href="#" className="action-btn"><i className="fas fa-heart"></i></a>
                      <a href="#" className="action-btn"><i className="fas fa-save"></i></a>
                    </div>
                  </div>
                </div>
                <div className="project-info">
                  <h4 className="project-title">{design.title}</h4>
                  <p className="project-description">{design.description}</p>
                  <div className="project-meta">
                    <span><i className="far fa-calendar"></i> Liked: {design.liked}</span>
                    <span>By: {design.by}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="dashboard-section">
          <div className="section-header">
            <h3 className="section-title">Recent Activity</h3>
          </div>
          <div className="activity-list">
            {activities.map((activity, index) => (
              <div key={index} className="activity-item">
                <div className="activity-icon">
                  <i className={activity.icon}></i>
                </div>
                <div className="activity-content">
                  <div className="activity-title">{activity.title}</div>
                  <div className="activity-description">{activity.description}</div>
                </div>
                <div className="activity-time">{activity.time}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="dashboard-section">
          <div className="section-header">
            <h3 className="section-title">Quick Actions</h3>
          </div>
          <div className="quick-actions">
            <div className="action-card" onClick={() => handleActionClick('Start New Project')}>
              <div className="action-icon">
                <i className="fas fa-plus"></i>
              </div>
              <div className="action-title">Start New Project</div>
            </div>
            <div className="action-card" onClick={() => handleActionClick('Browse Designs')}>
              <div className="action-icon">
                <i className="fas fa-search"></i>
              </div>
              <div className="action-title">Browse Designs</div>
            </div>
            <div className="action-card" onClick={() => handleActionClick('Budget Calculator')}>
              <div className="action-icon">
                <i className="fas fa-calculator"></i>
              </div>
              <div className="action-title">Budget Calculator</div>
            </div>
            <div className="action-card" onClick={() => handleActionClick('Find Designers')}>
              <div className="action-icon">
                <i className="fas fa-users"></i>
              </div>
              <div className="action-title">Find Designers</div>
            </div>
          </div>
        </section>

        <footer>
          <p>&copy; 2025 DesignHub. All rights reserved. | Transforming spaces, inspiring lives.</p>
        </footer>
      </div>
    </div>
  );
};

export default UserDashboardPage;

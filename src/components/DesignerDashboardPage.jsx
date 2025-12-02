 import React, { useEffect } from 'react';
import Chart from 'chart.js/auto';

const DesignerDashboardPage = ({ setCurrentPage }) => {
  useEffect(() => {
    // Initialize Charts
    const projectTypesCtx = document.getElementById('projectTypesChart').getContext('2d');
    const projectTypesChart = new Chart(projectTypesCtx, {
      type: 'pie',
      data: {
        labels: ['Living Rooms', 'Bedrooms', 'Kitchens', 'Bathrooms', 'Home Offices', 'Others'],
        datasets: [{
          data: [25, 20, 18, 15, 12, 10],
          backgroundColor: [
            '#7a4b2b',
            '#c7922b',
            '#8a6d3b',
            '#b8a27a',
            '#d4c19c',
            '#f0e6d6'
          ],
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom'
          }
        }
      }
    });

    const performanceCtx = document.getElementById('performanceChart').getContext('2d');
    const performanceChart = new Chart(performanceCtx, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [{
          label: 'Portfolio Views',
          data: [850, 920, 780, 1100, 1250, 980, 1150, 1300, 1050, 1400, 1600, 1800],
          borderColor: '#7a4b2b',
          backgroundColor: 'rgba(122, 75, 43, 0.1)',
          tension: 0.3,
          fill: true
        }, {
          label: 'Client Inquiries',
          data: [12, 15, 10, 18, 22, 16, 20, 25, 18, 28, 30, 35],
          borderColor: '#c7922b',
          backgroundColor: 'rgba(199, 146, 43, 0.1)',
          tension: 0.3,
          fill: true
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });

    const satisfactionCtx = document.getElementById('satisfactionChart').getContext('2d');
    const satisfactionChart = new Chart(satisfactionCtx, {
      type: 'doughnut',
      data: {
        labels: ['5 Stars', '4 Stars', '3 Stars', '2 Stars', '1 Star'],
        datasets: [{
          data: [65, 20, 10, 3, 2],
          backgroundColor: [
            '#7a4b2b',
            '#c7922b',
            '#8a6d3b',
            '#b8a27a',
            '#d4c19c'
          ],
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom'
          }
        }
      }
    });

    const revenueCtx = document.getElementById('revenueChart').getContext('2d');
    const revenueChart = new Chart(revenueCtx, {
      type: 'bar',
      data: {
        labels: ['Residential', 'Commercial', 'Hospitality', 'Retail', 'Office'],
        datasets: [{
          label: 'Revenue ($)',
          data: [45000, 32000, 28000, 19000, 15000],
          backgroundColor: [
            'rgba(122, 75, 43, 0.7)',
            'rgba(199, 146, 43, 0.7)',
            'rgba(138, 109, 59, 0.7)',
            'rgba(184, 162, 122, 0.7)',
            'rgba(212, 193, 156, 0.7)'
          ],
          borderColor: [
            '#7a4b2b',
            '#c7922b',
            '#8a6d3b',
            '#b8a27a',
            '#d4c19c'
          ],
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });

    // Add interactivity to action cards
    document.querySelectorAll('.action-card').forEach(card => {
      card.addEventListener('click', function () {
        const action = this.querySelector('.action-title').textContent;
        alert(`You selected: ${action}`);
      });
    });

    // Add hover effects to project cards
    document.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-5px)';
      });

      card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0)';
      });
    });

    return () => {
      // Cleanup charts on unmount
      projectTypesChart.destroy();
      performanceChart.destroy();
      satisfactionChart.destroy();
      revenueChart.destroy();
    };
  }, []);

  return (
    <div>
      <style>
        {`
          :root {
            --primary-color: #7a4b2b;
            --secondary-color: #c7922b;
            --accent-color: #8a6d3b;
            --dark-color: #3a2c1a;
            --light-color: #f9f5f0;
            --text-color: #333;
            --white: #ffffff;
            --transition: all 0.3s ease;
        }
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        body {
  /* background image + soft gradient overlay */
  background:
    linear-gradient(
      135deg,
      rgba(249, 245, 240, 0.9),
      rgba(240, 230, 214, 0.9)
    ),
    url('https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;

  color: var(--text-color);
  min-height: 100vh;
  overflow-x: hidden;
}

        
        .background-container {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: -2;
            overflow: hidden;
        }
        
        .bg-image {
            position: absolute;
            width: 100%;
            height: 100%;
            background-size: cover;
            background-position: center;
            opacity: 0.25;
        }
        
        .bg-1 {
            background-image: url('https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80');
        }
        
        .overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, rgba(249, 245, 240, 0.9) 0%, rgba(240, 230, 214, 0.85) 100%);
            z-index: -1;
        }
        
        .container {
            max-width: 900px;
            margin: 0 auto;
            padding: 0.8rem;
        }
        /* Header Styles */
        
        header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1.5rem 0;
            margin-bottom: 2rem;
            border-bottom: 1px solid rgba(122, 75, 43, 0.1);
        }
        
        .logo {
            display: flex;
            align-items: center;
            font-size: 1.8rem;
            font-weight: 700;
            color: var(--dark-color);
        }
        
        .logo i {
            margin-right: 10px;
            color: var(--secondary-color);
        }
        
        .nav-buttons {
            display: flex;
            gap: 1rem;
        }
        
        .btn {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.8rem 1.5rem;
            background: linear-gradient(45deg, var(--secondary-color), var(--primary-color));
            color: white;
            border: none;
            border-radius: 50px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: var(--transition);
            text-decoration: none;
            box-shadow: 0 5px 15px rgba(199, 146, 43, 0.4);
        }
        
        .btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 20px rgba(199, 146, 43, 0.6);
        }
        
        .btn-outline {
            background: transparent;
            border: 2px solid var(--primary-color);
            color: var(--primary-color);
            box-shadow: none;
        }
        
        .btn-outline:hover {
            background: var(--primary-color);
            color: white;
        }
        /* User Info Section */
        
        .user-info {
            display: flex;
            align-items: center;
            gap: 1.5rem;
            margin-bottom: 2rem;
            padding: 1.5rem;
            background: rgba(255, 255, 255, 0.7);
            border-radius: 15px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
        }
        
        .user-avatar {
            width: 80px;
            height: 80px;
            border-radius: 50%;
            background: linear-gradient(45deg, var(--accent-color), var(--secondary-color));
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 2rem;
        }
        
        .user-details h2 {
            font-size: 1.8rem;
            margin-bottom: 0.5rem;
            color: var(--dark-color);
        }
        
        .user-details p {
            color: var(--primary-color);
            margin-bottom: 0.5rem;
        }
        
        .user-stats {
            display: flex;
            gap: 1.5rem;
            margin-top: 1rem;
        }
        
        .stat {
            text-align: center;
        }
        
        .stat-value {
            font-size: 1.5rem;
            font-weight: 700;
            color: var(--primary-color);
        }
        
        .stat-label {
            font-size: 0.9rem;
            color: var(--accent-color);
        }
        /* Dashboard Sections */
        
        .dashboard-section {
            margin-bottom: 3rem;
        }
        
        .section-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.5rem;
        }
        
        .section-title {
            font-size: 1.5rem;
            color: var(--dark-color);
            position: relative;
            padding-left: 1rem;
        }
        
        .section-title::before {
            content: '';
            position: absolute;
            left: 0;
            top: 0;
            height: 100%;
            width: 4px;
            background: linear-gradient(to bottom, var(--secondary-color), var(--primary-color));
            border-radius: 2px;
        }
        
        .view-all {
            color: var(--primary-color);
            text-decoration: none;
            font-weight: 600;
            transition: var(--transition);
        }
        
        .view-all:hover {
            color: var(--secondary-color);
        }
        /* Analytics Dashboard */
        
        .analytics-dashboard {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 1.5rem;
            margin-bottom: 3rem;
        }
        
        .analytics-card {
            background: white;
            border-radius: 15px;
            padding: 1.2rem;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
            transition: var(--transition);
        }
        
        .analytics-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }
        
        .analytics-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1rem;
        }
        
        .analytics-title {
            font-size: 1.2rem;
            color: var(--dark-color);
        }
        
        .chart-container {
            position: relative;
            height: 230px;
            width: 100%;
        }
        /* Stats Grid */
        
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1.5rem;
            margin-bottom: 3rem;
        }
        
        .stat-card {
            background: white;
            border-radius: 15px;
            padding: 1.5rem;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
            text-align: center;
            transition: var(--transition);
        }
        
        .stat-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }
        
        .stat-icon {
            font-size: 2.5rem;
            margin-bottom: 1rem;
            color: var(--secondary-color);
        }
        
        .stat-card-value {
            font-size: 2rem;
            font-weight: 700;
            color: var(--primary-color);
            margin-bottom: 0.5rem;
        }
        
        .stat-card-label {
            color: var(--accent-color);
            font-size: 0.9rem;
        }
        /* Project Grid */
        
        .projects-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
            gap: 1.5rem;
        }
        
        .project-card {
            background: white;
            border-radius: 15px;
            overflow: hidden;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
            transition: var(--transition);
        }
        
        .project-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }
        
        .project-image {
            height: 200px;
            background-size: cover;
            background-position: center;
            position: relative;
        }
        
        .project-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.3);
            display: flex;
            justify-content: center;
            align-items: center;
            opacity: 0;
            transition: var(--transition);
        }
        
        .project-card:hover .project-overlay {
            opacity: 1;
        }
        
        .project-actions {
            display: flex;
            gap: 1rem;
        }
        
        .action-btn {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: white;
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--primary-color);
            transition: var(--transition);
        }
        
        .action-btn:hover {
            background: var(--primary-color);
            color: white;
        }
        
        .project-info {
            padding: 1.5rem;
        }
        
        .project-title {
            font-size: 1.2rem;
            margin-bottom: 0.5rem;
            color: var(--dark-color);
        }
        
        .project-description {
            color: var(--primary-color);
            font-size: 0.9rem;
            margin-bottom: 1rem;
        }
        
        .project-meta {
            display: flex;
            justify-content: space-between;
            font-size: 0.8rem;
            color: var(--accent-color);
        }
        /* Recent Activity */
        
        .activity-list {
            background: white;
            border-radius: 15px;
            overflow: hidden;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
        }
        
        .activity-item {
            display: flex;
            align-items: center;
            padding: 1.5rem;
            border-bottom: 1px solid rgba(0, 0, 0, 0.05);
            transition: var(--transition);
        }
        
        .activity-item:hover {
            background: rgba(249, 245, 240, 0.5);
        }
        
        .activity-item:last-child {
            border-bottom: none;
        }
        
        .activity-icon {
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: rgba(199, 146, 43, 0.1);
            display: flex;
            align-items: center;
            justify-content: center;
            margin-right: 1rem;
            color: var(--secondary-color);
            font-size: 1.2rem;
        }
        
        .activity-content {
            flex: 1;
        }
        
        .activity-title {
            font-weight: 600;
            margin-bottom: 0.3rem;
            color: var(--dark-color);
        }
        
        .activity-description {
            color: var(--primary-color);
            font-size: 0.9rem;
        }
        
        .activity-time {
            color: var(--accent-color);
            font-size: 0.8rem;
        }
        /* Quick Actions */
        
        .quick-actions {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
            gap: 1rem;
            margin-top: 1.5rem;
        }
        
        .action-card {
            background: white;
            border-radius: 15px;
            padding: 1.5rem;
            text-align: center;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
            transition: var(--transition);
            cursor: pointer;
        }
        
        .action-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
            background: linear-gradient(45deg, var(--secondary-color), var(--primary-color));
            color: white;
        }
        
        .action-card:hover .action-icon,
        .action-card:hover .action-title {
            color: white;
        }
        
        .action-icon {
            font-size: 2rem;
            margin-bottom: 1rem;
            color: var(--secondary-color);
        }
        
        .action-title {
            font-weight: 600;
            color: var(--dark-color);
        }
        /* Footer */
        
        footer {
            text-align: center;
            padding: 2rem 0;
            margin-top: 3rem;
            color: var(--primary-color);
            border-top: 1px solid rgba(122, 75, 43, 0.1);
        }
        /* Responsive Design */
        
        @media (max-width: 768px) {
            header {
                flex-direction: column;
                gap: 1rem;
            }
            .user-info {
                flex-direction: column;
                text-align: center;
            }
            .user-stats {
                justify-content: center;
            }
            .projects-grid {
                grid-template-columns: 1fr;
            }
            .quick-actions {
                grid-template-columns: repeat(2, 1fr);
            }
            .analytics-dashboard {
                grid-template-columns: 1fr;
            }
            .stats-grid {
                grid-template-columns: repeat(2, 1fr);
            }
        }
        
        @media (max-width: 480px) {
            .stats-grid {
                grid-template-columns: 1fr;
            }
            .quick-actions {
                grid-template-columns: 1fr;
            }
        }
        /* --- FIX: show background image on this page --- */
.background-container,
.bg-image,
.overlay {
  display: block !important;
}

/* make sure it actually looks like a soft background */
.bg-image {
  opacity: 0.28 !important;
}

.overlay {
  background: linear-gradient(
    135deg,
    rgba(249, 245, 240, 0.9) 0%,
    rgba(240, 230, 214, 0.85) 100%
  ) !important;
}

/* --- FIX: footer text visible and clean --- */
footer {
  background: #f9f5f0 !important;     /* light strip behind footer */
  color: #3a2c1a !important;          /* dark brown text */
  font-weight: 600;
}

        `}
      </style>

      <div className="background-container">
        <div className="bg-image bg-1"></div>
        <div className="overlay"></div>
      </div>

      <div className="container">
        <header>
          <div className="logo">
            <i className="fas fa-home"></i>Casa <span>Verse</span>
          </div>
          <div className="nav-buttons">
            <button className="btn btn-outline" onClick={() => setCurrentPage('home')}>
              <i className="fas fa-home"></i> Home
            </button>
            <button className="btn" onClick={() => setCurrentPage('designer-dashboard')}>
              <i className="fas fa-palette"></i> My Profile
            </button>
          </div>
        </header>

        <section className="user-info">
          <div className="user-avatar">
            <img src="ceo.jpg" alt="Elena Rossi" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
          </div>
          <div className="user-details">
            <h2>Elena Rossi</h2>
            <p>Interior Designer & Creative Director</p>
            <p>Member since March 2022</p>
            <div className="user-stats">
              <div className="stat">
                <div className="stat-value">45</div>
                <div className="stat-label">Portfolio Projects</div>
              </div>
              <div className="stat">
                <div className="stat-value">28</div>
                <div className="stat-label">Client Projects</div>
              </div>
              <div className="stat">
                <div className="stat-value">8</div>
                <div className="stat-label">Years Experience</div>
              </div>
            </div>
          </div>
        </section>

        {/* New Analytics Dashboard Section */}
        <section className="dashboard-section">
          <div className="section-header">
            <h3 className="section-title">Analytics Dashboard</h3>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-eye"></i>
              </div>
              <div className="stat-card-value">1,248</div>
              <div className="stat-card-label">Portfolio Views</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-heart"></i>
              </div>
              <div className="stat-card-value">342</div>
              <div className="stat-card-label">Likes Received</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-comments"></i>
              </div>
              <div className="stat-card-value">89</div>
              <div className="stat-card-label">Client Reviews</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-share-alt"></i>
              </div>
              <div className="stat-card-value">156</div>
              <div className="stat-card-label">Social Shares</div>
            </div>
          </div>

          <div className="analytics-dashboard">
            <div className="analytics-card">
              <div className="analytics-header">
                <h4 className="analytics-title">Project Types Distribution</h4>
              </div>
              <div className="chart-container">
                <canvas id="projectTypesChart"></canvas>
              </div>
            </div>

            <div className="analytics-card">
              <div className="analytics-header">
                <h4 className="analytics-title">Monthly Performance</h4>
              </div>
              <div className="chart-container">
                <canvas id="performanceChart"></canvas>
              </div>
            </div>

            <div className="analytics-card">
              <div className="analytics-header">
                <h4 className="analytics-title">Client Satisfaction</h4>
              </div>
              <div className="chart-container">
                <canvas id="satisfactionChart"></canvas>
              </div>
            </div>

            <div className="analytics-card">
              <div className="analytics-header">
                <h4 className="analytics-title">Revenue by Project Type</h4>
              </div>
              <div className="chart-container">
                <canvas id="revenueChart"></canvas>
              </div>
            </div>
          </div>
        </section>

        <section className="dashboard-section">
          <div className="section-header">
            <h3 className="section-title">Portfolio</h3>
            <a href="#" className="view-all">View All <i className="fas fa-arrow-right"></i></a>
          </div>
          <div className="projects-grid">
            <div className="project-card">
              <div className="project-image" style={{ backgroundImage: "url('https://i.pinimg.com/736x/47/79/d3/4779d3a2e3ca4b992ab58ffe7e1ebacb.jpg')" }}>
                <div className="project-overlay">
                  <div className="project-actions">
                    <button className="action-btn"><i className="fas fa-eye"></i></button>
                    <button className="action-btn"><i className="fas fa-edit"></i></button>
                    <button className="action-btn"><i className="fas fa-trash"></i></button>
                  </div>
                </div>
              </div>
              <div className="project-info">
                <h4 className="project-title">Modern Living Room</h4>
                <p className="project-description">Minimalist design with neutral colors and natural materials</p>
                <div className="project-meta">
                  <span><i className="far fa-calendar"></i> Completed: 2 months ago</span>
                  <span><i className="far fa-star"></i> 4.8 rating</span>
                </div>
              </div>
            </div>
            <div className="project-card">
              <div className="project-image" style={{ backgroundImage: "url('https://i.pinimg.com/736x/5e/2e/16/5e2e169ea276788f25f19242eb40ef8f.jpg')" }}>
                <div className="project-overlay">
                  <div className="project-actions">
                    <button className="action-btn"><i className="fas fa-eye"></i></button>
                    <button className="action-btn"><i className="fas fa-edit"></i></button>
                    <button className="action-btn"><i className="fas fa-trash"></i></button>
                  </div>
                </div>
              </div>
              <div className="project-info">
                <h4 className="project-title">Cozy Bedroom Retreat</h4>
                <p className="project-description">Warm tones and soft textures for ultimate comfort</p>
                <div className="project-meta">
                  <span><i className="far fa-calendar"></i> Completed: 4 months ago</span>
                  <span><i className="far fa-star"></i> 4.9 rating</span>
                </div>
              </div>
            </div>
            <div className="project-card">
              <div className="project-image" style={{ backgroundImage: "url('https://i.pinimg.com/1200x/e6/6e/78/e66e78086b77ad918568e2a8fe9bc4cb.jpg')" }}>
                <div className="project-overlay">
                  <div className="project-actions">
                    <button className="action-btn"><i className="fas fa-eye"></i></button>
                    <button className="action-btn"><i className="fas fa-edit"></i></button>
                    <button className="action-btn"><i className="fas fa-trash"></i></button>
                  </div>
                </div>
              </div>
              <div className="project-info">
                <h4 className="project-title">Kitchen Renovation</h4>
                <p className="project-description">Open concept with custom cabinetry and marble countertops</p>
                <div className="project-meta">
                  <span><i className="far fa-calendar"></i> Completed: 6 months ago</span>
                  <span><i className="far fa-star"></i> 4.7 rating</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="dashboard-section">
          <div className="section-header">
            <h3 className="section-title">Client Projects</h3>
            <a href="#" className="view-all">View All <i className="fas fa-arrow-right"></i></a>
          </div>
          <div className="projects-grid">
            <div className="project-card">
              <div className="project-image" style={{ backgroundImage: "url('https://i.pinimg.com/736x/21/26/fe/2126feed9d22a8139a34269d322c9c12.jpg')" }}>
                <div className="project-overlay">
                  <div className="project-actions">
                    <button className="action-btn"><i className="fas fa-eye"></i></button>
                    <button className="action-btn"><i className="fas fa-heart"></i></button>
                    <button className="action-btn"><i className="fas fa-save"></i></button>
                  </div>
                </div>
              </div>
              <div className="project-info">
                <h4 className="project-title">Scandinavian Bathroom</h4>
                <p className="project-description">Clean lines, natural wood, and minimalist fixtures</p>
                <div className="project-meta">
                  <span><i className="far fa-calendar"></i> In Progress</span>
                  <span>Client: Sarah Johnson</span>
                </div>
              </div>
            </div>
            <div className="project-card">
              <div className="project-image" style={{ backgroundImage: "url('https://i.pinimg.com/1200x/d8/e2/0a/d8e20a47b8bb8cd2ff88d0487de27cb6.jpg')" }}>
                <div className="project-overlay">
                  <div className="project-actions">
                    <button className="action-btn"><i className="fas fa-eye"></i></button>
                    <button className="action-btn"><i className="fas fa-heart"></i></button>
                    <button className="action-btn"><i className="fas fa-save"></i></button>
                  </div>
                </div>
              </div>
              <div className="project-info">
                <h4 className="project-title">Industrial Loft</h4>
                <p className="project-description">Exposed brick, metal accents, and open space</p>
                <div className="project-meta">
                  <span><i className="far fa-calendar"></i> Planning Phase</span>
                  <span>Client: Michael Chen</span>
                </div>
              </div>
            </div>
            <div className="project-card">
              <div className="project-image" style={{ backgroundImage: "url('https://i.pinimg.com/736x/5e/73/3b/5e733b225e019d9b8a12228ebda7ff52.jpg')" }}>
                <div className="project-overlay">
                  <div className="project-actions">
                    <button className="action-btn"><i className="fas fa-eye"></i></button>
                    <button className="action-btn"><i className="fas fa-heart"></i></button>
                    <button className="action-btn"><i className="fas fa-save"></i></button>
                  </div>
                </div>
              </div>
              <div className="project-info">
                <h4 className="project-title">Home Office Setup</h4>
                <p className="project-description">Ergonomic and stylish workspace design</p>
                <div className="project-meta">
                  <span><i className="far fa-calendar"></i> Completed</span>
                  <span>Client: David Wilson</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="dashboard-section">
          <div className="section-header">
            <h3 className="section-title">Recent Work</h3>
          </div>
          <div className="activity-list">
            <div className="activity-item">
              <div className="activity-icon">
                <i className="fas fa-upload"></i>
              </div>
              <div className="activity-content">
                <div className="activity-title">Uploaded new design</div>
                <div className="activity-description">Added "Modern Kitchen Concept" to portfolio</div>
              </div>
              <div className="activity-time">1 day ago</div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">
                <i className="fas fa-handshake"></i>
              </div>
              <div className="activity-content">
                <div className="activity-title">New client consultation</div>
                <div className="activity-description">Scheduled meeting with potential client for living room redesign</div>
              </div>
              <div className="activity-time">2 days ago</div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">
                <i className="fas fa-star"></i>
              </div>
              <div className="activity-content">
                <div className="activity-title">Received client feedback</div>
                <div className="activity-description">5-star review for "Cozy Bedroom Retreat" project</div>
              </div>
              <div className="activity-time">3 days ago</div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">
                <i className="fas fa-palette"></i>
              </div>
              <div className="activity-content">
                <div className="activity-title">Completed design revision</div>
                <div className="activity-description">Finalized changes for "Industrial Loft" project</div>
              </div>
              <div className="activity-time">1 week ago</div>
            </div>
          </div>
        </section>

        <section className="dashboard-section">
          <div className="section-header">
            <h3 className="section-title">Designer Tools</h3>
          </div>
          <div className="quick-actions">
            <div className="action-card">
              <div className="action-icon">
                <i className="fas fa-upload"></i>
              </div>
              <div className="action-title">Upload Design</div>
            </div>
            <div className="action-card">
              <div className="action-icon">
                <i className="fas fa-users"></i>
              </div>
              <div className="action-title">Manage Clients</div>
            </div>
            <div className="action-card">
              <div className="action-icon">
                <i className="fas fa-chart-bar"></i>
              </div>
              <div className="action-title">View Analytics</div>
            </div>
            <div className="action-card">
              <div className="action-icon">
                <i className="fas fa-calendar-alt"></i>
              </div>
              <div className="action-title">Schedule Consultation</div>
            </div>
          </div>
        </section>

        {/* <footer>
          <p>&copy; 2025 Casa Verse. All rights reserved. | Transforming spaces, inspiring lives.</p>
        </footer> */}
      </div>
    </div>
  );
};

export default DesignerDashboardPage;

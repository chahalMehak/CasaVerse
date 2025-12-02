import React, { useEffect } from 'react';

const DashboardPage = ({ setCurrentPage }) => {
  useEffect(() => {
    const cards = document.querySelectorAll('.dashboard-card');
    cards.forEach(card => {
      card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-6px) scale(1.01)';
      });

      card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0) scale(1)';
      });
    });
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
            background: linear-gradient(135deg, var(--light-color) 0%, #f0e6d6 100%);
            color: var(--text-color);
            min-height: 100vh;
            overflow-x: hidden;
            position: relative;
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
            background-image: url('https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80');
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
            max-width: 1200px;
            margin: 0 auto;
            padding: 2rem;
            display: flex;
            flex-direction: column;
            align-items: center;
            min-height: 100vh;
          }
          
          .logo {
            display: flex;
            align-items: center;
            justify-content: center;  /* center like 2nd image */
            margin-bottom: 1rem;
            font-size: 1.8rem;
            font-weight: 700;
            color: var(--dark-color);
          }
          
          .logo i {
            margin-right: 8px;
            color: var(--secondary-color);
          }
          
          .logo span {
            color: var(--secondary-color);
            margin-left: 2px;
          }

          /* HEADER ONLY FOR THIS PAGE  */
          header.dashboard-header {
            display: block;          /* override global flex header */
            text-align: center;
            margin-bottom: 3rem;
            max-width: 800px;
          }
          
          header.dashboard-header h1 {
            font-size: 2.8rem;
            margin-bottom: 1rem;
            background: linear-gradient(45deg, var(--dark-color), var(--primary-color));
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            position: relative;
            display: inline-block;
          }
          
          header.dashboard-header h1::after {
            content: '';
            position: absolute;
            bottom: -10px;
            left: 50%;
            transform: translateX(-50%);
            width: 120px;
            height: 4px;
            background: linear-gradient(45deg, var(--secondary-color), var(--primary-color));
            border-radius: 2px;
          }
          
          header.dashboard-header .subtitle {
            font-size: 1.2rem;
            color: var(--primary-color);
            margin-top: 1rem;
            line-height: 1.6;
          }
          
          .dashboard-container {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            align-items: flex-start;
            gap: 2rem;
            width: 100%;
          }
          
          /* ===== CARDS ===== */
          .dashboard-card {
            background: rgba(255, 255, 255, 0.9);
            backdrop-filter: blur(10px);
            border-radius: 20px;
            padding: 1.8rem 2.1rem;
            width: 100%;
            max-width: 500px;
            box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
            transition: var(--transition);
            position: relative;
            overflow: hidden;
            border: 1px solid rgba(255, 255, 255, 0.3);

            display: flex;
            flex-direction: column;
            justify-content: flex-start;
            gap: 1.2rem;
            height: auto;
            min-height: 0;
          }
          
          .dashboard-card:hover {
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
          }
          
          .dashboard-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 5px;
            background: linear-gradient(45deg, var(--secondary-color), var(--primary-color));
          }
          
          .user-dashboard::before {
            background: linear-gradient(45deg, var(--accent-color), var(--secondary-color));
          }
          
          .designer-dashboard::before {
            background: linear-gradient(45deg, var(--dark-color), var(--primary-color));
          }
          
          .card-header {
            display: flex;
            align-items: center;
            margin-bottom: 0.8rem;
          }
          
          .card-icon {
            width: 60px;
            height: 60px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-right: 1rem;
            font-size: 1.8rem;
            color: white;
          }
          
          .user-dashboard .card-icon {
            background: linear-gradient(45deg, var(--accent-color), var(--secondary-color));
          }
          
          .designer-dashboard .card-icon {
            background: linear-gradient(45deg, var(--dark-color), var(--primary-color));
          }
          
          .card-title {
            font-size: 1.8rem;
            font-weight: 700;
            color: var(--dark-color);
          }
          
          .card-subtitle {
            color: var(--primary-color);
            font-size: 1rem;
            margin-bottom: 0.6rem;
            font-style: italic;
          }
          
          .features {
            list-style: none;
            margin-bottom: 0.8rem;
          }
          
          .features li {
            padding: 0.55rem 0;
            border-bottom: 1px solid rgba(0, 0, 0, 0.05);
            display: flex;
            align-items: center;
          }
          
          .features li:last-child {
            border-bottom: none;
          }
          
          .features li i {
            margin-right: 10px;
            color: var(--secondary-color);
            font-size: 0.9rem;
          }

          .btn {
            display: inline-block;
            padding: 0.9rem 1.8rem;
            background: linear-gradient(45deg, var(--secondary-color), var(--primary-color));
            color: white;
            border: none;
            border-radius: 50px;
            font-size: 1.05rem;
            font-weight: 600;
            cursor: pointer;
            transition: var(--transition);
            text-align: center;
            text-transform: uppercase;
            text-decoration: none;
            box-shadow: 0 5px 15px rgba(199, 146, 43, 0.4);
            width: 100%;
            position: relative;
            overflow: hidden;
            margin-top: 0.3rem;
          }
          
          .btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba(199, 146, 43, 0.6);
          }
          
          .user-dashboard .btn {
            background: linear-gradient(45deg, var(--accent-color), var(--secondary-color));
            box-shadow: 0 5px 15px rgba(138, 109, 59, 0.4);
          }
          
          .user-dashboard .btn:hover {
            box-shadow: 0 8px 20px rgba(138, 109, 59, 0.6);
          }
          
          .designer-dashboard .btn {
            background: linear-gradient(45deg, var(--dark-color), var(--primary-color));
            box-shadow: 0 5px 15px rgba(58, 44, 26, 0.4);
          }
          
          .designer-dashboard .btn:hover {
            box-shadow: 0 8px 20px rgba(58, 44, 26, 0.6);
          }
          
          .floating-elements {
            position: absolute;
            width: 100%;
            height: 100%;
            top: 0;
            left: 0;
            z-index: -1;
            pointer-events: none;
          }
          
          .floating-element {
            position: absolute;
            width: 40px;
            height: 40px;
            background-size: contain;
            background-repeat: no-repeat;
            opacity: 0.7;
          }
          
          .element-1 {
            background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%237a4b2b"><path d="M21 9V7c0-1.65-1.35-3-3-3H6C4.35 4 3 5.35 3 7v2c-1.65 0-3 1.35-3 3v5c0 1.65 1.35 3 3 3h18c1.65 0 3-1.35 3-3v-5c0-1.65-1.35-3-3-3zM5 7c0-.55.45-1 1-1h12c.55 0 1 .45 1 1v2.78c-.61.55-1 1.34-1 2.22v2H6v-2c0-.88-.39-1.67-1-2.22V7zm17 10c0 .55-.45 1-1 1H3c-.55 0-1-.45-1-1v-5c0-.55.45-1 1-1s1 .45 1 1v4h16v-4c0-.55.45-1 1-1s1 .45 1 1v5z"/></svg>');
            top: 20%;
            left: 5%;
            animation: float 15s infinite ease-in-out;
          }
          
          .element-2 {
            background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23c7922b"><path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9zm0 16c-3.86 0-7-3.14-7-7s3.14-7 7-7 7 3.14 7 7-3.14 7-7 7z"/><circle cx="12" cy="12" r="2.5"/></svg>');
            top: 70%;
            right: 10%;
            animation: float 12s infinite ease-in-out reverse;
          }
          
          .element-3 {
            background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%238a6d3b"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>');
            top: 40%;
            right: 5%;
            animation: float 18s infinite ease-in-out;
          }
          
          @keyframes float {
            0%, 100% {
              transform: translateY(0) rotate(0deg);
            }
            50% {
              transform: translateY(-20px) rotate(10deg);
            }
          }
          
          footer {
            margin-top: 3rem;
            text-align: center;
            color: var(--primary-color);
            font-size: 0.9rem;
            padding: 1rem;
          }
          
          @media (max-width: 768px) {
            .dashboard-container {
              flex-direction: column;
              align-items: center;
            }
            .dashboard-card {
              padding: 1.6rem 1.7rem;
            }
            header.dashboard-header h1 {
              font-size: 2.2rem;
            }
          }

          /* SHOW FOOTER + BG FIXES */
          footer {
            background: transparent !important;
            color: #3a2c1a !important;
            font-weight: 600;
          }

          body {
            background: none !important;
          }

          .background-container {
            z-index: -1 !important;
          }

          .bg-image {
            display: block !important;
            opacity: 0.3 !important;
          }

          .overlay {
            display: block !important;
            opacity: 0.9 !important;
          }
        `}
      </style>

      <div className="background-container">
        <div className="bg-image bg-1" />
        <div className="overlay" />
      </div>
      
      <div className="floating-elements">
        <div className="floating-element element-1" />
        <div className="floating-element element-2" />
        <div className="floating-element element-3" />
      </div>

      <div className="container">
        <div className="logo">
          <i className="fas fa-home" />
          Casa<span>Verse</span>
        </div>

        <header className="dashboard-header">
          <h1>Choose Your Dashboard</h1>
          <p className="subtitle">
            Select the dashboard that fits your role and start your interior design journey
          </p>
        </header>

        <div className="dashboard-container">
          <div className="dashboard-card user-dashboard">
            <div className="card-header">
              <div className="card-icon">
                <i className="fas fa-home" />
              </div>
              <h2 className="card-title">User Dashboard</h2>
            </div>
            <p className="card-subtitle">For homeowners and design enthusiasts</p>
            <ul className="features">
              <li><i className="fas fa-check" /> Browse curated interior design ideas</li>
              <li><i className="fas fa-check" /> Estimate your project budget with AI tools</li>
              <li><i className="fas fa-check" /> Connect with professional designers</li>
              <li><i className="fas fa-check" /> Save and organize your favorite designs</li>
            </ul>
            <button
              className="btn user-btn"
              onClick={() => setCurrentPage('login')}
            >
              ENTER USER DASHBOARD
            </button>
          </div>

          <div className="dashboard-card designer-dashboard">
            <div className="card-header">
              <div className="card-icon">
                <i className="fas fa-pencil-alt" />
              </div>
              <h2 className="card-title">Designer Dashboard</h2>
            </div>
            <p className="card-subtitle">For interior designers and architects</p>
            <ul className="features">
              <li><i className="fas fa-check" /> Showcase your portfolio and projects</li>
              <li><i className="fas fa-check" /> Manage client inquiries and projects</li>
              <li><i className="fas fa-check" /> Track analytics and engagement</li>
              <li><i className="fas fa-check" /> Build your design brand</li>
            </ul>
            <button
              className="btn designer-btn"
              onClick={() => setCurrentPage('designer-login')}
            >
              ENTER DESIGNER DASHBOARD
            </button>
          </div>
        </div>

        <footer>
          <p>&copy; 2025 CasaVerse. All rights reserved. | Transforming spaces, inspiring lives.</p>
        </footer>
      </div>
    </div>
  );
};

export default DashboardPage;

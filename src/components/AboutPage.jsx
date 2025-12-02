import React, { useState, useEffect } from 'react';

const AboutPage = ({ setCurrentPage }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [statValues, setStatValues] = useState([0, 0, 0, 0]);

  const interiorSlides = [
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2068&q=80',
    'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2069&q=80',
    'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=2070&q=80',
  ];

  // Slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % interiorSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [interiorSlides.length]);

  // Fade-in on scroll
  useEffect(() => {
    const fadeElements = document.querySelectorAll('.fade-in');

    const fadeObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    fadeElements.forEach(el => fadeObserver.observe(el));
    return () => fadeObserver.disconnect();
  }, []);

  // Stats counter (350, 50, 15, 98)
  useEffect(() => {
    const targets = [350, 50, 15, 98];
    const statsSection = document.querySelector('.stats');
    if (!statsSection) return;

    let started = false;
    let timer = null;

    const startCounting = () => {
      const duration = 2000;
      const frameDuration = 16;
      const totalFrames = Math.round(duration / frameDuration);
      let frame = 0;

      timer = setInterval(() => {
        frame++;
        setStatValues(prev => {
          const updated = [...prev];
          targets.forEach((target, i) => {
            const progress = Math.min(frame / totalFrames, 1);
            updated[i] = Math.floor(target * progress);
          });
          return updated;
        });

        if (frame >= totalFrames) {
          clearInterval(timer);
        }
      }, frameDuration);
    };

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !started) {
            started = true;
            startCounting();
            observer.unobserve(statsSection);
          }
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(statsSection);

    return () => {
      observer.disconnect();
      if (timer) clearInterval(timer);
    };
  }, []);

  // Parallax for floating elements
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const floatingElements = document.querySelectorAll('.floating-element');

      floatingElements.forEach(element => {
        const speed = 0.5;
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px) rotate(${scrolled * 0.02}deg)`;
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="about-page page-enter-animation">
      <style>{`
        * {
          box-sizing: border-box;
        }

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

        .about-page {
          background: #f8f5f0;
          color: #8b4513;
          line-height: 1.6;
          overflow-x: hidden;
          padding-top: 80px; /* space for fixed navbar */
        }

        .about-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 20px 60px;
        }

        /* Hero */
        .about-hero {
          height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          color: white;
          padding: 0 20px;
          position: relative;
          overflow: hidden;
        }

        .hero-background {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -2;
        }

        .interior-slideshow {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }

        .interior-slide {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0;
          transition: opacity 1.5s ease-in-out;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          transform: scale(1.1);
          animation: zoomOut 15s linear infinite;
        }

        .interior-slide.active {
          opacity: 1;
        }

        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            135deg,
            rgba(139, 69, 19, 0.7) 0%,
            rgba(205, 133, 63, 0.5) 100%
          );
          z-index: -1;
        }

        .floating-elements {
          position: absolute;
          width: 100%;
          height: 100%;
          z-index: -1;
        }

        .floating-element {
          position: absolute;
          background-size: contain;
          background-repeat: no-repeat;
          opacity: 0.1;
          filter: brightness(0) invert(1);
          animation: floatElement 20s infinite ease-in-out;
        }

        .element-1 {
          width: 120px;
          height: 120px;
          top: 15%;
          left: 10%;
          animation-delay: 0s;
          background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M20,20 L80,20 L80,80 L20,80 Z" fill="white"/><rect x="30" y="30" width="40" height="40" fill="none" stroke="white" stroke-width="3"/></svg>');
        }

        .element-2 {
          width: 80px;
          height: 80px;
          top: 25%;
          right: 15%;
          animation-delay: 5s;
          background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="white"/><circle cx="50" cy="50" r="25" fill="none" stroke="white" stroke-width="3"/></svg>');
        }

        .element-3 {
          width: 100px;
          height: 100px;
          bottom: 20%;
          left: 15%;
          animation-delay: 10s;
          background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><polygon points="50,10 90,50 50,90 10,50" fill="white"/><polygon points="50,25 75,50 50,75 25,50" fill="none" stroke="white" stroke-width="3"/></svg>');
        }

        .element-4 {
          width: 90px;
          height: 90px;
          bottom: 30%;
          right: 10%;
          animation-delay: 15s;
          background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M10,50 Q50,10 90,50 Q50,90 10,50 Z" fill="white"/><path d="M25,50 Q50,25 75,50 Q50,75 25,50 Z" fill="none" stroke="white" stroke-width="3"/></svg>');
        }

        .hero-content {
          position: relative;
          z-index: 1;
          max-width: 800px;
          background: rgba(139, 69, 19, 0.8);
          padding: 40px;
          border-radius: 15px;
          backdrop-filter: blur(5px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        }

        .about-hero h1 {
          font-size: 4rem;
          margin-bottom: 20px;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
          animation: fadeInDown 1s ease;
        }

        .about-hero p {
          font-size: 1.5rem;
          text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
          animation: fadeInUp 1s ease;
        }

        /* Section base */
        .section {
  padding: 80px 5%;
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;    /* ensures heading centers */
  position: relative;
}


        .section-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -1;
          opacity: 0.03;
          background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><g fill="%238b4513"><circle cx="20" cy="20" r="5"/><circle cx="50" cy="50" r="3"/><circle cx="80" cy="80" r="4"/><rect x="70" y="20" width="10" height="10"/><rect x="20" y="70" width="8" height="8"/><polygon points="90,10 95,20 85,20"/><polygon points="10,90 15,95 5,95"/></g></svg>');
        }

        .section-title {
  text-align: center;
  font-size: 2.5rem;
  margin: 0 auto 50px auto;
  color: #8b4513;
  position: relative;
  width: fit-content;      /* keeps underline centered tighter */
}

.section-title::after {
  content: '';
  position: absolute;
  bottom: -15px;
  left: 50%;
  transform: translateX(-50%);
  width: 120px;
  height: 3px;
  background-color: #cd853f;
}


        /* Our Story Box */
        .our-story-box {
          background: linear-gradient(135deg, #8b4513 0%, #cd853f 100%);
          color: white;
          padding: 60px 40px;
          border-radius: 15px;
          margin-bottom: 80px;
          position: relative;
          overflow: hidden;
          box-shadow: 0 15px 35px rgba(139, 69, 19, 0.3);
        }

        .our-story-box::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
          animation: rotate 20s linear infinite;
        }

        .story-box-content {
          position: relative;
          z-index: 1;
          max-width: 1000px;
          margin: 0 auto;
          text-align: center;
        }

        .story-box-content h2 {
          font-size: 2.8rem;
          margin-bottom: 30px;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }

        .story-box-content p {
          font-size: 1.2rem;
          line-height: 1.8;
          margin-bottom: 25px;
          text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
        }

        .story-highlights {
          display: flex;
          justify-content: space-around;
          margin-top: 40px;
          flex-wrap: wrap;
          gap: 20px;
        }

        .story-highlight {
          flex: 1;
          min-width: 200px;
          text-align: center;
          padding: 20px;
          background: rgba(255,255,255,0.1);
          border-radius: 10px;
          backdrop-filter: blur(5px);
          border: 1px solid rgba(255,255,255,0.2);
        }

        .story-highlight i {
          font-size: 2.5rem;
          margin-bottom: 15px;
          color: #f4deb3;
        }

        .story-highlight h3 {
          font-size: 1.5rem;
          margin-bottom: 10px;
        }

        /* Stats */
        .stats {
          background-color: rgba(255,255,255,0.7);
          padding: 60px 5%;
          border-radius: 10px;
          margin-bottom: 80px;
          box-shadow: 0 5px 15px rgba(139,69,19,0.1);
          position: relative;
          overflow: hidden;
        }

        .stats::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(205,133,63,0.1) 0%, transparent 70%);
          animation: rotate 20s linear infinite;
          z-index: 0;
        }

        .stats-container {
          display: flex;
          justify-content: space-around;
          flex-wrap: wrap;
          gap: 30px;
          position: relative;
          z-index: 1;
        }

        .stat-item {
          text-align: center;
          flex: 1;
          min-width: 200px;
        }

        .stat-number {
          font-size: 3rem;
          font-weight: bold;
          color: #cd853f;
          margin-bottom: 10px;
        }

        .stat-text {
          font-size: 1.2rem;
          color: #8b4513;
        }

        /* Values */
        .values {
          margin-bottom: 80px;
        }

        .values-container {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 30px;
        }

        .value-card {
          background-color: white;
          border-radius: 10px;
          padding: 30px;
          text-align: center;
          box-shadow: 0 5px 15px rgba(139,69,19,0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .value-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(205,133,63,0.1),
            transparent
          );
          transition: left 0.5s ease;
        }

        .value-card:hover::before {
          left: 100%;
        }

        .value-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 30px rgba(139,69,19,0.2);
        }

        .value-icon {
          font-size: 3rem;
          color: #cd853f;
          margin-bottom: 20px;
        }

        .value-card h3 {
          font-size: 1.5rem;
          margin-bottom: 15px;
          color: #8b4513;
        }

        .value-card p {
          color: #5a3921;
        }

        /* Team */
        .team {
          margin-bottom: 80px;
        }

        .team-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}



        .team-member {
          background-color: white;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 5px 15px rgba(139,69,19,0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          text-align: center;
          position: relative;
        }

        .team-member::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 5px;
          background: linear-gradient(90deg, #8b4513, #cd853f, #deb887);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.3s ease;
        }

        .team-member:hover::before {
          transform: scaleX(1);
        }

        .team-member:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 30px rgba(139,69,19,0.2);
        }

        .member-image {
          height: 250px;
          overflow: hidden;
          position: relative;
        }

        .member-image::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 40%;
          background: linear-gradient(transparent, rgba(139,69,19,0.1));
        }

        .member-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .team-member:hover .member-image img {
          transform: scale(1.1);
        }

        .member-info {
          padding: 20px;
        }

        .member-info h3 {
          font-size: 1.5rem;
          margin-bottom: 5px;
          color: #8b4513;
        }

        .member-info .role {
          color: #cd853f;
          font-weight: bold;
          margin-bottom: 10px;
        }

        .member-info p {
          color: #5a3921;
          margin-bottom: 15px;
        }

        .social-links-team {
          display: flex;
          justify-content: center;
          gap: 10px;
        }

        .social-links-team a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 35px;
          height: 35px;
          background-color: #f4deb3;
          color: #8b4513;
          border-radius: 50%;
          text-decoration: none;
          transition: background-color 0.3s ease, color 0.3s ease;
        }

        .social-links-team a:hover {
          background-color: #cd853f;
          color: white;
        }

        /* Blog CTA */
        .blog-cta {
          padding: 100px 5%;
          text-align: center;
          color: white;
          border-radius: 10px;
          margin-bottom: 80px;
          position: relative;
          overflow: hidden;
        }

        .blog-background {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -1;
          background-image: url('https://i.pinimg.com/736x/3d/3b/1c/3d3b1c65eef7ce0c89ea4eae59cb3233.jpg');
          background-size: cover;
          background-position: center;
        }

        .blog-content {
          position: relative;
          z-index: 1;
          background-color: rgba(139, 69, 19, 0.7);
          padding: 40px;
          border-radius: 10px;
          max-width: 800px;
          margin: 0 auto;
        }

        .blog-cta h2 {
          font-size: 2.5rem;
          margin-bottom: 20px;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }

        .blog-cta p {
          font-size: 1.2rem;
          margin: 0 auto 30px;
          text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
        }

        .blog-button {
          display: inline-block;
          padding: 15px 30px;
          background-color: white;
          color: #8b4513;
          border-radius: 5px;
          font-size: 1.1rem;
          font-weight: bold;
          text-decoration: none;
          transition: background-color 0.3s ease, transform 0.3s ease;
          cursor: pointer;
        }

        .blog-button:hover {
          background-color: #f4deb3;
          transform: translateY(-3px);
        }

        /* Animations / fade-in */
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes floatElement {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          33% { transform: translateY(-20px) rotate(5deg); }
          66% { transform: translateY(10px) rotate(-5deg); }
        }

        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes zoomOut {
          0% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }

        .fade-in {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }

        .fade-in.visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* Responsive */
        @media screen and (max-width: 1024px) {
          .values-container {
            grid-template-columns: repeat(2, 1fr);
          }
          .team-container {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media screen and (max-width: 768px) {
          .about-hero {
            height: 70vh;
          }
          .about-hero h1 {
            font-size: 2.5rem;
          }
          .about-hero p {
            font-size: 1.2rem;
          }
          .section-title {
            font-size: 2rem;
          }
          .stats-container {
            flex-direction: column;
            align-items: center;
          }
          .story-highlights {
            flex-direction: column;
          }
          .blog-content {
            padding: 20px;
          }
          .values-container {
            grid-template-columns: 1fr;
          }
          .team-container {
            grid-template-columns: 1fr;
          }
        }

        @media screen and (max-width: 576px) {
          .about-hero h1 {
            font-size: 2rem;
          }
          .blog-cta h2 {
            font-size: 2rem;
          }
          .floating-element {
            display: none;
          }
        }
          .page-enter-animation {
  opacity: 0;
  transform: translateY(40px);
  animation: pageEnter 1.2s ease-out forwards;
}

@keyframes pageEnter {
  0% {
    opacity: 0;
    transform: translateY(40px);
  }
  60% {
    opacity: 1;
    transform: translateY(0px);
  }
  100% {
    opacity: 1;
    transform: none;
  }
}

      `}</style>

      {/* HERO */}
      <section className="about-hero">
        <div className="hero-background">
          <div className="interior-slideshow">
            {interiorSlides.map((url, index) => (
              <div
                key={index}
                className={`interior-slide ${index === currentSlide ? 'active' : ''}`}
                style={{ backgroundImage: `url('${url}')` }}
              />
            ))}
          </div>
        </div>
        <div className="hero-overlay" />
        <div className="floating-elements">
          <div className="floating-element element-1" />
          <div className="floating-element element-2" />
          <div className="floating-element element-3" />
          <div className="floating-element element-4" />
        </div>
        <div className="hero-content">
          <h1>About Casaverse</h1>
          <p>Transforming spaces, creating experiences, and designing dreams since 2015</p>
        </div>
      </section>

      <div className="about-container">
        {/* OUR STORY */}
        <section className="section">
          <div className="section-bg" />
          <div className="our-story-box fade-in">
            <div className="story-box-content">
              <h2>Our Story</h2>
              <p>
                Founded in 2015, Casaverse began as a small design studio with a big vision:
                to transform ordinary spaces into extraordinary experiences. Our journey
                started with a single project that captured the essence of our philosophy –
                that every space tells a story.
              </p>
              <p>
                Over the years, we've grown into a multidisciplinary design firm specializing
                in residential, commercial, and hospitality interiors. Our team of passionate
                designers, architects, and craftsmen work collaboratively to bring our clients'
                visions to life.
              </p>
              <p>
                At Casaverse, we believe that great design is not just about aesthetics; it's
                about creating environments that enhance lives, foster connections, and inspire
                those who inhabit them.
              </p>

              <div className="story-highlights">
                <div className="story-highlight">
                  <i className="fas fa-lightbulb" />
                  <h3>Vision</h3>
                  <p>Creating spaces that inspire and transform lives</p>
                </div>
                <div className="story-highlight">
                  <i className="fas fa-award" />
                  <h3>Excellence</h3>
                  <p>Over 350 successful projects completed</p>
                </div>
                <div className="story-highlight">
                  <i className="fas fa-users" />
                  <h3>Community</h3>
                  <p>98% client satisfaction rate</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="section">
          <div className="section-bg" />
          <div className="stats fade-in">
            <div className="stats-container">
              <div className="stat-item">
                <div className="stat-number">{statValues[0]}</div>
                <div className="stat-text">Projects Completed</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{statValues[1]}</div>
                <div className="stat-text">Awards Won</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{statValues[2]}</div>
                <div className="stat-text">Years Experience</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{statValues[3]}</div>
                <div className="stat-text">Happy Clients</div>
              </div>
            </div>
          </div>
        </section>

        {/* VALUES */}
        <section className="section values">
          <div className="section-bg" />
          <h2 className="section-title">Our Values</h2>
          <div className="values-container">
            <div className="value-card fade-in">
              <div className="value-icon">
                <i className="fas fa-lightbulb" />
              </div>
              <h3>Innovation</h3>
              <p>
                We push boundaries and explore new possibilities in design, materials, and
                technology to create unique and forward-thinking spaces.
              </p>
            </div>
            <div className="value-card fade-in">
              <div className="value-icon">
                <i className="fas fa-heart" />
              </div>
              <h3>Passion</h3>
              <p>
                Our love for design drives everything we do. We approach each project with
                enthusiasm, dedication, and attention to detail.
              </p>
            </div>
            <div className="value-card fade-in">
              <div className="value-icon">
                <i className="fas fa-users" />
              </div>
              <h3>Collaboration</h3>
              <p>
                We believe the best results come from working closely with our clients,
                listening to their needs, and incorporating their vision.
              </p>
            </div>
            <div className="value-card fade-in">
              <div className="value-icon">
                <i className="fas fa-leaf" />
              </div>
              <h3>Sustainability</h3>
              <p>
                We prioritize eco-friendly materials and practices to create beautiful spaces
                that are also kind to our planet.
              </p>
            </div>
          </div>
        </section>

        {/* TEAM */}
        <section className="section team">
          <div className="section-bg" />
          <h2 className="section-title">Meet Our Team</h2>
          <div className="team-container">
            <div className="team-member fade-in">
              <div className="member-image">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
                  alt="Elena Moretti"
                />
              </div>
              <div className="member-info">
                <h3>Elena Moretti</h3>
                <div className="role">Founder & CEO</div>
                <p>
                  With over 15 years in the industry, Elena leads our team with vision and
                  passion for creating transformative spaces.
                </p>
                <div className="social-links-team">
                  <a href="#"><i className="fab fa-linkedin-in" /></a>
                  <a href="#"><i className="fab fa-twitter" /></a>
                  <a href="#"><i className="fab fa-instagram" /></a>
                </div>
              </div>
            </div>

            <div className="team-member fade-in">
              <div className="member-image">
                <img
                  src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80"
                  alt="Sofia Alvarez"
                />
              </div>
              <div className="member-info">
                <h3>Sofia Alvarez</h3>
                <div className="role">Creative Director</div>
                <p>
                  Sofia brings artistic vision and meticulous attention to detail to every
                  project, ensuring each space tells a unique story.
                </p>
                <div className="social-links-team">
                  <a href="#"><i className="fab fa-linkedin-in" /></a>
                  <a href="#"><i className="fab fa-twitter" /></a>
                  <a href="#"><i className="fab fa-instagram" /></a>
                </div>
              </div>
            </div>

            <div className="team-member fade-in">
              <div className="member-image">
                <img
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80"
                  alt="James Wilson"
                />
              </div>
              <div className="member-info">
                <h3>James Wilson</h3>
                <div className="role">Lead Architect</div>
                <p>
                  James combines technical expertise with creative problem-solving to design
                  structurally sound and beautiful spaces.
                </p>
                <div className="social-links-team">
                  <a href="#"><i className="fab fa-linkedin-in" /></a>
                  <a href="#"><i className="fab fa-twitter" /></a>
                  <a href="#"><i className="fab fa-instagram" /></a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BLOG CTA */}
        <section className="section">
          <div className="blog-cta fade-in">
            <div className="blog-background" />
            <div className="blog-content">
              <h2>Explore Newest Trends</h2>
              <p>
                Discover design inspiration, industry trends, and expert tips in our
                regularly updated blog. From color psychology to sustainable materials, we
                share our knowledge to help you create beautiful spaces.
              </p>
              <button
                className="blog-button"
                onClick={() => setCurrentPage('industry-trends')}
              >
                Visit Latest Trends
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;

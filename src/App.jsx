import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import './App.css';

// Main pages
import HomePage from './components/HomePage';
import WelcomePage from './components/WelcomePage';
import AboutPage from './components/AboutPage';
import ServicesPage from './components/ServicesPage';
import DesignGallery from './components/DesignGallery';
import ContactPage from './components/ContactPage';
import ReviewsPage from './components/ReviewsPage';
import OffersPage from './components/OffersPage';
import IndustryTrendsPage from './components/IndustryTrendsPage';
import BookConsultation from './components/BookConsultation';
import ClientShowcase from './components/ClientShowcase';
import FAQPage from './components/FAQPage';
import LoginSignupPage from './components/LoginSignupPage';
import DashboardPage from './components/DashboardPage';
import DesignerLoginPage from './components/DesignerLoginPage';
import DesignerDashboardPage from './components/DesignerDashboardPage';
import UserDashboardPage from './components/UserDashboardPage';

// Design detail pages
import DesignDetail1 from './components/DesignDetail1';
import DesignDetail2 from './components/DesignDetail2';
import DesignDetail3 from './components/DesignDetail3';
import DesignDetail4 from './components/DesignDetail4';
import DesignDetail5 from './components/DesignDetail5';
import DesignDetail6 from './components/DesignDetail6';
import DesignDetail7 from './components/DesignDetail7';
import DesignDetail8 from './components/DesignDetail8';
import DesignDetail9 from './components/DesignDetail9';

// Layout
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Create a wrapper component to handle page props
const PageWrapper = ({ children, pageName, setCurrentPage }) => {
  useEffect(() => {
    setCurrentPage(pageName);
  }, [pageName, setCurrentPage]);
  
  return children;
};

function App() {
  const [currentPage, setCurrentPage] = useState('welcome');
  const navigate = useNavigate();
  const location = useLocation();

  // Pages where we HIDE navbar + footer (like full-screen flows)
  const noLayoutPages = new Set([
    'welcome',
    'login',
    'dashboard',
    'designer-login',
    'designer-dashboard',
    'user-dashboard',
  ]);

  const showLayout = !noLayoutPages.has(currentPage);

  // Handle page changes and update URL
  const handlePageChange = (page) => {
    setCurrentPage(page);
    navigate(`/${page}`);
  };

  return (
    <div className="App">
      {showLayout && <Navbar setCurrentPage={handlePageChange} />}
      
      <Routes>
        <Route path="/" element={
          <PageWrapper pageName="welcome" setCurrentPage={setCurrentPage}>
            <WelcomePage setCurrentPage={handlePageChange} />
          </PageWrapper>
        } />
        
        <Route path="/home" element={
          <PageWrapper pageName="home" setCurrentPage={setCurrentPage}>
            <HomePage setCurrentPage={handlePageChange} />
          </PageWrapper>
        } />
        
        <Route path="/about" element={
          <PageWrapper pageName="about" setCurrentPage={setCurrentPage}>
            <AboutPage setCurrentPage={handlePageChange} />
          </PageWrapper>
        } />
        
        <Route path="/services" element={
          <PageWrapper pageName="services" setCurrentPage={setCurrentPage}>
            <ServicesPage setCurrentPage={handlePageChange} />
          </PageWrapper>
        } />
        
        <Route path="/design-gallery" element={
          <PageWrapper pageName="design-gallery" setCurrentPage={setCurrentPage}>
            <DesignGallery setCurrentPage={handlePageChange} />
          </PageWrapper>
        } />
        
        <Route path="/contact" element={
          <PageWrapper pageName="contact" setCurrentPage={setCurrentPage}>
            <ContactPage setCurrentPage={handlePageChange} />
          </PageWrapper>
        } />
        
        <Route path="/reviews" element={
          <PageWrapper pageName="reviews" setCurrentPage={setCurrentPage}>
            <ReviewsPage setCurrentPage={handlePageChange} />
          </PageWrapper>
        } />
        
        <Route path="/offers" element={
          <PageWrapper pageName="offers" setCurrentPage={setCurrentPage}>
            <OffersPage setCurrentPage={handlePageChange} />
          </PageWrapper>
        } />
        
        <Route path="/industry-trends" element={
          <PageWrapper pageName="industry-trends" setCurrentPage={setCurrentPage}>
            <IndustryTrendsPage setCurrentPage={handlePageChange} />
          </PageWrapper>
        } />
        
        <Route path="/book-consultation" element={
          <PageWrapper pageName="book-consultation" setCurrentPage={setCurrentPage}>
            <BookConsultation setCurrentPage={handlePageChange} />
          </PageWrapper>
        } />
        
        <Route path="/client-showcase" element={
          <PageWrapper pageName="client-showcase" setCurrentPage={setCurrentPage}>
            <ClientShowcase setCurrentPage={handlePageChange} />
          </PageWrapper>
        } />
        
        <Route path="/faq" element={
          <PageWrapper pageName="faq" setCurrentPage={setCurrentPage}>
            <FAQPage setCurrentPage={handlePageChange} />
          </PageWrapper>
        } />
        
        <Route path="/login" element={
          <PageWrapper pageName="login" setCurrentPage={setCurrentPage}>
            <LoginSignupPage setCurrentPage={handlePageChange} />
          </PageWrapper>
        } />
        
        <Route path="/dashboard" element={
          <PageWrapper pageName="dashboard" setCurrentPage={setCurrentPage}>
            <DashboardPage setCurrentPage={handlePageChange} />
          </PageWrapper>
        } />
        
        <Route path="/designer-login" element={
          <PageWrapper pageName="designer-login" setCurrentPage={setCurrentPage}>
            <DesignerLoginPage setCurrentPage={handlePageChange} />
          </PageWrapper>
        } />
        
        <Route path="/designer-dashboard" element={
          <PageWrapper pageName="designer-dashboard" setCurrentPage={setCurrentPage}>
            <DesignerDashboardPage setCurrentPage={handlePageChange} />
          </PageWrapper>
        } />
        
        <Route path="/user-dashboard" element={
          <PageWrapper pageName="user-dashboard" setCurrentPage={setCurrentPage}>
            <UserDashboardPage setCurrentPage={handlePageChange} />
          </PageWrapper>
        } />
        
        {/* Design Detail Pages */}
        <Route path="/design-detail-1" element={
          <PageWrapper pageName="design-detail-1" setCurrentPage={setCurrentPage}>
            <DesignDetail1 setCurrentPage={handlePageChange} />
          </PageWrapper>
        } />
        
        <Route path="/design-detail-2" element={
          <PageWrapper pageName="design-detail-2" setCurrentPage={setCurrentPage}>
            <DesignDetail2 setCurrentPage={handlePageChange} />
          </PageWrapper>
        } />
        
        <Route path="/design-detail-3" element={
          <PageWrapper pageName="design-detail-3" setCurrentPage={setCurrentPage}>
            <DesignDetail3 setCurrentPage={handlePageChange} />
          </PageWrapper>
        } />
        
        <Route path="/design-detail-4" element={
          <PageWrapper pageName="design-detail-4" setCurrentPage={setCurrentPage}>
            <DesignDetail4 setCurrentPage={handlePageChange} />
          </PageWrapper>
        } />
        
        <Route path="/design-detail-5" element={
          <PageWrapper pageName="design-detail-5" setCurrentPage={setCurrentPage}>
            <DesignDetail5 setCurrentPage={handlePageChange} />
          </PageWrapper>
        } />
        
        <Route path="/design-detail-6" element={
          <PageWrapper pageName="design-detail-6" setCurrentPage={setCurrentPage}>
            <DesignDetail6 setCurrentPage={handlePageChange} />
          </PageWrapper>
        } />
        
        <Route path="/design-detail-7" element={
          <PageWrapper pageName="design-detail-7" setCurrentPage={setCurrentPage}>
            <DesignDetail7 setCurrentPage={handlePageChange} />
          </PageWrapper>
        } />
        
        <Route path="/design-detail-8" element={
          <PageWrapper pageName="design-detail-8" setCurrentPage={setCurrentPage}>
            <DesignDetail8 setCurrentPage={handlePageChange} />
          </PageWrapper>
        } />
        
        <Route path="/design-detail-9" element={
          <PageWrapper pageName="design-detail-9" setCurrentPage={setCurrentPage}>
            <DesignDetail9 setCurrentPage={handlePageChange} />
          </PageWrapper>
        } />
        
        {/* Fallback to welcome page */}
        <Route path="*" element={
          <PageWrapper pageName="welcome" setCurrentPage={setCurrentPage}>
            <WelcomePage setCurrentPage={handlePageChange} />
          </PageWrapper>
        } />
      </Routes>
      
      {showLayout && <Footer setCurrentPage={handlePageChange} />}
    </div>
  );
}

export default App;

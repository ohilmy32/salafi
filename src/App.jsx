import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import BetaLaunchPage from './pages/BetaLaunchPage';
import WhyNaseebPage from './pages/WhyNaseebPage';
import MethodologyPage from './pages/MethodologyPage';
import SuccessStoriesPage from './pages/SuccessStoriesPage';
import LoginPage from './pages/LoginPage';

const App = () => {
  return (
    <Router basename="/">
      <div style={{
        backgroundColor: 'var(--color-bg)',
        color: 'var(--color-text-main)',
        fontFamily: 'var(--font-jakarta)',
        lineHeight: 1.5,
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <Navigation />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/beta" element={<BetaLaunchPage />} />
            <Route path="/why-naseeb" element={<WhyNaseebPage />} />
            <Route path="/methodology" element={<MethodologyPage />} />
            <Route path="/success-stories" element={<SuccessStoriesPage />} />
            <Route path="/login" element={<LoginPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;

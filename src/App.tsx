// =============================================================================
// CINESTREAM PRO - Main Application
// Merged Design: CineStream Pro + CineHD.cc Layout & Structure
// Pages: Home, Browse/Search, Providers, Watch/Player
// =============================================================================

import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import TopHeader from './components/TopHeader';
import SiteFooter from './components/SiteFooter';
import HomePage from './pages/HomePage';
import BrowsePage from './pages/BrowsePage';
import ProvidersPage from './pages/ProvidersPage';
import WatchPage from './pages/WatchPage';

// Loading Screen
function LoadingScreen() {
  return (
    <div className="loading-screen">
      <div className="loading-logo">
        <span className="logo-text" style={{ fontSize: '2.4rem' }}>CineStream</span>
        <span className="logo-badge" style={{ fontSize: '0.7rem', padding: '3px 7px' }}>PRO</span>
      </div>
      <div className="loading-bar-wrap">
        <div className="loading-bar" />
      </div>
      <div className="loading-text">Loading your cinema experience...</div>
    </div>
  );
}

// Page title map
function getPageTitle(pathname: string): string {
  if (pathname === '/') return 'Home';
  if (pathname.startsWith('/browse')) return 'Browse & Search';
  if (pathname.startsWith('/providers')) return 'Providers';
  if (pathname.startsWith('/watch')) return 'Watch';
  return 'CineStream Pro';
}

// Main Layout
function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const pageTitle = getPageTitle(location.pathname);
  const isWatchPage = location.pathname.startsWith('/watch');

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content */}
      <main className="main-content">
        <TopHeader
          onMenuOpen={() => setSidebarOpen(true)}
          pageTitle={pageTitle}
        />

        {/* Page Routes */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/browse" element={<BrowsePage />} />
          <Route path="/providers" element={<ProvidersPage />} />
          <Route path="/watch/:id" element={<WatchPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>

        {/* Footer (not on watch page) */}
        {!isWatchPage && <SiteFooter />}
      </main>
    </div>
  );
}

// Root App
export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) return <LoadingScreen />;

  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

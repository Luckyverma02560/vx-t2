import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Home, Film, Tv, Search, BookMarked, Play, Grid3X3,
  Star, Zap, Ghost, Laugh, Rocket, Flame, Sparkles,
  Settings, HelpCircle, LogOut, ChevronRight, X
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const mainNav = [
  { icon: Home, label: 'Home', path: '/' },
  { icon: Film, label: 'Movies', path: '/browse?type=movie' },
  { icon: Tv, label: 'TV Shows', path: '/browse?type=series' },
  { icon: Search, label: 'Browse & Search', path: '/browse' },
  { icon: Play, label: 'Providers', path: '/providers' },
  { icon: BookMarked, label: 'My Watchlist', path: '/browse?list=watchlist', badge: '12' },
];

const genreNav = [
  { icon: Flame, label: 'Trending', path: '/browse?genre=trending' },
  { icon: Zap, label: 'Action', path: '/browse?genre=action' },
  { icon: Star, label: 'Drama', path: '/browse?genre=drama' },
  { icon: Laugh, label: 'Comedy', path: '/browse?genre=comedy' },
  { icon: Ghost, label: 'Horror', path: '/browse?genre=horror' },
  { icon: Rocket, label: 'Sci-Fi', path: '/browse?genre=scifi' },
  { icon: Sparkles, label: 'New Releases', path: '/browse?genre=new' },
  { icon: Grid3X3, label: 'All Genres', path: '/browse' },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchVal, setSearchVal] = useState('');

  const handleNav = (path: string) => {
    navigate(path);
    onClose();
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/browse?q=${encodeURIComponent(searchVal.trim())}`);
      onClose();
    }
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={`sidebar-overlay ${isOpen ? 'open' : ''}`}
        onClick={onClose}
      />

      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        {/* Logo */}
        <div className="sidebar-logo">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <span className="logo-text">CineStream</span>
              <span className="logo-badge">PRO</span>
            </div>
            <button
              onClick={onClose}
              style={{
                display: 'none',
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                padding: '4px',
              }}
              className="lg-hide-close"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="sidebar-search">
          <form onSubmit={handleSearch} className="sidebar-search-wrap">
            <Search size={14} className="sidebar-search-icon" />
            <input
              type="text"
              className="sidebar-search-input"
              placeholder="Search movies, shows..."
              value={searchVal}
              onChange={e => setSearchVal(e.target.value)}
            />
          </form>
        </div>

        {/* Main Navigation */}
        <nav className="sidebar-nav">
          <div className="nav-section-label">Navigation</div>
          {mainNav.map((item) => (
            <button
              key={item.path}
              className={`nav-item ${location.pathname === item.path.split('?')[0] ? 'active' : ''}`}
              onClick={() => handleNav(item.path)}
            >
              <item.icon size={18} className="nav-item-icon" />
              <span>{item.label}</span>
              {item.badge && <span className="nav-item-badge">{item.badge}</span>}
            </button>
          ))}

          <div className="nav-section-label" style={{ marginTop: '8px' }}>Genres</div>
          {genreNav.map((item) => (
            <button
              key={item.path}
              className={`nav-item`}
              onClick={() => handleNav(item.path)}
            >
              <item.icon size={16} className="nav-item-icon" />
              <span>{item.label}</span>
            </button>
          ))}

          <div className="nav-section-label" style={{ marginTop: '8px' }}>Account</div>
          <button className="nav-item">
            <Settings size={16} className="nav-item-icon" />
            <span>Settings</span>
          </button>
          <button className="nav-item">
            <HelpCircle size={16} className="nav-item-icon" />
            <span>Help & Support</span>
          </button>
        </nav>

        {/* Bottom User */}
        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="user-avatar">CS</div>
            <div className="user-info">
              <div className="user-name">CineStream User</div>
              <div className="user-plan">⭐ Premium Plan</div>
            </div>
            <ChevronRight size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
          </div>
          <button
            className="nav-item"
            style={{ color: 'var(--accent-red)', marginTop: '4px', borderRadius: '8px' }}
          >
            <LogOut size={16} className="nav-item-icon" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}

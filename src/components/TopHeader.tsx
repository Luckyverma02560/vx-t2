// =============================================================================
// TOP HEADER - Sticky header with search, notifications, avatar
// =============================================================================

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Search, Bell, X, Download, Grid3X3, UserRound } from 'lucide-react';

interface TopHeaderProps {
  onMenuOpen: () => void;
  pageTitle: string;
}

export default function TopHeader({ onMenuOpen, pageTitle }: TopHeaderProps) {
  const navigate = useNavigate();
  const [searchVal, setSearchVal] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/browse?q=${encodeURIComponent(searchVal.trim())}`);
    }
  };

  return (
    <header className="top-header">
      <div className="top-header-left">
        <button className="menu-btn" onClick={onMenuOpen} aria-label="Open menu">
          <Menu size={17} />
        </button>
        <span className="breadcrumb-sep">CineStream Pro</span>
        <span className="breadcrumb-sep">/</span>
        <span className="breadcrumb-title">{pageTitle}</span>
      </div>

      <div className="top-header-right">
        {/* Desktop search */}
        <form onSubmit={handleSearch} className="header-search-wrap">
          <Search size={13} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
          <input
            type="text"
            className="header-search-input"
            placeholder="Search..."
            value={searchVal}
            onChange={e => setSearchVal(e.target.value)}
          />
          {searchVal && (
            <button
              type="button"
              onClick={() => setSearchVal('')}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: 'var(--text-muted)', display: 'flex', padding: '2px',
              }}
            >
              <X size={11} />
            </button>
          )}
        </form>

        {/* Notifications */}
        <button className="header-icon-btn" aria-label="Notifications">
          <Bell size={14} />
        </button>
        <button className="header-icon-btn" aria-label="Download app">
          <Download size={14} />
        </button>
        <button className="header-icon-btn" aria-label="Menu grid">
          <Grid3X3 size={14} />
        </button>

        {/* Avatar */}
        <div
          className="header-avatar"
          onClick={() => navigate('/browse')}
          title="Profile"
        >
          <UserRound size={14} />
        </div>
      </div>
    </header>
  );
}

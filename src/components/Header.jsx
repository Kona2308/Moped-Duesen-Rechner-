import React from 'react';

function Header({ activeTab, onTabChange }) {
  return (
    <header className="app-header" role="banner">
      <div className="container header-inner">
        <a href="/" className="logo" aria-label="Moped Düsenrechner - Startseite">
          <span className="logo-icon" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="6" cy="18" r="3"/><circle cx="18" cy="18" r="3"/>
              <path d="M10 18h8M6 18V8a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v10"/>
              <path d="M14 10V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4"/>
            </svg>
          </span>
          <span className="logo-text">Moped Düsenrechner</span>
        </a>
        <nav className="header-nav" aria-label="Hauptnavigation">
          <button className={`nav-btn ${activeTab === 'calculator' ? 'active' : ''}`} onClick={() => onTabChange('calculator')} aria-current={activeTab === 'calculator' ? 'page' : undefined}>Rechner</button>
          <button className={`nav-btn ${activeTab === 'database' ? 'active' : ''}`} onClick={() => onTabChange('database')} aria-current={activeTab === 'database' ? 'page' : undefined}>Datenbank</button>
          <button className={`nav-btn ${activeTab === 'info' ? 'active' : ''}`} onClick={() => onTabChange('info')} aria-current={activeTab === 'info' ? 'page' : undefined}>Wissen</button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
import React from 'react';

function Header({ activeTab, onTabChange }) {
  return (
    <header className="header" role="banner">
      <div className="header-inner">
        <a href="/" className="logo" aria-label="Moped Bedüsungsrechner - Startseite">
          <span className="logo-icon" aria-hidden="true">🛵</span>
          <span className="logo-text">Moped Düsenrechner</span>
        </a>
        <nav className="header-nav" aria-label="Hauptnavigation">
          <button
            className={`nav-link ${activeTab === 'calculator' ? 'active' : ''}`}
            onClick={() => onTabChange('calculator')}
            aria-current={activeTab === 'calculator' ? 'page' : undefined}
          >
            Rechner
          </button>
          <button
            className={`nav-link ${activeTab === 'database' ? 'active' : ''}`}
            onClick={() => onTabChange('database')}
            aria-current={activeTab === 'database' ? 'page' : undefined}
          >
            Datenbank
          </button>
          <button
            className={`nav-link ${activeTab === 'info' ? 'active' : ''}`}
            onClick={() => onTabChange('info')}
            aria-current={activeTab === 'info' ? 'page' : undefined}
          >
            Wissen
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
import React, { useState, useEffect } from 'react';

function Header({ activeTab, onTabChange }) {
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState('auto');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved) setTheme(saved);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : theme === 'light' ? 'auto' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme === 'auto' ? '' : newTheme);
  };

  return (
    <header className={`app-header ${scrolled ? 'scrolled' : ''}`} role="banner">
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
          <button className={`nav-btn ${activeTab === 'calculator' ? 'active' : ''}`} onClick={() => onTabChange('calculator')} aria-current={activeTab === 'calculator' ? 'page' : undefined}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style={{marginRight:'var(--space-2)'}}><circle cx="12" cy="12" r="3"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
            Rechner
          </button>
          <button className={`nav-btn ${activeTab === 'database' ? 'active' : ''}`} onClick={() => onTabChange('database')} aria-current={activeTab === 'database' ? 'page' : undefined}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style={{marginRight:'var(--space-2)'}}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
            Datenbank
          </button>
          <button className={`nav-btn ${activeTab === 'info' ? 'active' : ''}`} onClick={() => onTabChange('info')} aria-current={activeTab === 'info' ? 'page' : undefined}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style={{marginRight:'var(--space-2)'}}><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
            Wissen
          </button>
        </nav>

        <div className="header-actions">
          <button className="btn btn-ghost btn-icon" onClick={toggleTheme} aria-label={`Theme: ${theme}. Klick zum Wechseln.`} title={`Theme: ${theme}`}>
            {theme === 'dark' ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
            ) : theme === 'light' ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
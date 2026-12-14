import React from 'react';

function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="app-footer" role="contentinfo">
      <div className="footer-inner">
        <div className="footer-links">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="footer-link">GitHub</a>
          <a href="#" className="footer-link">Datenschutz</a>
          <a href="#" className="footer-link">Impressum</a>
          <a href="#" className="footer-link">Mitwirken</a>
        </div>
        <p className="footer-copyright">
          © {currentYear} Moped Düsenrechner • Open Source •
          <br />
          <strong>WICHTIG:</strong> Alle Werte sind Erfahrungswerte &amp; Startpunkte.
          Immer nach Kerzenbild feinjustieren! Keine Haftung für Motorschäden.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
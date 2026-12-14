import React from 'react';

function LoadingOverlay() {
  return (
    <div className="loading-overlay" role="status" aria-live="polite" aria-label="Berechnung läuft">
      <div className="spinner" aria-hidden="true"></div>
      <p className="loading-text">Berechne optimale Bedüsung…</p>
      <p style={{fontSize:'var(--text-xs)',color:'var(--text-quaternary)',marginTop:'var(--space-2)'}}>Physik + Erfahrung = Perfekte Düse</p>
    </div>
  );
}

export default LoadingOverlay;
import React from 'react';

function LoadingOverlay() {
  return (
    <div className="loading-overlay" role="status" aria-live="polite" aria-label="Berechnung läuft">
      <div className="spinner" aria-hidden="true"></div>
      <p className="loading-text">Berechne optimale Bedüsung...</p>
    </div>
  );
}

export default LoadingOverlay;
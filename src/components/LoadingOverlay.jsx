import React from 'react';

function LoadingOverlay() {
  return (
    <div className="loading-overlay" role="status" aria-live="polite" aria-label="Berechnung läuft">
      <div className="spinner" aria-hidden="true"></div>
    </div>
  );
}

export default LoadingOverlay;
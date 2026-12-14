import React, { useState, useMemo } from 'react';
import { brands } from '../data/mopedDatabase';

function ModelDatabase({ models, brands: brandList, onSelect, selectedModel }) {
  const [search, setSearch] = useState('');
  const [brandFilter, setBrandFilter] = useState('');
  const [ccmFilter, setCcmFilter] = useState('');
  const [sortBy, setSortBy] = useState('brand');

  const filteredModels = useMemo(() => {
    return models
      .filter(model => {
        const matchesSearch = model.brand.toLowerCase().includes(search.toLowerCase()) ||
          model.model.toLowerCase().includes(search.toLowerCase()) ||
          model.engine.toLowerCase().includes(search.toLowerCase()) ||
          model.carburetor.toLowerCase().includes(search.toLowerCase());
        const matchesBrand = !brandFilter || model.brand === brandFilter;
        const matchesCcm = !ccmFilter || model.ccm === parseInt(ccmFilter);
        return matchesSearch && matchesBrand && matchesCcm;
      })
      .sort((a, b) => {
        if (sortBy === 'brand') return a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model);
        if (sortBy === 'ccm') return a.ccm - b.ccm || a.brand.localeCompare(b.brand);
        if (sortBy === 'kw') return b.kw - a.kw;
        if (sortBy === 'carb') return a.carbSize - b.carbSize;
        return 0;
      });
  }, [models, search, brandFilter, ccmFilter, sortBy]);

  const ccms = useMemo(() => [...new Set(models.map(m => m.ccm))].sort((a, b) => a - b), [models]);

  return (
    <section className="section" aria-labelledby="database-heading">
      <header className="section-header">
        <h2 className="section-title" id="database-heading">
          <span className="section-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
          </span>
          Modell-Datenbank
        </h2>
        <span className="badge badge-neutral">{filteredModels.length} von {models.length} Modellen</span>
      </header>

      <div className="card" style={{marginBottom:'2.5rem'}}>
        <div className="card-body" style={{padding:'1.25rem'}}>
          <div className="grid grid-cols-4 gap-4" style={{alignItems:'flex-end'}}>
            <div className="form-field">
              <label htmlFor="db-search" className="form-label">Suche</label>
              <input id="db-search" type="text" className="form-input" placeholder="Marke, Modell, Motor, Vergaser..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <div className="form-field">
              <label htmlFor="db-brand" className="form-label">Marke</label>
              <select id="db-brand" className="form-select" value={brandFilter} onChange={e => setBrandFilter(e.target.value)}>
                <option value="">Alle Marken</option>
                {brandList.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="db-ccm" className="form-label">Hubraum</label>
              <select id="db-ccm" className="form-select" value={ccmFilter} onChange={e => setCcmFilter(e.target.value)}>
                <option value="">Alle</option>
                {ccms.map(c => <option key={c} value={c}>{c} ccm</option>)}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="db-sort" className="form-label">Sortierung</label>
              <select id="db-sort" className="form-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
                <option value="brand">Marke / Modell</option>
                <option value="ccm">Hubraum</option>
                <option value="kw">Leistung (kW)</option>
                <option value="carb">Vergasergröße</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="model-table-container">
        <table className="model-table" role="grid">
          <thead>
            <tr>
              <th scope="col">Marke</th>
              <th scope="col">Modell</th>
              <th scope="col">Jahre</th>
              <th scope="col">Motor</th>
              <th scope="col">ccm</th>
              <th scope="col">kW/PS</th>
              <th scope="col">Vergaser</th>
              <th scope="col">Serie HD/ND</th>
              <th scope="col">Aktion</th>
            </tr>
          </thead>
          <tbody>
            {filteredModels.map(model => (
              <tr key={model.id} onClick={() => onSelect(model)} style={{cursor:'pointer'}} className={selectedModel?.id === model.id ? 'selected' : ''}>
                <td className="brand-cell">
                  <span className={`brand-badge badge badge-brand`}>{model.brand}</span>
                </td>
                <td style={{fontWeight:'600'}}>{model.model}</td>
                <td>{model.yearRange}</td>
                <td>{model.engine}</td>
                <td><span className="mono">{model.ccm}</span></td>
                <td>{model.kw} / {model.hp}</td>
                <td className="mono" style={{fontSize:'0.6875rem'}}>{model.carburetor}</td>
                <td className="mono">{model.stockMainJet} / {model.stockIdleJet}</td>
                <td>
                  <button
                    className={`btn ${selectedModel?.id === model.id ? 'btn-primary btn-sm' : 'btn-secondary btn-sm'}`}
                    onClick={e => { e.stopPropagation(); onSelect(model); }}
                  >
                    {selectedModel?.id === model.id ? '✓ Geladen' : 'Laden'}
                  </button>
                </td>
              </tr>
            ))}
            {filteredModels.length === 0 && (
              <tr>
                <td colSpan={9} style={{textAlign:'center',padding:'3rem',color:'var(--text-tertiary)'}}>
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style={{marginBottom:'0.75rem',opacity:0.5}}><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
                  <p>Keine Modelle gefunden. Versuche andere Filter.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {selectedModel && (
        <div className="model-detail">
          <header className="model-detail-header">
            <h3 className="model-detail-title">{selectedModel.brand} {selectedModel.model}</h3>
            <span className="model-detail-meta">({selectedModel.yearRange})</span>
            <span className="badge badge-brand" style={{marginLeft:'auto'}}>{selectedModel.engine}</span>
          </header>
          <div className="model-detail-grid">
            <div className="model-detail-item"><span className="model-detail-label">Hubraum</span><span className="model-detail-value">{selectedModel.ccm}ccm {selectedModel.stroke}</span></div>
            <div className="model-detail-item"><span className="model-detail-label">Leistung</span><span className="model-detail-value">{selectedModel.kw} kW / {selectedModel.hp} PS</span></div>
            <div className="model-detail-item"><span className="model-detail-label">Vergaser</span><span className="model-detail-value">{selectedModel.carburetor} ({selectedModel.carbSize}mm)</span></div>
            <div className="model-detail-item"><span className="model-detail-label">Serie HD</span><span className="model-detail-value">{selectedModel.stockMainJet}</span></div>
            <div className="model-detail-item"><span className="model-detail-label">Serie ND</span><span className="model-detail-value">{selectedModel.stockIdleJet}</span></div>
            <div className="model-detail-item"><span className="model-detail-label">Nadel</span><span className="model-detail-value">Position {selectedModel.needleClip}</span></div>
            <div className="model-detail-item"><span className="model-detail-label">Luftfilter</span><span className="model-detail-value">{selectedModel.airFilter}</span></div>
            <div className="model-detail-item"><span className="model-detail-label">Auspuff</span><span className="model-detail-value">{selectedModel.exhaust}</span></div>
          </div>
          {selectedModel.notes && (
            <div className="model-detail-notes">
              <strong>💡 Hinweis:</strong> {selectedModel.notes}
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export default ModelDatabase;
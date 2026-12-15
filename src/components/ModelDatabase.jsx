import React, { useState, useMemo } from 'react';
import { brands } from '../data/mopedDatabase';

function formatSetupName(setup) {
  const parts = [];
  let current = '';
  for (let i = 0; i < setup.length; i++) {
    const char = setup[i];
    const isUpper = char === char.toUpperCase() && char !== char.toLowerCase();
    if (isUpper && i > 0) {
      parts.push(current);
      current = char;
    } else {
      current += char;
    }
  }
  parts.push(current);
  return parts.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
}

function ModelDatabase({ models, brands: brandList, onSelect, selectedModel }) {
  const [search, setSearch] = useState('');
  const [brandFilter, setBrandFilter] = useState('');
  const [ccmFilter, setCcmFilter] = useState('');
  const [engineFilter, setEngineFilter] = useState('');
  const [sortBy, setSortBy] = useState('brand');
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'cards'

  const filteredModels = useMemo(() => {
    return models
      .filter(model => {
        const matchesSearch = model.brand.toLowerCase().includes(search.toLowerCase()) ||
          model.model.toLowerCase().includes(search.toLowerCase()) ||
          model.engine.toLowerCase().includes(search.toLowerCase()) ||
          model.carburetor.toLowerCase().includes(search.toLowerCase());
        const matchesBrand = !brandFilter || model.brand === brandFilter;
        const matchesCcm = !ccmFilter || model.ccm === parseInt(ccmFilter);
        const matchesEngine = !engineFilter || model.stroke === engineFilter;
        return matchesSearch && matchesBrand && matchesCcm && matchesEngine;
      })
      .sort((a, b) => {
        if (sortBy === 'brand') return a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model);
        if (sortBy === 'ccm') return a.ccm - b.ccm || a.brand.localeCompare(b.brand);
        if (sortBy === 'kw') return b.kw - a.kw;
        if (sortBy === 'carb') return a.carbSize - b.carbSize;
        if (sortBy === 'year') return {
          'Modern (2000+)': 0,
          'Klassiker (1970-1999)': 1,
          'Vintage (vor 1970)': 2
        }[a.yearRange.includes('20') || a.yearRange.includes('201') || a.yearRange.includes('202') ? 'Modern (2000+)' :
          a.yearRange.includes('19') ? 'Klassiker (1970-1999)' : 'Vintage (vor 1970)'] -
        {
          'Modern (2000+)': 0,
          'Klassiker (1970-1999)': 1,
          'Vintage (vor 1970)': 2
        }[b.yearRange.includes('20') || b.yearRange.includes('201') || b.yearRange.includes('202') ? 'Modern (2000+)' :
          b.yearRange.includes('19') ? 'Klassiker (1970-1999)' : 'Vintage (vor 1970)'];
        return 0;
      });
  }, [models, search, brandFilter, ccmFilter, engineFilter, sortBy]);

  const ccms = useMemo(() => [...new Set(models.map(m => m.ccm))].sort((a, b) => a - b), [models]);
  const engines = useMemo(() => [...new Set(models.map(m => m.stroke))].sort(), [models]);

  // Group models by era for better display
  const groupedModels = useMemo(() => {
    const groups = {
      'Modern (2000+)': [],
      'Klassiker (1970-1999)': [],
      'Vintage (vor 1970)': []
    };
    filteredModels.forEach(model => {
      const yearMatch = model.yearRange.match(new RegExp('(\\d{4})'));
      const year = yearMatch ? parseInt(yearMatch[1]) : 0;
      if (year >= 2000) groups['Modern (2000+)'].push(model);
      else if (year >= 1970) groups['Klassiker (1970-1999)'].push(model);
      else groups['Vintage (vor 1970)'].push(model);
    });
    return groups;
  }, [filteredModels]);

  return (
    <section className="section" aria-labelledby="database-heading">
      <header className="section-header">
        <h2 className="section-title" id="database-heading">
          <span className="section-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
          </span>
          Modell-Datenbank
        </h2>
        <div className="inline-stack" style={{gap:'var(--space-2)'}}>
          <span className="badge badge-info" style={{fontSize:'var(--text-2xs)'}}>{filteredModels.length} von {models.length} Modellen</span>
          <span className="badge badge-neutral" style={{fontSize:'var(--text-2xs)'}}>{brands.length} Marken</span>
        </div>
      </header>

      {/* Filters */}
      <div className="card card-glass" style={{marginBottom:'var(--space-6)'}}>
        <div className="card-body" style={{padding:'var(--space-4)'}}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4" style={{alignItems:'flex-end'}}>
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
              <label htmlFor="db-engine" className="form-label">Motor</label>
              <select id="db-engine" className="form-select" value={engineFilter} onChange={e => setEngineFilter(e.target.value)}>
                <option value="">Alle</option>
                {engines.map(e => <option key={e} value={e}>{e === '2T' ? '2-Takt' : '4-Takt'}</option>)}
              </select>
            </div>
            <div className="form-field" style={{gridColumn:'span 2'}}>
              <label htmlFor="db-sort" className="form-label">Sortierung</label>
              <select id="db-sort" className="form-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
                <option value="brand">Marke / Modell</option>
                <option value="ccm">Hubraum</option>
                <option value="kw">Leistung (kW)</option>
                <option value="carb">Vergasergröße</option>
                <option value="year">Baujahr</option>
              </select>
            </div>
            <div className="form-field" style={{gridColumn:'span 2'}}>
              <label htmlFor="db-view" className="form-label">Ansicht</label>
              <select id="db-view" className="form-select" value={viewMode} onChange={e => setViewMode(e.target.value)}>
                <option value="table">Tabelle</option>
                <option value="cards">Karten</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Table View */}
      {viewMode === 'table' && (
        <div className="model-table-container stagger-enter">
          <table className="model-table" role="grid">
            <thead>
              <tr>
                <th scope="col">Marke</th>
                <th scope="col">Modell</th>
                <th scope="col">Jahre</th>
                <th scope="col">Motor</th>
                <th scope="col">ccm</th>
                <th scope="col">kW/PS</th>
                <th scope="col">Takt</th>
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
                  <td><span className={`badge ${model.stroke === '2T' ? 'badge-info' : 'badge-warning'}`} style={{fontSize:'var(--text-2xs)',textTransform:'none'}}>{model.stroke}</span></td>
                  <td className="mono" style={{fontSize:'var(--text-xs)'}}>{model.carburetor}</td>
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
                  <td colSpan={10} style={{textAlign:'center',padding:'var(--space-12)',color:'var(--text-tertiary)'}}>
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style={{marginBottom:'var(--space-3)',opacity:0.5}}><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
                    <p>Keine Modelle gefunden. Versuche andere Filter.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Card View */}
      {viewMode === 'cards' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 stagger-enter" style={{gap:'var(--space-4)'}}>
          {filteredModels.map(model => (
            <article key={model.id} className={`card card-interactive ${selectedModel?.id === model.id ? 'selected' : ''}`} onClick={() => onSelect(model)}>
              <div className="card-body">
                <div className="card-header" style={{paddingBottom:'var(--space-3)'}}>
                  <div className="inline-stack" style={{justifyContent:'space-between',alignItems:'flex-start'}}>
                    <div>
                      <div className="inline-stack" style={{gap:'var(--space-2)',marginBottom:'var(--space-1)'}}>
                        <span className="brand-badge badge badge-brand">{model.brand}</span>
                        <span className={`badge ${model.stroke === '2T' ? 'badge-info' : 'badge-warning'}`} style={{fontSize:'var(--text-2xs)',textTransform:'none'}}>{model.stroke}</span>
                      </div>
                      <h3 style={{fontSize:'var(--text-lg)',fontWeight:'var(--font-semibold)'}}>{model.model}</h3>
                      <p style={{fontSize:'var(--text-sm)',color:'var(--text-tertiary)'}}>{model.yearRange} • {model.engine}</p>
                    </div>
                    {selectedModel?.id === model.id && <span className="badge badge-success" style={{fontSize:'var(--text-2xs)'}}>✓ Geladen</span>}
                  </div>
                </div>
                <div style={{display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:'var(--space-3)'}}>
                  <div><span style={{fontSize:'var(--text-2xs)',color:'var(--text-tertiary)',textTransform:'uppercase'}}>Hubraum</span><br/><span className="mono" style={{fontSize:'var(--text-lg)'}}>{model.ccm} ccm</span></div>
                  <div><span style={{fontSize:'var(--text-2xs)',color:'var(--text-tertiary)',textTransform:'uppercase'}}>Leistung</span><br/><span style={{fontSize:'var(--text-lg)',fontWeight:'600'}}>{model.kw} kW / {model.hp} PS</span></div>
                  <div><span style={{fontSize:'var(--text-2xs)',color:'var(--text-tertiary)',textTransform:'uppercase'}}>Vergaser</span><br/><span className="mono" style={{fontSize:'var(--text-sm)'}}>{model.carburetor}</span></div>
                  <div><span style={{fontSize:'var(--text-2xs)',color:'var(--text-tertiary)',textTransform:'uppercase'}}>Serie HD/ND</span><br/><span className="mono" style={{fontSize:'var(--text-lg)'}}>{model.stockMainJet} / {model.stockIdleJet}</span></div>
                </div>
                {model.notes && (
                  <p style={{marginTop:'var(--space-3)',fontSize:'var(--text-sm)',color:'var(--text-secondary)',fontStyle:'italic',borderTop:'1px solid var(--border-subtle)',paddingTop:'var(--space-3)'}}>
                    <strong>TIP:</strong> {model.notes}
                  </p>
                )}
              </div>
            </article>
          ))}
          {filteredModels.length === 0 && (
            <div className="card" style={{gridColumn:'1/-1',textAlign:'center',padding:'var(--space-12)',color:'var(--text-tertiary)'}}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style={{marginBottom:'var(--space-3)',opacity:0.5}}><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
              <p>Keine Modelle gefunden. Versuche andere Filter.</p>
            </div>
          )}
        </div>
      )}

      {/* Selected Model Detail */}
      {selectedModel && (
        <div className="model-detail stagger-enter" style={{animationDelay:'var(--stagger-2)'}}>
          <header className="model-detail-header">
            <div>
              <h3 className="model-detail-title">{selectedModel.brand} {selectedModel.model}</h3>
              <span className="model-detail-meta">({selectedModel.yearRange})</span>
            </div>
            <div className="inline-stack" style={{gap:'var(--space-2)'}}>
              <span className={`badge ${selectedModel.stroke === '2T' ? 'badge-info' : 'badge-warning'}`} style={{fontSize:'var(--text-xs)',textTransform:'none'}}>{selectedModel.stroke}</span>
              <span className="badge badge-brand">{selectedModel.engine}</span>
            </div>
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
              <strong>TIP:</strong> {selectedModel.notes}
            </div>
          )}
          {selectedModel.recommendedJets && (
            <details className="card accordion" style={{marginTop:'var(--space-4)'}}>
              <summary>
                <span>Empfohlene Düsen für verschiedene Setups</span>
              </summary>
              <div className="grid grid-cols-2 gap-4" style={{marginTop:'var(--space-4)',fontSize:'var(--text-sm)'}}>
                {Object.entries(selectedModel.recommendedJets).map(([setup, jets]) => {
                  const formattedSetup = formatSetupName(setup);
                  return (
                    <div key={setup} style={{padding:'var(--space-3)',background:'var(--bg-surface-hover)',borderRadius:'var(--radius-lg)'}}>
                      <div style={{fontWeight: 600, textTransform: 'capitalize', marginBottom: 'var(--space-2)'}}>{formattedSetup}</div>
                      <div className="mono">HD {jets.main} / ND {jets.idle} / Nadel {jets.needle}</div>
                    </div>
                  );
                })}
              </div>
            </details>
          )}
        </div>
      )}
    </section>
  );
}

export default ModelDatabase;
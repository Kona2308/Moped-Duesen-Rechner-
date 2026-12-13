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

  const getBadgeClass = (brand) => {
    const b = brand.toLowerCase().replace('ü', 'u').replace('ö', 'o').replace('ä', 'a');
    return `badge-${b}` || 'badge-other';
  };

  return (
    <div className="card">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem', alignItems: 'flex-end' }}>
        <div className="form-group" style={{ minWidth: '250px', flex: 1 }}>
          <label htmlFor="db-search" className="form-label">🔍 Suche</label>
          <input
            id="db-search"
            type="text"
            className="form-input"
            placeholder="Marke, Modell, Motor, Vergaser..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="form-group" style={{ minWidth: '180px' }}>
          <label htmlFor="db-brand" className="form-label">Marke</label>
          <select
            id="db-brand"
            className="form-select"
            value={brandFilter}
            onChange={e => setBrandFilter(e.target.value)}
          >
            <option value="">Alle Marken</option>
            {brandList.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>

        <div className="form-group" style={{ minWidth: '120px' }}>
          <label htmlFor="db-ccm" className="form-label">Hubraum</label>
          <select
            id="db-ccm"
            className="form-select"
            value={ccmFilter}
            onChange={e => setCcmFilter(e.target.value)}
          >
            <option value="">Alle</option>
            {ccms.map(c => <option key={c} value={c}>{c} ccm</option>)}
          </select>
        </div>

        <div className="form-group" style={{ minWidth: '160px' }}>
          <label htmlFor="db-sort" className="form-label">Sortierung</label>
          <select
            id="db-sort"
            className="form-select"
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
          >
            <option value="brand">Marke / Modell</option>
            <option value="ccm">Hubraum</option>
            <option value="kw">Leistung (kW)</option>
            <option value="carb">Vergasergröße</option>
          </select>
        </div>

        <div style={{ marginLeft: 'auto', fontSize: '0.8125rem', color: 'var(--text-dim)' }}>
          {filteredModels.length} von {models.length} Modellen
        </div>
      </div>

      <div className="table-container">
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
              <tr key={model.id} style={{ cursor: 'pointer' }} onClick={() => onSelect(model)}>
                <td>
                  <span className={`brand-badge ${getBadgeClass(model.brand)}`}>
                    {model.brand}
                  </span>
                </td>
                <td style={{ fontWeight: 500 }}>{model.model}</td>
                <td>{model.yearRange}</td>
                <td>{model.engine}</td>
                <td>{model.ccm}</td>
                <td>{model.kw} / {model.hp}</td>
                <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem' }}>{model.carburetor}</td>
                <td style={{ fontFamily: 'var(--font-mono)' }}>
                  {model.stockMainJet} / {model.stockIdleJet}
                </td>
                <td>
                  <button
                    className={`btn btn-sm ${selectedModel?.id === model.id ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={e => { e.stopPropagation(); onSelect(model); }}
                  >
                    {selectedModel?.id === model.id ? '✓ Geladen' : 'Laden'}
                  </button>
                </td>
              </tr>
            ))}
            {filteredModels.length === 0 && (
              <tr>
                <td colSpan={9} style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-dim)' }}>
                  Keine Modelle gefunden. Versuche andere Filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {selectedModel && (
        <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'var(--bg)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
          <h4 style={{ marginBottom: '0.75rem', color: 'var(--accent)' }}>
            Ausgewählt: {selectedModel.brand} {selectedModel.model} ({selectedModel.yearRange})
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.5rem', fontSize: '0.875rem' }}>
            <div><strong>Motor:</strong> {selectedModel.engine}</div>
            <div><strong>Hubraum:</strong> {selectedModel.ccm}ccm {selectedModel.stroke}</div>
            <div><strong>Leistung:</strong> {selectedModel.kw} kW / {selectedModel.hp} PS</div>
            <div><strong>Vergaser:</strong> {selectedModel.carburetor} ({selectedModel.carbSize}mm)</div>
            <div><strong>Serie HD:</strong> {selectedModel.stockMainJet}</div>
            <div><strong>Serie ND:</strong> {selectedModel.stockIdleJet}</div>
            <div><strong>Nadel:</strong> Position {selectedModel.needleClip}</div>
            <div><strong>Luftfilter:</strong> {selectedModel.airFilter}</div>
            <div><strong>Auspuff:</strong> {selectedModel.exhaust}</div>
          </div>
          {selectedModel.notes && (
            <p style={{ marginTop: '0.75rem', fontSize: '0.8125rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
              💡 {selectedModel.notes}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default ModelDatabase;
import React, { useState, useEffect, useCallback } from 'react';
import { mopedDatabase, brands, carburetorTypes, airFilterTypes, exhaustTypes, needlePositions, displacementOptions, strokeOptions } from './data/mopedDatabase';
import { getFullJettingRecommendation, validateParams } from './utils/calculations';
import Header from './components/Header';
import InputForm from './components/InputForm';
import ResultsPanel from './components/ResultsPanel';
import ModelDatabase from './components/ModelDatabase';
import InfoTabs from './components/InfoTabs';
import Footer from './components/Footer';
import LoadingOverlay from './components/LoadingOverlay';

function App() {
  const [activeTab, setActiveTab] = useState('calculator');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [errors, setErrors] = useState([]);
  const [selectedModel, setSelectedModel] = useState(null);
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    year: '',
    ccm: 50,
    stroke: '2T',
    engineType: '2T',
    kw: 2.9,
    hp: 4,
    carbType: 'Dellorto PHBG 19 BS (19mm)',
    carbSize: 19,
    stockMainJet: '',
    stockIdleJet: '',
    needleClip: 3,
    airFilter: 'original',
    exhaust: 'original',
    altitude: 0,
    temperature: 20,
    humidity: 50,
    modifications: '',
  });

  const handleModelSelect = useCallback((model) => {
    setSelectedModel(model);
    setFormData(prev => ({
      ...prev,
      brand: model.brand,
      model: model.model,
      year: model.yearRange,
      ccm: model.ccm,
      stroke: model.stroke,
      engineType: model.stroke,
      kw: model.kw,
      hp: model.hp,
      carbType: model.carburetor,
      carbSize: model.carbSize,
      stockMainJet: model.stockMainJet,
      stockIdleJet: model.stockIdleJet,
      needleClip: model.needleClip,
      airFilter: 'original',
      exhaust: 'original',
    }));
    setActiveTab('calculator');
  }, []);

  const handleCalculate = useCallback(async () => {
    setErrors([]);
    const validation = validateParams(formData);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setIsLoading(true);
    await new Promise(r => setTimeout(r, 300));
    const recommendation = getFullJettingRecommendation(formData);
    setResults(recommendation);
    setIsLoading(false);
  }, [formData]);

  const handleInputChange = useCallback((field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Auto-update HP from kW
    if (field === 'kw' && typeof value === 'number') {
      setFormData(prev => ({ ...prev, hp: Math.round(value * 1.36 * 10) / 10 }));
    }
    if (field === 'hp' && typeof value === 'number') {
      setFormData(prev => ({ ...prev, kw: Math.round(value / 1.36 * 10) / 10 }));
    }
  }, []);

  const handleReset = useCallback(() => {
    setFormData({
      brand: '',
      model: '',
      year: '',
      ccm: 50,
      stroke: '2T',
      engineType: '2T',
      kw: 2.9,
      hp: 4,
      carbType: 'Dellorto PHBG 19 BS (19mm)',
      carbSize: 19,
      stockMainJet: '',
      stockIdleJet: '',
      needleClip: 3,
      airFilter: 'original',
      exhaust: 'original',
      altitude: 0,
      temperature: 20,
      humidity: 50,
      modifications: '',
    });
    setSelectedModel(null);
    setResults(null);
    setErrors([]);
  }, []);

  // Auto-extract carbSize from carbType
  useEffect(() => {
    const match = formData.carbType.match(/\((\d+(?:\.\d+)?)mm\)/);
    if (match) {
      setFormData(prev => ({ ...prev, carbSize: parseFloat(match[1]) }));
    }
  }, [formData.carbType]);

  return (
    <div className="app">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="main-content">
        <div className="page-header">
          <h1 className="page-title">Moped Düsenrechner</h1>
          <p className="page-subtitle">Berechne die perfekte Bedüsung für dein Moped — basierend auf Physik, Erfahrung &amp; deiner Setup-Konfiguration</p>
        </div>

        {errors.length > 0 && (
          <div className="alert alert-error stagger-enter" role="alert">
            <span className="alert-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg></span>
            <div className="alert-content">
              <div className="alert-title">Eingabefehler</div>
              <ul style={{ marginTop: 'var(--space-2)', paddingLeft: 'var(--space-5)' }}>
                {errors.map((e, i) => <li key={i}>{e}</li>)}
              </ul>
            </div>
          </div>
        )}

        {selectedModel && (
          <div className="alert alert-info stagger-enter" role="note">
            <span className="alert-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg></span>
            <div className="alert-content">
              <div className="alert-title">Modell geladen: {selectedModel.brand} {selectedModel.model}</div>
              <div>{selectedModel.yearRange} • {selectedModel.engine} • {selectedModel.ccm}ccm {selectedModel.stroke} • {selectedModel.kw}kW/{selectedModel.hp}PS • {selectedModel.carburetor}</div>
              <div style={{ marginTop: 'var(--space-2)', fontSize: 'var(--text-sm)' }}>Serie: HD {selectedModel.stockMainJet} • ND {selectedModel.stockIdleJet} • Nadel {selectedModel.needleClip}</div>
            </div>
          </div>
        )}

        <div className="tabs" role="tablist">
          <button role="tab" className={`tab-btn ${activeTab === 'calculator' ? 'active' : ''}`} onClick={() => setActiveTab('calculator')} aria-selected={activeTab === 'calculator'}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style={{marginRight: 'var(--space-2)'}}><circle cx="12" cy="12" r="3"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
            Rechner
          </button>
          <button role="tab" className={`tab-btn ${activeTab === 'database' ? 'active' : ''}`} onClick={() => setActiveTab('database')} aria-selected={activeTab === 'database'}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style={{marginRight: 'var(--space-2)'}}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
            Datenbank
          </button>
          <button role="tab" className={`tab-btn ${activeTab === 'info' ? 'active' : ''}`} onClick={() => setActiveTab('info')} aria-selected={activeTab === 'info'}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style={{marginRight: 'var(--space-2)'}}><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
            Wissen
          </button>
        </div>

        <div role="tabpanel" hidden={activeTab !== 'calculator'} className="tab-panel" style={{display: activeTab === 'calculator' ? 'block' : 'none'}}>
          <InputForm
            formData={formData}
            onChange={handleInputChange}
            onCalculate={handleCalculate}
            onReset={handleReset}
            isLoading={isLoading}
            carburetorTypes={carburetorTypes}
            airFilterTypes={airFilterTypes}
            exhaustTypes={exhaustTypes}
            needlePositions={needlePositions}
            displacementOptions={displacementOptions}
            strokeOptions={strokeOptions}
          />
          {results && (
            <ResultsPanel
              results={results}
              formData={formData}
              selectedModel={selectedModel}
            />
          )}
        </div>

        <div role="tabpanel" hidden={activeTab !== 'database'} className="tab-panel" style={{display: activeTab === 'database' ? 'block' : 'none'}}>
          <ModelDatabase
            models={mopedDatabase}
            brands={brands}
            onSelect={handleModelSelect}
            selectedModel={selectedModel}
          />
        </div>

        <div role="tabpanel" hidden={activeTab !== 'info'} className="tab-panel" style={{display: activeTab === 'info' ? 'block' : 'none'}}>
          <InfoTabs />
        </div>
      </main>
      <Footer />
      {isLoading && <LoadingOverlay />}
    </div>
  );
}

export default App;
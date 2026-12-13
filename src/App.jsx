import React, { useState, useEffect, useCallback } from 'react';
import { mopedDatabase, brands, carburetorTypes, airFilterTypes, exhaustTypes, needlePositions } from './data/mopedDatabase';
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
    // Motor
    brand: '',
    model: '',
    year: '',
    ccm: 50,
    stroke: '2T',
    kw: 1.5,
    hp: 2,
    // Vergaser
    carbType: 'Bing 1/12/111 (12mm)',
    carbSize: 12,
    stockMainJet: '',
    stockIdleJet: '',
    needleClip: 2,
    // Setup
    airFilter: 'original',
    exhaust: 'original',
    // Umgebung
    altitude: 0,
    temperature: 20,
    humidity: 50,
    // Zusatz
    modifications: '',
  });

  // Modell-Auswahl lädt Daten in Formular
  const handleModelSelect = useCallback((model) => {
    setSelectedModel(model);
    setFormData(prev => ({
      ...prev,
      brand: model.brand,
      model: model.model,
      year: model.yearRange,
      ccm: model.ccm,
      stroke: model.stroke,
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

  // Berechnung durchführen
  const handleCalculate = useCallback(async () => {
    setErrors([]);
    const validation = validateParams(formData);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setIsLoading(true);
    // Kleiner Delay für UX
    await new Promise(r => setTimeout(r, 300));

    const recommendation = getFullJettingRecommendation(formData);
    setResults(recommendation);
    setIsLoading(false);
  }, [formData]);

  // Formular-Änderungen
  const handleInputChange = useCallback((field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Live-Berechnung bei Änderungen (optional, hier deaktiviert für Performance)
  }, []);

  // Zurücksetzen
  const handleReset = useCallback(() => {
    setFormData({
      brand: '',
      model: '',
      year: '',
      ccm: 50,
      stroke: '2T',
      kw: 1.5,
      hp: 2,
      carbType: 'Bing 1/12/111 (12mm)',
      carbSize: 12,
      stockMainJet: '',
      stockIdleJet: '',
      needleClip: 2,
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

  // Vergasergröße aus Typ extrahieren
  useEffect(() => {
    const match = formData.carbType.match(/\((\d+)mm\)/);
    if (match) {
      setFormData(prev => ({ ...prev, carbSize: parseInt(match[1]) }));
    }
  }, [formData.carbType]);

  return (
    <div className="app">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="main-content">
        {errors.length > 0 && (
          <div className="notice notice-error" role="alert">
            <span className="notice-icon">⚠</span>
            <div className="notice-content">
              <div className="notice-title">Eingabefehler</div>
              <ul style={{ marginTop: '0.5rem', paddingLeft: '1.25rem' }}>
                {errors.map((e, i) => <li key={i}>{e}</li>)}
              </ul>
            </div>
          </div>
        )}

        {selectedModel && (
          <div className="notice notice-info" role="note">
            <span className="notice-icon">ℹ</span>
            <div className="notice-content">
              <div className="notice-title">Modell geladen: {selectedModel.brand} {selectedModel.model}</div>
              <div>Baujahr: {selectedModel.yearRange} • Motor: {selectedModel.engine} • {selectedModel.ccm}ccm {selectedModel.stroke} • {selectedModel.kw}kW/{selectedModel.hp}PS • Vergaser: {selectedModel.carburetor}</div>
              <div style={{ marginTop: '0.5rem', fontSize: '0.8125rem' }}>
                Serie: HD {selectedModel.stockMainJet} • ND {selectedModel.stockIdleJet} • Nadel {selectedModel.needleClip}
              </div>
            </div>
          </div>
        )}

        <div className="tabs" role="tablist">
          <button
            role="tab"
            className={`tab-btn ${activeTab === 'calculator' ? 'active' : ''}`}
            onClick={() => setActiveTab('calculator')}
            aria-selected={activeTab === 'calculator'}
          >
            🔧 Bedüsungsrechner
          </button>
          <button
            role="tab"
            className={`tab-btn ${activeTab === 'database' ? 'active' : ''}`}
            onClick={() => setActiveTab('database')}
            aria-selected={activeTab === 'database'}
          >
            📋 Modell-Datenbank
          </button>
          <button
            role="tab"
            className={`tab-btn ${activeTab === 'info' ? 'active' : ''}`}
            onClick={() => setActiveTab('info')}
            aria-selected={activeTab === 'info'}
          >
            📚 Wissen & Tipps
          </button>
        </div>

        <div className="tab-panel" role="tabpanel" hidden={activeTab !== 'calculator'}>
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
          />
          {results && (
            <ResultsPanel
              results={results}
              formData={formData}
              selectedModel={selectedModel}
            />
          )}
        </div>

        <div className="tab-panel" role="tabpanel" hidden={activeTab !== 'database'}>
          <ModelDatabase
            models={mopedDatabase}
            brands={brands}
            onSelect={handleModelSelect}
            selectedModel={selectedModel}
          />
        </div>

        <div className="tab-panel" role="tabpanel" hidden={activeTab !== 'info'}>
          <InfoTabs />
        </div>
      </main>
      <Footer />
      {isLoading && <LoadingOverlay />}
    </div>
  );
}

export default App;
import React, { useMemo, useCallback } from 'react';
import Combobox from './Combobox';

function InputForm({
  formData,
  onChange,
  onCalculate,
  onReset,
  isLoading,
  carburetorTypes,
  airFilterTypes,
  exhaustTypes,
  needlePositions,
  displacementOptions,
  strokeOptions
}) {
  const renderSelect = ({ id, label, value, options, required, help, fullWidth, disabled, placeholder }) => (
    <div className="form-field">
      <label htmlFor={id} className="form-label">
        {label} {required && <span className="required" aria-hidden="true">*</span>}
      </label>
      <select
        id={id}
        className="form-select"
        value={value}
        onChange={e => onChange(id, e.target.value)}
        disabled={disabled}
        required={required}
        aria-describedby={help ? `${id}-help` : undefined}
      >
        {placeholder && <option value="" disabled>{placeholder}</option>}
        {options.map(opt => (
          <option key={opt.value || opt} value={opt.value || opt}>
            {opt.label || opt}
          </option>
        ))}
      </select>
      {help && <span id={`${id}-help`} className="form-help">{help}</span>}
    </div>
  );

  const renderInput = ({ id, label, type, value, required, help, fullWidth, min, max, step, placeholder, disabled }) => (
    <div className="form-field">
      <label htmlFor={id} className="form-label">
        {label} {required && <span className="required" aria-hidden="true">*</span>}
      </label>
      <input
        id={id}
        type={type}
        className="form-input"
        value={value}
        onChange={e => onChange(id, type === 'number' ? (e.target.value === '' ? '' : parseFloat(e.target.value)) : e.target.value)}
        required={required}
        min={min}
        max={max}
        step={step}
        placeholder={placeholder}
        disabled={disabled}
        aria-describedby={help ? `${id}-help` : undefined}
      />
      {help && <span id={`${id}-help`} className="form-help">{help}</span>}
    </div>
  );

  // Quick-preset buttons for common setups
  const presets = useMemo(() => [
    { label: 'Serie', icon: '[M]', setup: { airFilter: 'original', exhaust: 'original' } },
    { label: 'Sportfilter', icon: '[F]', setup: { airFilter: 'sport', exhaust: 'original' } },
    { label: 'Sportauspuff', icon: '[E]', setup: { airFilter: 'original', exhaust: 'sport' } },
    { label: 'Full Race', icon: '[R]', setup: { airFilter: 'racing', exhaust: 'racing' } },
  ], []);

  const handlePresetClick = (preset) => {
    Object.entries(preset.setup).forEach(([key, value]) => onChange(key, value));
  };

  // CarbType Change Handler - extrahiert carbSize aus dem Wert
  const handleCarbTypeChange = useCallback((value) => {
    onChange('carbType', value);
    // Versuche carbSize aus dem String zu extrahieren: "(19mm)" oder "(19.5mm)"
    const match = value.match(/\((\d+(?:\.\d+)?)mm\)/);
    if (match) {
      onChange('carbSize', parseFloat(match[1]));
    }
  }, [onChange]);

  return (
    <section className="section" aria-labelledby="calculator-heading">
      <header className="section-header">
        <h2 className="section-title" id="calculator-heading">
          <span className="section-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
          </span>
          Motor & Vergaser konfigurieren
        </h2>
        <span className="badge badge-info" style={{fontSize:'var(--text-2xs)'}}>Alle Werte live berechenbar</span>
      </header>

      {/* Quick Presets */}
      <div className="card card-glass" style={{marginBottom:'var(--space-6)'}}>
        <div className="card-body" style={{padding:'var(--space-4)'}}>
          <div style={{display:'flex',alignItems:'center',gap:'var(--space-2)',flexWrap:'wrap'}}>
            <span style={{fontSize:'var(--text-xs)',color:'var(--text-tertiary)',fontWeight:'var(--font-medium)',textTransform:'uppercase',letterSpacing:'0.05em'}}>
              Schnell-Setup:
            </span>
            {presets.map(p => (
              <button
                key={p.label}
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => handlePresetClick(p)}
                style={{gap:'var(--space-1)'}}
              >
                {p.icon} {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <form onSubmit={e => { e.preventDefault(); onCalculate(); }} className="stack-lg" noValidate>
        {/* MOTOR */}
        <fieldset className="fieldset">
          <legend className="fieldset-legend">
            <span className="fieldset-legend-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="18" r="3"/><circle cx="18" cy="18" r="3"/><path d="M10 18h8M6 18V8a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v10"/><path d="M14 10V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4"/></svg>
            </span>
            Motor
          </legend>
          <div className="grid grid-cols-2 gap-6">
            {renderSelect({
              id: 'brand', label: 'Marke', value: formData.brand,
              options: [
                { value: '', label: '— Manuelle Eingabe —' },
                { value: 'Reiju', label: 'Reiju (Modern)' },
                { value: 'Derbi', label: 'Derbi' },
                { value: 'Aprilia', label: 'Aprilia' },
                { value: 'Yamaha', label: 'Yamaha' },
                { value: 'Beta', label: 'Beta' },
                { value: 'Gilera', label: 'Gilera' },
                { value: 'Malaguti', label: 'Malaguti' },
                { value: 'Peugeot', label: 'Peugeot' },
                { value: 'KTM', label: 'KTM' },
                { value: 'Husqvarna', label: 'Husqvarna' },
                { value: 'Piaggio', label: 'Piaggio' },
                { value: 'SYM', label: 'SYM' },
                { value: 'Kymco', label: 'Kymco' },
                { value: 'Puch', label: 'Puch (Klassiker)' },
                { value: 'Tomos', label: 'Tomos (Klassiker)' },
                { value: 'Kreidler', label: 'Kreidler (Klassiker)' },
                { value: 'Sachs', label: 'Sachs (Klassiker)' },
                { value: 'Hercules', label: 'Hercules (Klassiker)' },
                { value: 'Zündapp', label: 'Zündapp (Klassiker)' },
                { value: 'Motobécane', label: 'Motobécane (Klassiker)' },
                { value: 'DKW', label: 'DKW (Klassiker)' },
                { value: 'Express', label: 'Express (Klassiker)' },
                { value: 'Universal', label: 'Universal / Kit' },
                { value: 'Andere', label: 'Andere' }
              ],
              help: 'Moderne Marken zuerst. Wähle Marke für Modellvorschläge in der Datenbank.'
            })}

            {renderInput({ id: 'model', label: 'Modell', type: 'text', value: formData.model, placeholder: 'z.B. RR 50, Senda DRD, RX 50...', help: 'Freitext oder aus Datenbank wählen' })}

            {renderInput({ id: 'year', label: 'Baujahr / Reihe', type: 'text', value: formData.year, placeholder: 'z.B. 2020, 2015-2024, MY2023...', help: 'Optional, für genauere Zuordnung' })}

            <div className="grid grid-cols-2 gap-4">
              {renderSelect({
                id: 'ccm', label: 'Hubraum', value: formData.ccm,
                options: displacementOptions.map(d => ({ value: d.value, label: d.label })),
                required: true,
                help: 'Zylinderhubraum (50 Serie, 70/80/90 Kit)'
              })}
              {renderSelect({
                id: 'stroke', label: 'Taktart', value: formData.stroke,
                options: strokeOptions.map(s => ({ value: s.value, label: s.label })),
                required: true
              })}
            </div>

            <div className="grid grid-cols-2 gap-4">
              {renderInput({ id: 'kw', label: 'Leistung (kW)', type: 'number', value: formData.kw, required: true, min: 0.5, max: 25, step: 0.1, help: 'z.B. 1.5 (Serie 50ccm), 2.9 (AM6), 4.5 (80ccm Kit)' })}
              {renderInput({ id: 'hp', label: 'Leistung (PS)', type: 'number', value: formData.hp, min: 0.7, max: 34, step: 0.1, help: 'Wird automatisch aus kW berechnet (kW × 1.36)' })}
            </div>

            {renderSelect({
              id: 'engineType', label: 'Motortyp', value: formData.engineType || '2T',
              options: [
                { value: '2T', label: '2-Takt (Gemisch 1:50)' },
                { value: '4T', label: '4-Takt (Getrenntschmierung)' }
              ],
              required: true,
              help: 'Wichtig für Berechnung! 4T braucht größere HD.'
            })}
          </div>
        </fieldset>

        {/* VERGASER */}
        <fieldset className="fieldset">
          <legend className="fieldset-legend">
            <span className="fieldset-legend-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3h18v18H3z"/><path d="M7 7h10v10H7z"/><path d="M11 3v4M11 17v4M7 11h4M13 11h4"/></svg>
            </span>
            Vergaser
          </legend>
          <div className="grid grid-cols-2 gap-6">
            <Combobox
              id="carbType"
              label="Vergasertyp & Größe"
              value={formData.carbType}
              options={carburetorTypes}
              onChange={handleCarbTypeChange}
              required={true}
              placeholder="Typ eingeben oder wählen..."
              help="Entscheidet über Düsen-Schritte: Bing=2er, Dellorto=5er, Mikuni VM=2.5er, Keihin PWK=5er, CV=5er"
              filterBy="both"
              maxResults={30}
            />

            <div className="grid grid-cols-2 gap-4">
              {renderInput({ id: 'stockMainJet', label: 'Serien-HD (Hauptdüse)', type: 'number', value: formData.stockMainJet, min: 30, max: 300, step: 1, placeholder: 'z.B. 85', help: 'Original Hauptdüse wenn bekannt (für Vergleich)' })}
              {renderInput({ id: 'stockIdleJet', label: 'Serien-ND (Leerlaufdüse)', type: 'number', value: formData.stockIdleJet, min: 20, max: 150, step: 1, placeholder: 'z.B. 42', help: 'Original Leerlaufdüse wenn bekannt' })}
            </div>

            {renderSelect({ id: 'needleClip', label: 'Nadelclip-Position', value: formData.needleClip, options: needlePositions.map(n => ({ value: n.value, label: n.label })), required: true, help: '1 = magersten (oben) • 3 = Serie/Standard • 5 = fett (unten)' })}
          </div>
        </fieldset>

        {/* SETUP */}
        <fieldset className="fieldset">
          <legend className="fieldset-legend">
            <span className="fieldset-legend-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
            </span>
            Setup & Tuning
          </legend>
          <div className="grid grid-cols-2 gap-6">
            {renderSelect({ id: 'airFilter', label: 'Luftfilter', value: formData.airFilter, options: airFilterTypes.map(f => ({ value: f.id, label: f.label })), required: true, help: 'Sportfilter = mehr Luft = fetter düsen nötig (+5-15%)' })}
            {renderSelect({ id: 'exhaust', label: 'Auspuff', value: formData.exhaust, options: exhaustTypes.map(e => ({ value: e.id, label: e.label })), required: true, help: 'Sportauspuff = bessere Füllung = größere HD nötig (+12-20%)' })}
            {renderInput({ id: 'modifications', label: 'Weitere Modifikationen', type: 'text', value: formData.modifications, fullWidth: true, placeholder: 'z.B. Membranblock, Polini Zylinder, KPZ, geportet, größerer Vergaser...', help: 'Freitext für Sonderumbauten' })}
          </div>
        </fieldset>

        {/* UMGEBUNG */}
        <fieldset className="fieldset">
          <legend className="fieldset-legend">
            <span className="fieldset-legend-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/><path d="M12 18a6 6 0 0 0 0-12v12z"/></svg>
            </span>
            Umgebungsbedingungen
          </legend>
          <div className="grid grid-cols-3 gap-6">
            {renderInput({ id: 'altitude', label: 'Höhe über NN (m)', type: 'number', value: formData.altitude, min: -100, max: 4000, step: 10, help: 'Pro 1000m ca. 3-4% magerer (Alpenpässe beachten!)' })}
            {renderInput({ id: 'temperature', label: 'Temperatur (°C)', type: 'number', value: formData.temperature, min: -30, max: 50, step: 1, help: 'Kälter = fetter (+2%/10°C), Wärmer = magerer (-2%/10°C)' })}
            {renderInput({ id: 'humidity', label: 'Luftfeuchtigkeit (%)', type: 'number', value: formData.humidity, min: 0, max: 100, step: 5, help: 'Feuchter = magerer (-0.5%/10% Feuchte)' })}
          </div>
        </fieldset>

        {/* AKTIONEN */}
        <div className="inline-stack" style={{ justifyContent: 'center', marginTop: 'var(--space-4)' }}>
          <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={isLoading} style={{ minWidth: '280px' }}>
            {isLoading ? (
              <>
                <span className="spinner spinner-sm" style={{width:'18px',height:'18px',borderWidth:'2px',borderTopColor:'white'}}></span>
                Berechne optimale Bedüsung…
              </>
            ) : (
              <>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                Bedüsung berechnen
              </>
            )}
          </button>
          <button type="button" className="btn btn-secondary btn-lg" onClick={onReset} disabled={isLoading} style={{ minWidth: '180px' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style={{marginRight:'0.5rem'}}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-9 9z"/><path d="M3 9v6h6"/></svg>
            Zurücksetzen
          </button>
        </div>

        <p style={{ textAlign: 'center', fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)', marginTop: 'var(--space-4)' }}>
          Tipp: Wähle zuerst ein Modell aus der <strong>Datenbank</strong> (Tab oben), dann passe die Werte an dein Setup an.
        </p>
      </form>
    </section>
  );
}

export default InputForm;
import React from 'react';

function InputForm({
  formData,
  onChange,
  onCalculate,
  onReset,
  isLoading,
  carburetorTypes,
  airFilterTypes,
  exhaustTypes,
  needlePositions
}) {
  const renderSelect = ({ id, label, value, options, required, help, fullWidth, disabled }) => (
    <div className={`form-field ${fullWidth ? '' : ''}`}>
      <label htmlFor={id} className="form-label">
        {label} {required && <span className="required">*</span>}
      </label>
      <select
        id={id}
        className="form-select"
        value={value}
        onChange={e => onChange(id, e.target.value)}
        disabled={disabled}
        required={required}
      >
        {options.map(opt => (
          <option key={opt.value || opt} value={opt.value || opt}>
            {opt.label || opt}
          </option>
        ))}
      </select>
      {help && <span className="form-help">{help}</span>}
    </div>
  );

  const renderInput = ({ id, label, type, value, required, help, fullWidth, min, max, step, placeholder, disabled }) => (
    <div className={`form-field ${fullWidth ? '' : ''}`}>
      <label htmlFor={id} className="form-label">
        {label} {required && <span className="required">*</span>}
      </label>
      <input
        id={id}
        type={type}
        className="form-input"
        value={value}
        onChange={e => onChange(id, type === 'number' ? (e.target.value ? parseFloat(e.target.value) : 0) : e.target.value)}
        required={required}
        min={min}
        max={max}
        step={step}
        placeholder={placeholder}
        disabled={disabled}
      />
      {help && <span className="form-help">{help}</span>}
    </div>
  );

  return (
    <section className="section" aria-labelledby="calculator-heading">
      <header className="section-header">
        <h2 className="section-title" id="calculator-heading">
          <span className="section-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="3"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
            </svg>
          </span>
          Motor & Vergaser konfigurieren
        </h2>
      </header>

      <form onSubmit={e => { e.preventDefault(); onCalculate(); }} className="stack-lg">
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
                { value: 'Puch', label: 'Puch' }, { value: 'Tomos', label: 'Tomos' },
                { value: 'Piaggio', label: 'Piaggio' }, { value: 'Kreidler', label: 'Kreidler' },
                { value: 'Sachs', label: 'Sachs' }, { value: 'Hercules', label: 'Hercules' },
                { value: 'Zündapp', label: 'Zündapp' }, { value: 'Gilera', label: 'Gilera' },
                { value: 'Beta', label: 'Beta' }, { value: 'Malaguti', label: 'Malaguti' },
                { value: 'Peugeot', label: 'Peugeot' }, { value: 'Motobécane', label: 'Motobécane' },
                { value: 'DKW', label: 'DKW' }, { value: 'Express', label: 'Express' },
                { value: 'Universal', label: 'Universal / Kit' }, { value: 'Andere', label: 'Andere' }
              ],
              help: 'Wähle Marke für Modellvorschläge in der Datenbank'
            })}

            {renderInput({ id: 'model', label: 'Modell', type: 'text', value: formData.model, placeholder: 'z.B. Maxi, A35, Ciao, KS50...', help: 'Freitext oder aus Datenbank wählen' })}

            {renderInput({ id: 'year', label: 'Baujahr / Reihe', type: 'text', value: formData.year, placeholder: 'z.B. 1980, 1978-1985, N, S...', help: 'Optional, für genauere Zuordnung' })}

            <div className="grid grid-cols-2 gap-4">
              {renderInput({ id: 'ccm', label: 'Hubraum (ccm)', type: 'number', value: formData.ccm, required: true, min: 40, max: 125, step: 1, help: 'Zylinderhubraum (50, 70, 80, etc.)' })}
              {renderSelect({ id: 'stroke', label: 'Taktart', value: formData.stroke, options: [{ value: '2T', label: '2-Takt' }, { value: '4T', label: '4-Takt' }], required: true })}
            </div>

            <div className="grid grid-cols-2 gap-4">
              {renderInput({ id: 'kw', label: 'Leistung (kW)', type: 'number', value: formData.kw, required: true, min: 0.5, max: 15, step: 0.1, help: 'z.B. 1.5 (Serie), 2.2 (Sport), 4.5 (70ccm Kit)' })}
              {renderInput({ id: 'hp', label: 'Leistung (PS)', type: 'number', value: formData.hp, min: 0.7, max: 20, step: 0.1, help: 'Wird automatisch aus kW berechnet' })}
            </div>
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
            {renderSelect({
              id: 'carbType', label: 'Vergasertyp & Größe', value: formData.carbType,
              options: carburetorTypes.map(t => ({ value: t, label: t })),
              required: true,
              fullWidth: true,
              help: 'Wichtig: Bestimmt Düsen-Typ (Bing=2er Schritte, Dellorto=5er Schritte)'
            })}

            <div className="grid grid-cols-2 gap-4">
              {renderInput({ id: 'stockMainJet', label: 'Serien-HD (Hauptdüse)', type: 'number', value: formData.stockMainJet, min: 30, max: 200, step: 1, placeholder: 'z.B. 62', help: 'Original Hauptdüse wenn bekannt' })}
              {renderInput({ id: 'stockIdleJet', label: 'Serien-ND (Leerlaufdüse)', type: 'number', value: formData.stockIdleJet, min: 20, max: 100, step: 1, placeholder: 'z.B. 40', help: 'Original Leerlaufdüse wenn bekannt' })}
            </div>

            {renderSelect({ id: 'needleClip', label: 'Nadelclip-Position', value: formData.needleClip, options: needlePositions.map(n => ({ value: n.value, label: n.label })), required: true, help: '1 = magersten (oben) • 2-3 = Serie • 4-5 = fett (unten)' })}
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
            {renderSelect({ id: 'airFilter', label: 'Luftfilter', value: formData.airFilter, options: airFilterTypes.map(f => ({ value: f.id, label: f.label })), required: true, help: 'Sportfilter = mehr Luft = fetter düsen nötig' })}
            {renderSelect({ id: 'exhaust', label: 'Auspuff', value: formData.exhaust, options: exhaustTypes.map(e => ({ value: e.id, label: e.label })), required: true, help: 'Sportauspuff = bessere Füllung = größere HD nötig' })}
            {renderInput({ id: 'modifications', label: 'Weitere Modifikationen', type: 'text', value: formData.modifications, fullWidth: true, placeholder: 'z.B. Membran, anderer Zylinder, Polini/KPZ, geportet...', help: 'Freitext für Sonderumbauten' })}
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
            {renderInput({ id: 'altitude', label: 'Höhe über NN (m)', type: 'number', value: formData.altitude, min: -100, max: 3000, step: 10, help: 'Pro 1000m ca. 3-4% magerer' })}
            {renderInput({ id: 'temperature', label: 'Temperatur (°C)', type: 'number', value: formData.temperature, min: -20, max: 45, step: 1, help: 'Kälter = fetter, Wärmer = magerer' })}
            {renderInput({ id: 'humidity', label: 'Luftfeuchtigkeit (%)', type: 'number', value: formData.humidity, min: 0, max: 100, step: 5, help: 'Feuchter = magerer' })}
          </div>
        </fieldset>

        {/* AKTIONEN */}
        <div className="inline-stack" style={{ justifyContent: 'center', marginTop: '1.5rem' }}>
          <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={isLoading} style={{ minWidth: '280px' }}>
            {isLoading ? (
              <>
                <span className="spinner spinner-sm" style={{width:'18px',height:'18px',borderWidth:'2px',borderTopColor:'white'}}></span>
                Berechne...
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

        <p style={{ textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-tertiary)', marginTop: '1.5rem' }}>
          Tipp: Wähle zuerst ein Modell aus der <strong>Datenbank</strong> (Tab oben), dann passe die Werte an dein Setup an.
        </p>
      </form>
    </section>
  );
}

export default InputForm;
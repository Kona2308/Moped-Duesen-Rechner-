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
    <div className={`form-group ${fullWidth ? 'full-width' : ''}`}>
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
    <div className={`form-group ${fullWidth ? 'full-width' : ''}`}>
      <label htmlFor={id} className="form-label">
        {label} {required && <span className="required">*</span>}
      </label>
      <input
        id={id}
        type={type}
        className="form-input"
        value={value}
        onChange={e => onChange(id, type === 'number' ? parseFloat(e.target.value) || 0 : e.target.value)}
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
    <div className="card" style={{ maxWidth: '900px' }}>
      <h2 className="card-title">
        <span className="card-title-icon" aria-hidden="true">🔧</span>
        Motor & Vergaser Daten eingeben
      </h2>

      <form onSubmit={e => { e.preventDefault(); onCalculate(); }}>
        {/* --- MOTOR --- */}
        <fieldset style={{ marginBottom: '1.5rem', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }}>
          <legend style={{ fontWeight: 600, marginBottom: '1rem', color: 'var(--accent)' }}>🏍️ Motor</legend>
          <div className="form-grid">
            {renderSelect({
              id: 'brand',
              label: 'Marke',
              value: formData.brand,
              options: [
                { value: '', label: '— Manuelle Eingabe —' },
                { value: 'Puch', label: 'Puch' },
                { value: 'Tomos', label: 'Tomos' },
                { value: 'Piaggio', label: 'Piaggio' },
                { value: 'Kreidler', label: 'Kreidler' },
                { value: 'Sachs', label: 'Sachs' },
                { value: 'Hercules', label: 'Hercules' },
                { value: 'Zündapp', label: 'Zündapp' },
                { value: 'Gilera', label: 'Gilera' },
                { value: 'Beta', label: 'Beta' },
                { value: 'Malaguti', label: 'Malaguti' },
                { value: 'Peugeot', label: 'Peugeot' },
                { value: 'Motobécane', label: 'Motobécane' },
                { value: 'DKW', label: 'DKW' },
                { value: 'Express', label: 'Express' },
                { value: 'Universal', label: 'Universal / Kit' },
                { value: 'Andere', label: 'Andere' }
              ],
              help: 'Wähle Marke für Modellvorschläge in der Datenbank'
            })}

            {renderInput({
              id: 'model',
              label: 'Modell',
              type: 'text',
              value: formData.model,
              placeholder: 'z.B. Maxi, A35, Ciao, KS50...',
              help: 'Freitext oder aus Datenbank wählen'
            })}

            {renderInput({
              id: 'year',
              label: 'Baujahr / Reihe',
              type: 'text',
              value: formData.year,
              placeholder: 'z.B. 1980, 1978-1985, N, S...',
              help: 'Optional, für genauere Zuordnung'
            })}

            <div className="form-row">
              {renderInput({
                id: 'ccm',
                label: 'Hubraum (ccm)',
                type: 'number',
                value: formData.ccm,
                required: true,
                min: 40,
                max: 125,
                step: 1,
                help: 'Zylinderhubraum (50, 70, 80, etc.)'
              })}
              {renderSelect({
                id: 'stroke',
                label: 'Taktart',
                value: formData.stroke,
                options: [
                  { value: '2T', label: '2-Takt' },
                  { value: '4T', label: '4-Takt' }
                ],
                required: true
              })}
            </div>

            <div className="form-row">
              {renderInput({
                id: 'kw',
                label: 'Leistung (kW)',
                type: 'number',
                value: formData.kw,
                required: true,
                min: 0.5,
                max: 15,
                step: 0.1,
                help: 'z.B. 1.5 (Serie), 2.2 (Sport), 4.5 (70ccm Kit)'
              })}
              {renderInput({
                id: 'hp',
                label: 'Leistung (PS)',
                type: 'number',
                value: formData.hp,
                min: 0.7,
                max: 20,
                step: 0.1,
                help: 'Wird automatisch aus kW berechnet'
              })}
            </div>
          </div>
        </fieldset>

        {/* --- VERGASER --- */}
        <fieldset style={{ marginBottom: '1.5rem', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }}>
          <legend style={{ fontWeight: 600, marginBottom: '1rem', color: 'var(--accent)' }}>⛽ Vergaser</legend>
          <div className="form-grid">
            {renderSelect({
              id: 'carbType',
              label: 'Vergasertyp & Größe',
              value: formData.carbType,
              options: carburetorTypes.map(t => ({ value: t, label: t })),
              required: true,
              fullWidth: true,
              help: 'Wichtig: Bestimmt Düsen-Typ (Bing=2er Schritte, Dellorto=5er Schritte)'
            })}

            <div className="form-row">
              {renderInput({
                id: 'stockMainJet',
                label: 'Serien-HD (Hauptdüse)',
                type: 'number',
                value: formData.stockMainJet,
                min: 30,
                max: 200,
                step: 1,
                placeholder: 'z.B. 62',
                help: 'Original Hauptdüse wenn bekannt'
              })}
              {renderInput({
                id: 'stockIdleJet',
                label: 'Serien-ND (Leerlaufdüse)',
                type: 'number',
                value: formData.stockIdleJet,
                min: 20,
                max: 100,
                step: 1,
                placeholder: 'z.B. 40',
                help: 'Original Leerlaufdüse wenn bekannt'
              })}
            </div>

            {renderSelect({
              id: 'needleClip',
              label: 'Nadelclip-Position',
              value: formData.needleClip,
              options: needlePositions.map(n => ({ value: n.value, label: n.label })),
              required: true,
              help: '1 = magersten (oben) • 2-3 = Serie • 4-5 = fett (unten)'
            })}
          </div>
        </fieldset>

        {/* --- SETUP --- */}
        <fieldset style={{ marginBottom: '1.5rem', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }}>
          <legend style={{ fontWeight: 600, marginBottom: '1rem', color: 'var(--accent)' }}>🛠️ Setup & Tuning</legend>
          <div className="form-grid">
            {renderSelect({
              id: 'airFilter',
              label: 'Luftfilter',
              value: formData.airFilter,
              options: airFilterTypes.map(f => ({ value: f.id, label: f.label })),
              required: true,
              help: 'Sportfilter = mehr Luft = fetter düsen nötig'
            })}

            {renderSelect({
              id: 'exhaust',
              label: 'Auspuff',
              value: formData.exhaust,
              options: exhaustTypes.map(e => ({ value: e.id, label: e.label })),
              required: true,
              help: 'Sportauspuff = bessere Füllung = größere HD nötig'
            })}

            {renderInput({
              id: 'modifications',
              label: 'Weitere Modifikationen',
              type: 'text',
              value: formData.modifications,
              fullWidth: true,
              placeholder: 'z.B. Membran, anderer Zylinder, Polini/KPZ, geportet...',
              help: 'Freitext für Sonderumbauten'
            })}
          </div>
        </fieldset>

        {/* --- UMGEBUNG --- */}
        <fieldset style={{ marginBottom: '1.5rem', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }}>
          <legend style={{ fontWeight: 600, marginBottom: '1rem', color: 'var(--accent)' }}>🌍 Umgebungsbedingungen</legend>
          <div className="form-grid">
            {renderInput({
              id: 'altitude',
              label: 'Höhe über NN (m)',
              type: 'number',
              value: formData.altitude,
              min: -100,
              max: 3000,
              step: 10,
              help: 'Höhe beeinflusst Luftdichte (pro 1000m ca. 3-4% magerer)'
            })}

            {renderInput({
              id: 'temperature',
              label: 'Außentemperatur (°C)',
              type: 'number',
              value: formData.temperature,
              min: -20,
              max: 45,
              step: 1,
              help: 'Kälter = fetter, Wärmer = magerer'
            })}

            {renderInput({
              id: 'humidity',
              label: 'Luftfeuchtigkeit (%)',
              type: 'number',
              value: formData.humidity,
              min: 0,
              max: 100,
              step: 5,
              help: 'Feuchter = magerer (Wasser verdrängt Sauerstoff)'
            })}
          </div>
        </fieldset>

        {/* --- AKTIONEN --- */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button
            type="submit"
            className="btn btn-primary btn-lg"
            disabled={isLoading}
            style={{ minWidth: '220px' }}
          >
            {isLoading ? '🔄 Berechne...' : '🎯 Bedüsung berechnen'}
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-lg"
            onClick={onReset}
            disabled={isLoading}
          >
            🔄 Zurücksetzen
          </button>
        </div>

        <p style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.8125rem', color: 'var(--text-dim)' }}>
          Tipp: Wähle zuerst ein Modell aus der <strong>Datenbank</strong> (Tab oben), dann passe die Werte an dein Setup an.
        </p>
      </form>
    </div>
  );
}

export default InputForm;
import React from 'react';
import { airFilterTypes, exhaustTypes } from '../data/mopedDatabase';

function ResultsPanel({ results, formData, selectedModel }) {
  const { mainJet, mainJetRange, idleJet, needleClip, mixtureScrew, factors, baseJet, notes } = results;

  const getJetClass = (jet) => {
    if (jet === mainJet) return 'highlight';
    if (jet >= mainJetRange.min && jet <= mainJetRange.max) return 'success';
    return '';
  };

  // Alternative Düsen für Feintuning
  const alternativeJets = [
    mainJetRange.min,
    mainJet - (mainJetRange.max - mainJetRange.min),
    mainJet,
    mainJet + (mainJetRange.max - mainJetRange.min),
    mainJetRange.max
  ].filter((v, i, arr) => arr.indexOf(v) === i).sort((a, b) => a - b);

  return (
    <div className="card" style={{ marginTop: '1.5rem', maxWidth: '900px' }}>
      <h2 className="card-title">
        <span className="card-title-icon" aria-hidden="true">🎯</span>
        Empfohlene Bedüsung
        {selectedModel && (
          <span style={{ marginLeft: '1rem', fontSize: '0.875rem', fontWeight: 400, color: 'var(--text-muted)' }}>
            für {selectedModel.brand} {selectedModel.model}
          </span>
        )}
      </h2>

      {/* Haupt-Ergebnisse */}
      <div className="results-grid" style={{ marginBottom: '1.5rem' }}>
        <div className={`result-card highlight`}>
          <div className="result-label">Hauptdüse (HD)</div>
          <div className="result-value">
            {mainJet}
            <span className="result-unit">HD</span>
          </div>
          <div className="result-subtext">
            Bereich: {mainJetRange.min} – {mainJetRange.max} HD
          </div>
        </div>

        <div className={`result-card info`}>
          <div className="result-label">Leerlaufdüse (ND/LD)</div>
          <div className="result-value">
            {idleJet}
            <span className="result-unit">ND</span>
          </div>
          <div className="result-subtext">Ca. 65-68% der HD</div>
        </div>

        <div className={`result-card warning`}>
          <div className="result-label">Nadelclip</div>
          <div className="result-value" style={{ fontSize: '2.5rem' }}>
            {needleClip}
          </div>
          <div className="result-subtext">Position {needleClip} von 5 (1=oben=mager)</div>
        </div>

        <div className={`result-card`}>
          <div className="result-label">Mischungsschraube</div>
          <div className="result-value" style={{ fontSize: '1.25rem', fontFamily: 'var(--font-sans)' }}>
            {mixtureScrew}
          </div>
          <div className="result-subtext">Luftschraube herausdrehen</div>
        </div>
      </div>

      {/* Alternative Düsen für Feintuning */}
      <div style={{ marginBottom: '1.5rem' }}>
        <h4 style={{ marginBottom: '0.75rem', color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: 600 }}>
          Alternative HD für Feintuning (Kerzenbild prüfen!)
        </h4>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {alternativeJets.map(jet => (
            <button
              key={jet}
              type="button"
              className={`btn ${getJetClass(jet) === 'highlight' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
              style={{ minWidth: '56px' }}
              onClick={() => navigator.clipboard.writeText(String(jet))}
              title={`Kopieren: ${jet} HD`}
            >
              {jet}
            </button>
          ))}
        </div>
        <p style={{ marginTop: '0.5rem', fontSize: '0.75rem', color: 'var(--text-dim)' }}>
          Klick kopiert in Zwischenablage. Magerer = kleinere Zahl, Fetter = größere Zahl.
        </p>
      </div>

      {/* Vergleich mit Serie */}
      {formData.stockMainJet && (
        <div style={{ marginBottom: '1.5rem', padding: '1rem', background: 'var(--bg)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
          <h4 style={{ marginBottom: '0.75rem', color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: 600 }}>
            Vergleich zur Serie
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Serien HD</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 700 }}>{formData.stockMainJet}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Empfohlene HD</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent)' }}>{mainJet}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Differenz</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 700, color: mainJet > formData.stockMainJet ? 'var(--success)' : mainJet < formData.stockMainJet ? 'var(--accent)' : 'var(--text)' }}>
                {mainJet > formData.stockMainJet ? '+' : ''}{mainJet - formData.stockMainJet}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Änderung</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 700 }}>
                {((mainJet - formData.stockMainJet) / formData.stockMainJet * 100).toFixed(1)}%
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Korrekturfaktoren */}
      <details style={{ marginBottom: '1.5rem' }}>
        <summary style={{ cursor: 'pointer', color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: 500, padding: '0.5rem 0' }}>
          🔍 Berechnungsdetails & Korrekturfaktoren anzeigen
        </summary>
        <div style={{ marginTop: '1rem', fontSize: '0.8125rem', lineHeight: '2' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.5rem' }}>
            <div><strong>Basisdüse (Theorie):</strong> {baseJet} HD</div>
            <div><strong>Luftfilter ({formData.airFilter}):</strong> ×{factors.filter.toFixed(3)}</div>
            <div><strong>Auspuff ({formData.exhaust}):</strong> ×{factors.exhaust.toFixed(3)}</div>
            <div><strong>Höhe ({formData.altitude}m):</strong> ×{factors.altitude.toFixed(3)}</div>
            <div><strong>Temp ({formData.temperature}°C):</strong> ×{factors.temperature.toFixed(3)}</div>
            <div><strong>Feuchte ({formData.humidity}%):</strong> ×{factors.humidity.toFixed(3)}</div>
            <div><strong>Nadel (Pos {formData.needleClip}):</strong> ×{factors.needle.toFixed(3)}</div>
            <div><strong>Gesamtfaktor:</strong> ×{factors.total.toFixed(3)}</div>
          </div>
        </div>
      </details>

      {/* Hinweise & Tipps */}
      <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
        <h4 style={{ marginBottom: '0.75rem', color: 'var(--accent)', fontSize: '0.875rem', fontWeight: 600 }}>
          📝 Wichtige Hinweise & Nächste Schritte
        </h4>
        <ul style={{ paddingLeft: '1.25rem', lineHeight: '1.8', fontSize: '0.875rem' }}>
          {notes.map((note, i) => (
            <li key={i}>{note}</li>
          ))}
        </ul>
      </div>

      {/* Aktionen */}
      <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button
          className="btn btn-primary"
          onClick={() => {
            const text = `Moped Bedüsung: ${formData.brand} ${formData.model} (${formData.ccm}ccm)
Hauptdüse: ${mainJet} HD
Leerlaufdüse: ${idleJet} ND
Nadel: Position ${needleClip}
Mischungsschraube: ${mixtureScrew}
Vergaser: ${formData.carbType}
Setup: ${airFilterTypes.find(f => f.id === formData.airFilter)?.label}, ${exhaustTypes.find(e => e.id === formData.exhaust)?.label}
Höhe: ${formData.altitude}m, ${formData.temperature}°C, ${formData.humidity}%`;
            navigator.clipboard.writeText(text);
            alert('In Zwischenablage kopiert!');
          }}
        >
          📋 Kopieren
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => window.print()}
        >
          🖨️ Drucken
        </button>
        <button
          className="btn btn-ghost"
          onClick={() => {
            const blob = new Blob([`Moped Bedüsung - ${new Date().toLocaleDateString('de-DE')}

Motor: ${formData.brand} ${formData.model} (${formData.ccm}ccm ${formData.stroke})
Leistung: ${formData.kw} kW / ${formData.hp} PS
Vergaser: ${formData.carbType}
Serien HD: ${formData.stockMainJet || '?'}, Serien ND: ${formData.stockIdleJet || '?'}

EMPFOHLENE BEDÜSUNG:
Hauptdüse (HD): ${mainJet}
Leerlaufdüse (ND): ${idleJet}
Nadelclip: Position ${needleClip} (1=mager ... 5=fett)
Mischungsschraube: ${mixtureScrew}

SETUP:
Luftfilter: ${airFilterTypes.find(f => f.id === formData.airFilter)?.label}
Auspuff: ${exhaustTypes.find(e => e.id === formData.exhaust)?.label}
Höhe: ${formData.altitude}m
Temperatur: ${formData.temperature}°C
Luftfeuchtigkeit: ${formData.humidity}%

ALTERNATIVEN HD: ${alternativeJets.join(', ')} HD

HINWEISE:
${notes.map(n => '- ' + n).join('\n')}

---
Berechnet mit Moped Düsenrechner
https://github.com/...`], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `beduesung_${formData.brand}_${formData.model}_${formData.ccm}ccm.txt`.replace(/\s+/g, '_');
            a.click();
            URL.revokeObjectURL(url);
          }}
        >
          💾 Exportieren
        </button>
      </div>
    </div>
  );
}

export default ResultsPanel;
import React from 'react';
import { airFilterTypes, exhaustTypes } from '../data/mopedDatabase';

function ResultsPanel({ results, formData, selectedModel }) {
  const { mainJet, mainJetRange, idleJet, needleClip, mixtureScrew, factors, baseJet, notes } = results;

  const alternativeJets = [
    mainJetRange.min,
    mainJet - (mainJetRange.max - mainJetRange.min),
    mainJet,
    mainJet + (mainJetRange.max - mainJetRange.min),
    mainJetRange.max
  ].filter((v, i, arr) => arr.indexOf(v) === i).sort((a, b) => a - b);

  const getAirFilterLabel = (id) => airFilterTypes.find(f => f.id === id)?.label || id;
  const getExhaustLabel = (id) => exhaustTypes.find(e => e.id === id)?.label || id;
  const getEngineTypeLabel = (type) => type === '4T' ? '4-Takt' : '2-Takt';

  return (
    <section className="section" aria-labelledby="results-heading">
      <header className="section-header">
        <h2 className="section-title" id="results-heading">
          <span className="section-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6 9 17l-5-5"/></svg>
          </span>
          Empfohlene Bedüsung
          {selectedModel && <span className="badge badge-brand" style={{fontSize:'var(--text-2xs)'}}>{selectedModel.brand} {selectedModel.model}</span>}
        </h2>
        <div className="inline-stack" style={{gap:'var(--space-2)'}}>
          <span className="badge badge-info" style={{fontSize:'var(--text-2xs)'}}>{formData.ccm} ccm {getEngineTypeLabel(formData.engineType)}</span>
          <span className="badge badge-neutral" style={{fontSize:'var(--text-2xs)'}}>{formData.carbType}</span>
        </div>
      </header>

      {/* Main Result Cards */}
      <div className="result-grid stagger-enter">
        <article className="result-card result-card-primary">
          <div className="result-label">Hauptdüse (HD)</div>
          <div className="result-value">{mainJet}<span className="result-unit">HD</span></div>
          <div className="result-subtext">Empfohlener Bereich: {mainJetRange.min} – {mainJetRange.max} HD</div>
        </article>

        <article className="result-card result-card-info">
          <div className="result-label">Leerlaufdüse (ND)</div>
          <div className="result-value">{idleJet}<span className="result-unit">ND</span></div>
          <div className="result-subtext">Ca. 62-68% der HD (je Vergaser)</div>
        </article>

        <article className="result-card result-card-warning">
          <div className="result-label">Nadelclip</div>
          <div className="result-value" style={{fontSize:'var(--text-3xl)'}}>{needleClip}</div>
          <div className="result-subtext">Position {needleClip} von 5 (1=oben=mager)</div>
        </article>

        <article className="result-card result-card-success">
          <div className="result-label">Mischungsschraube</div>
          <div className="result-value" style={{fontSize:'var(--text-lg)',fontFamily:'var(--font-sans)'}}>{mixtureScrew}</div>
          <div className="result-subtext">Luftschraube herausdrehen</div>
        </article>
      </div>

      {/* Alternative Jets */}
      <div className="card card-glass stagger-enter" style={{marginTop:'var(--space-6)',animationDelay:'var(--stagger-2)'}}>
        <div className="card-body">
          <h3 style={{fontSize:'var(--text-sm)',fontWeight:'var(--font-semibold)',color:'var(--text-tertiary)',textTransform:'uppercase',letterSpacing:'0.05em',marginBottom:'var(--space-4)'}}>Alternative HD für Feintuning</h3>
          <div className="jet-picker" role="group" aria-label="Alternative Hauptdüsen">
            {alternativeJets.map(jet => (
              <button
                key={jet}
                type="button"
                className={`jet-btn ${jet === mainJet ? 'active' : ''}`}
                onClick={() => navigator.clipboard.writeText(String(jet))}
                aria-pressed={jet === mainJet}
                title={jet === mainJet ? 'Empfohlener Wert (Kopieren)' : `Alternative: ${jet} HD (Kopieren)`}
              >
                {jet}
              </button>
            ))}
          </div>
          <p style={{ marginTop: 'var(--space-3)', fontSize: 'var(--text-2xs)', color: 'var(--text-tertiary)' }}>
            Klick kopiert in Zwischenablage. Magerer = kleinere Zahl, Fetter = größere Zahl. Immer nach Kerzenbild prüfen!
          </p>
        </div>
      </div>

      {/* Comparison with Stock */}
      {formData.stockMainJet && (
        <div className="compare-card stagger-enter" style={{animationDelay:'var(--stagger-3)'}}>
          <h3 style={{fontSize:'var(--text-sm)',fontWeight:'var(--font-semibold)',color:'var(--text-tertiary)',textTransform:'uppercase',letterSpacing:'0.05em',marginBottom:'var(--space-4)'}}>Vergleich zur Serie</h3>
          <div className="compare-grid">
            <div className="compare-item">
              <div className="compare-label">Serien HD</div>
              <div className="compare-value neutral">{formData.stockMainJet}</div>
            </div>
            <div className="compare-item">
              <div className="compare-label">Empfohlene HD</div>
              <div className="compare-value">{mainJet}</div>
            </div>
            <div className="compare-item">
              <div className="compare-label">Differenz</div>
              <div className="compare-value {mainJet > formData.stockMainJet ? 'positive' : mainJet < formData.stockMainJet ? 'negative' : 'neutral'}">
                {mainJet > formData.stockMainJet ? '+' : ''}{mainJet - formData.stockMainJet}
              </div>
            </div>
            <div className="compare-item">
              <div className="compare-label">Änderung</div>
              <div className="compare-value">{((mainJet - formData.stockMainJet) / formData.stockMainJet * 100).toFixed(1)}%</div>
            </div>
          </div>
        </div>
      )}

      {/* Calculation Details */}
      <details className="card stagger-enter accordion" style={{animationDelay:'var(--stagger-4)'}}>
        <summary>
          <span>Berechnungsdetails & Korrekturfaktoren</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
        </summary>
        <div style={{fontSize:'var(--text-sm)'}}>
          <div className="grid grid-cols-2 gap-4" style={{marginTop:'var(--space-4)'}}>
            <div><strong>Basisdüse (Theorie):</strong> {baseJet} HD</div>
            <div><strong>Luftfilter:</strong> ×{factors.filter.toFixed(3)} ({getAirFilterLabel(formData.airFilter)})</div>
            <div><strong>Auspuff:</strong> ×{factors.exhaust.toFixed(3)} ({getExhaustLabel(formData.exhaust)})</div>
            <div><strong>Höhe ({formData.altitude}m):</strong> ×{factors.altitude.toFixed(3)}</div>
            <div><strong>Temp ({formData.temperature}°C):</strong> ×{factors.temperature.toFixed(3)}</div>
            <div><strong>Feuchte ({formData.humidity}%):</strong> ×{factors.humidity.toFixed(3)}</div>
            <div><strong>Nadel (Pos {formData.needleClip}):</strong> ×{factors.needle.toFixed(3)}</div>
            <div><strong>Gesamtfaktor:</strong> ×{factors.total.toFixed(3)}</div>
          </div>
        </div>
      </details>

      {/* Notes */}
      <div className="card stagger-enter" style={{marginTop:'var(--space-6)',borderLeft:'3px solid var(--brand-primary)',animationDelay:'var(--stagger-5)'}}>
        <div className="card-body">
          <h3 style={{fontSize:'var(--text-sm)',fontWeight:'var(--font-semibold)',color:'var(--text-tertiary)',textTransform:'uppercase',letterSpacing:'0.05em',marginBottom:'var(--space-3)'}}>Wichtige Hinweise</h3>
          <ul style={{paddingLeft:'var(--space-5)',lineHeight:'var(--leading-relaxed)',fontSize:'var(--text-sm)'}}>
            {notes.map((note, i) => <li key={i} style={{marginBottom:'var(--space-2)'}}>{note}</li>)}
          </ul>
        </div>
      </div>

      {/* Actions */}
      <div className="inline-stack" style={{justifyContent:'center',marginTop:'var(--space-6)',flexWrap:'wrap'}}>
        <button className="btn btn-primary" onClick={() => {
          const text = `Moped Bedüsung: ${formData.brand} ${formData.model} (${formData.ccm}ccm ${formData.engineType})
Hauptdüse: ${mainJet} HD
Leerlaufdüse: ${idleJet} ND
Nadel: Position ${needleClip}
Mischungsschraube: ${mixtureScrew}
Vergaser: ${formData.carbType}
Setup: ${getAirFilterLabel(formData.airFilter)}, ${getExhaustLabel(formData.exhaust)}
Höhe: ${formData.altitude}m, ${formData.temperature}°C, ${formData.humidity}%`;
          navigator.clipboard.writeText(text);
          alert('In Zwischenablage kopiert!');
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          Kopieren
        </button>
        <button className="btn btn-secondary" onClick={() => window.print()}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
          Drucken
        </button>
        <button className="btn btn-ghost" onClick={() => {
          const blob = new Blob([`Moped Bedüsung - ${new Date().toLocaleDateString('de-DE')}

Motor: ${formData.brand} ${formData.model} (${formData.ccm}ccm ${formData.engineType})
Leistung: ${formData.kw} kW / ${formData.hp} PS
Vergaser: ${formData.carbType}
Serien HD: ${formData.stockMainJet || '?'}, Serien ND: ${formData.stockIdleJet || '?'}

EMPFOHLENE BEDÜSUNG:
Hauptdüse (HD): ${mainJet}
Leerlaufdüse (ND): ${idleJet}
Nadelclip: Position ${needleClip} (1=mager ... 5=fett)
Mischungsschraube: ${mixtureScrew}

SETUP:
Luftfilter: ${getAirFilterLabel(formData.airFilter)}
Auspuff: ${getExhaustLabel(formData.exhaust)}
Höhe: ${formData.altitude}m
Temperatur: ${formData.temperature}°C
Luftfeuchtigkeit: ${formData.humidity}%

ALTERNATIVEN HD: ${alternativeJets.join(', ')} HD

HINWEISE:
${notes.map(n => '- ' + n).join('\n')}

---
Berechnet mit Moped Düsenrechner`], { type: 'text/plain' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `beduesung_${formData.brand}_${formData.model}_${formData.ccm}ccm.txt`.replace(/\s+/g, '_');
          a.click();
          URL.revokeObjectURL(url);
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Exportieren
        </button>
      </div>
    </section>
  );
}

export default ResultsPanel;
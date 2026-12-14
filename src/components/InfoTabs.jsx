import React, { useState } from 'react';

const infoTabs = [
  {
    id: 'basics',
    label: 'Grundlagen',
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>,
    content: (
      <div className="info-content">
        <h3>Vergaser-Grundlagen</h3>
        <p>Der Vergaser mischt Benzin mit Luft für den Motor. Das Verhältnis ist entscheidend:</p>
        <ul>
          <li><strong>Zu mager (zu wenig Benzin):</strong> Motor läuft heiß, Leistungsverlust, Kolbenklemmer-Gefahr, weißes Kerzenbild</li>
          <li><strong>Optimal:</strong> Hellbraunes Kerzenbild ("Rehbraun"), beste Leistung, sauberer Lauf</li>
          <li><strong>Zu fett (zu viel Benzin):</strong> Verrußte Zündkerze, schlechter Start, Ruckeln, hoher Verbrauch, schwarzer Auspuff</li>
        </ul>

        <h4>Die drei Hauptdüsen-Systeme</h4>
        <table>
          <thead><tr><th>Bereich</th><th>Düse</th><th>Wirkung</th></tr></thead>
          <tbody>
            <tr><td>Leerlauf / Teillast (0-¼ Gas)</td><td><strong>ND/LD</strong> (Leerlaufdüse)</td><td>Leerlaufqualität, Ansprechverhalten</td></tr>
            <tr><td>Teillast (¼-¾ Gas)</td><td><strong>Nadel</strong> (Clip-Position)</td><td>Beschleunigung, Durchzug</td></tr>
            <tr><td>Vollast (¾-4/4 Gas)</td><td><strong>HD</strong> (Hauptdüse)</td><td>Maximale Leistung, Motorschutz</td></tr>
          </tbody>
        </table>

        <h4>Wichtige Faustregeln</h4>
        <ul>
          <li><strong>Nur eine Änderung auf einmal!</strong> Sonst weißt du nicht, was gewirkt hat.</li>
          <li><strong>Immer nach Kerzenbild einstellen!</strong> Rechnerwerte sind nur Startwerte.</li>
          <li><strong>Kaltstart:</strong> Choke zieht mehr Benzin → nach Warmfahren HD prüfen.</li>
          <li><strong>Höhe/Temperatur:</strong> 1000m Höhe ≈ 3-4% kleinere HD. 10°C kälter ≈ 2% größere HD.</li>
        </ul>
      </div>
    )
  },
  {
    id: 'jet-types',
    label: 'Düsen-Typen',
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>,
    content: (
      <div className="info-content">
        <h3>Düsen-Typen &amp; Größen</h3>
        <p>Je nach Vergaserhersteller gibt es unterschiedliche Düsen-Systeme:</p>

        <h4>Bing Vergaser (Deutsch — Puch, Sachs, Kreidler, Zündapp, Hercules)</h4>
        <ul>
          <li><strong>HD:</strong> 2er Schritte (60, 62, 64, 66, 68, 70, 72, 74, 76, 78, 80...)</li>
          <li><strong>ND:</strong> 2er Schritte (38, 40, 42, 44, 46...)</li>
          <li><strong>Nadel:</strong> 5 Positionen (Clip 1=oben=mager bis 5=unten=fett)</li>
          <li>Typen: 1/12/111 (12mm), 1/14/161 (14mm), 1/15/161 (15mm)</li>
        </ul>

        <h4>Dellorto Vergaser (Italienisch — Piaggio, Tomos, Gilera, Beta, Malaguti)</h4>
        <ul>
          <li><strong>HD:</strong> 5er Schritte (50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100...)</li>
          <li><strong>ND:</strong> 5er Schritte (38, 40, 42, 45, 48, 50, 52...)</li>
          <li><strong>Nadel:</strong> Oft fest, bei PHBG/VHST verstellbar</li>
          <li>Typen: SHA 12/12, SHA 14/12, SHA 15/15, PHBG 17.5/19/21, VHST 24/28</li>
        </ul>

        <h4>Gurtner Vergaser (Französisch — Peugeot, Motobécane)</h4>
        <ul><li><strong>HD:</strong> 2er Schritte (ähnlich Bing)</li><li>Typen: AR 12, AR 14</li></ul>

        <h4>Mikuni / Keihin (Japanisch, Tuning-Vergaser)</h4>
        <ul><li><strong>HD:</strong> 2.5er oder 5er Schritte (VM: 2.5er, PWK: 5er)</li><li>Typen: VM18/20/22/24/26/28/30/34, PWK 28/33/35/38/39</li></ul>

        <div className="alert alert-warning" style={{marginTop:'1.5rem'}}>
          <span className="alert-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></span>
          <div className="alert-content"><div className="alert-title">WICHTIG: Düsen nicht verwechseln!</div><div className="alert-message">Bing HD 70 ≠ Dellorto HD 70! Bing düst ca. 18% größer. Immer passend zum Vergaser kaufen.</div></div>
        </div>
      </div>
    )
  },
  {
    id: 'tuning',
    label: 'Tuning-Guide',
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
    content: (
      <div className="info-content">
        <h3>Schritt-für-Schritt Einstellanleitung</h3>

        <h4>Phase 1: Hauptdüse (HD) — Vollast</h4>
        <ol>
          <li>Motor warmfahren (10-15 km)</li>
          <li>Vollgas auf gerader Strecke (mind. 500m)</li>
          <li>Gas wegnehmen, Kupplung ziehen, Motor aus</li>
          <li>Zündkerze rausdrehen &amp; Farbe prüfen:
            <ul>
              <li><strong>Weiß/Grau:</strong> Zu mager → HD größer (nächste Größe)</li>
              <li><strong>Hellbraun (Rehbraun):</strong> Perfekt ✓</li>
              <li><strong>Dunkelbraun/Schwarz:</strong> Zu fett → HD kleiner</li>
              <li><strong>Verrußt/Ölig:</strong> Deutlich zu fett, Nadel/HD prüfen</li>
            </ul>
          </li>
        </ol>

        <h4>Phase 2: Nadelclip — Teillast</h4>
        <ol>
          <li>Bei ½ bis ¾ Gas testen (Beschleunigung aus Kurve)</li>
          <li><strong>Ruckeln, "Loch", nicht sauber hochdrehen:</strong> Zu mager → Nadelclip runter (Position 3→4)</li>
          <li><strong>Verschluckt sich, qualmt, schlechter Durchzug:</strong> Zu fett → Nadelclip rauf (Position 3→2)</li>
        </ol>

        <h4>Phase 3: Leerlaufdüse (ND) &amp; Mischungsschraube</h4>
        <ol>
          <li>Motor im Leerlauf warm</li>
          <li>Mischungsschraube: Herausdrehen bis Motor unrund läuft, dann reindrehen bis max. Drehzahl, dann ¼ raus</li>
          <li>Leerlaufdrehzahl einstellen (ca. 1400-1600 U/min)</li>
          <li>Gas aufreißen: Sauber hochdrehen ohne Verschlucken = gut</li>
        </ol>

        <h4>Häufige Tuning-Kombinationen &amp; typische HD</h4>
        <table>
          <thead><tr><th>Setup</th><th>Bing 12mm HD</th><th>Dellorto 12mm HD</th><th>Bing 14mm HD</th><th>Dellorto 14mm HD</th></tr></thead>
          <tbody>
            <tr><td>Serie (50ccm)</td><td>60-64</td><td>50-52</td><td>70-74</td><td>55-58</td></tr>
            <tr><td>Sportfilter + Original-Auspuff</td><td>64-68</td><td>52-55</td><td>74-78</td><td>58-62</td></tr>
            <tr><td>Original Filter + Sportauspuff</td><td>66-70</td><td>55-58</td><td>76-80</td><td>60-65</td></tr>
            <tr><td>Sportfilter + Sportauspuff</td><td>70-74</td><td>58-62</td><td>80-84</td><td>65-68</td></tr>
            <tr><td>70ccm Kit + Sportauspuff</td><td>-</td><td>-</td><td>82-88</td><td>68-75</td></tr>
            <tr><td>80ccm Kit + Racing</td><td>-</td><td>-</td><td>95-110</td><td>80-95</td></tr>
          </tbody>
        </table>
        <p style={{fontSize:'0.875rem',color:'var(--text-tertiary)'}}>Werte sind Richtwerte! Immer nach Kerzenbild feinjustieren.</p>
      </div>
    )
  },
  {
    id: 'troubleshooting',
    label: 'Probleme',
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>,
    content: (
      <div className="info-content">
        <h3>Fehlersuche &amp; Problemlösung</h3>

        <h4>Symptom → Ursache → Lösung</h4>
        <table>
          <thead><tr><th>Symptom</th><th>Wahrscheinliche Ursache</th><th>Lösung</th></tr></thead>
          <tbody>
            <tr><td>Motor klemmt (Kolben fest)</td><td>Extrem mager (HD zu klein, Luftleck, falscher Vergaser)</td><td>Sofort größere HD, Dichtheit prüfen, Kolben/Zylinder prüfen</td></tr>
            <tr><td>Kerze weiß/porzellan</td><td>Zu mager</td><td>HD 2-4 Größen größer, Nadel fetter</td></tr>
            <tr><td>Kerze schwarz/verrußt</td><td>Zu fett</td><td>HD kleiner, Nadel magerer, Luftfilter prüfen</td></tr>
            <tr><td>Ruckeln bei Teillast (½ Gas)</td><td>Nadel falsch (meist zu mager)</td><td>Nadelclip 1 Position runter (z.B. 2→3)</td></tr>
            <tr><td>Motor "säuft" ab, qualmt</td><td>Zu fett (HD, ND, Nadel, Choke hängt)</td><td>HD/ND kleiner, Nadel magerer, Choke prüfen</td></tr>
            <tr><td>Schlechter Kaltstart</td><td>ND zu mager, Mischungsschraube falsch, Choke defekt</td><td>ND größer, Mischungsschraube einstellen, Choke prüfen</td></tr>
            <tr><td>Leerlauf unrund, stirbt ab</td><td>ND falsch, Luftleck, Mischungsschraube</td><td>ND anpassen, Dichtheit prüfen (Bremsenreiniger-Test!)</td></tr>
            <tr><td>Keine Leistung oben raus</td><td>HD zu klein, Auspuff verstopft, Zündung falsch</td><td>HD größer, Auspuff prüfen, Zündzeitpunkt</td></tr>
            <tr><td>Vergaser überläuft</td><td>Schwimmernadel defekt, Schwimmerhöhe falsch, Dreck</td><td>Vergaser reinigen, Schwimmernadel tauschen, Höhe einstellen</td></tr>
            <tr><td>Motor läuft nur mit Choke</td><td>Hauptdüse verstopft oder zu mager, Luftleck</td><td>HD reinigen/größer, Dichtheit prüfen</td></tr>
          </tbody>
        </table>
      </div>
    )
  },
  {
    id: 'checklist',
    label: 'Checkliste',
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>,
    content: (
      <div className="info-content">
        <h3>Vor dem Einstellen prüfen</h3>
        <p>Viele "Bedüsungsprobleme" sind gar keine - erst Basics checken:</p>

        <h4>🔧 Mechanisch</h4>
        <ul className="checklist">
          <li><input type="checkbox" id="c1" /><label htmlFor="c1">Zündkerze neu (richtiger Wärmewert! NGK B7HS/B8HS für 50ccm 2T)</label></li>
          <li><input type="checkbox" id="c2" /><label htmlFor="c2">Kerzenstecker &amp; Kabel OK (kein Funkenverlust)</label></li>
          <li><input type="checkbox" id="c3" /><label htmlFor="c3">Zündzeitpunkt stimmt (Frühzündung ca. 1.8-2.0mm vor OT bei Puch/Tomos)</label></li>
          <li><input type="checkbox" id="c4" /><label htmlFor="c4">Kompression OK (&gt;8 bar bei 50ccm, &gt;10 bar bei 70ccm)</label></li>
          <li><input type="checkbox" id="c5" /><label htmlFor="c5">Keine Luftlecks (Ansaugstutzen, Vergaserflansch, Kurbelwellen-Dichtungen - Bremsenreiniger-Test!)</label></li>
          <li><input type="checkbox" id="c6" /><label htmlFor="c6">Auspuff nicht verstopft/verölt (durchblasen, ggf. ausbrennen)</label></li>
          <li><input type="checkbox" id="c7" /><label htmlFor="c7">Benzinhahn &amp; Filter sauber (Benzinfluss prüfen)</label></li>
          <li><input type="checkbox" id="c8" /><label htmlFor="c8">Tank entlüftet (Lüftungsbohrung im Deckel frei?)</label></li>
        </ul>

        <h4>⛽ Vergaser</h4>
        <ul className="checklist">
          <li><input type="checkbox" id="c9" /><label htmlFor="c9">Vergaser komplett gereinigt (alle Düsen, Kanäle, Schwimmerkammer)</label></li>
          <li><input type="checkbox" id="c10" /><label htmlFor="c10">Schwimmerhöhe stimmt (parallel zur Dichtfläche bei Bing, Maß bei Dellorto)</label></li>
          <li><input type="checkbox" id="c11" /><label htmlFor="c11">Schwimmernadel dichtet (kein Überlaufen)</label></li>
          <li><input type="checkbox" id="c12" /><label htmlFor="c12">Schieber läuft frei (kein Kratzen, keine Luft am Schieber)</label></li>
          <li><input type="checkbox" id="c13" /><label htmlFor="c13">Nadel nicht verbogen/abgenutzt</label></li>
          <li><input type="checkbox" id="c14" /><label htmlFor="c14">Choke/Starterklappe schließt komplett</label></li>
          <li><input type="checkbox" id="c15" /><label htmlFor="c15">Richtige Düsen für Vergasertyp (Bing ≠ Dellorto!)</label></li>
        </ul>

        <h4>🛠️ Setup</h4>
        <ul className="checklist">
          <li><input type="checkbox" id="c16" /><label htmlFor="c16">Luftfilter sauber/geölt (bei Schaum) oder neu (Papier)</label></li>
          <li><input type="checkbox" id="c17" /><label htmlFor="c17">Sportfilter: Eintrittsfläche ≥ Original, nicht direkt am Vergaser ende</label></li>
          <li><input type="checkbox" id="c18" /><label htmlFor="c18">Auspuff passt zu Zylinder (Resonanzlänge!)</label></li>
          <li><input type="checkbox" id="c19" /><label htmlFor="c19">Übersetzung passend (Ritzel/Kettenrad für Drehzahlband)</label></li>
        </ul>

        <h4>📋 Beim Einstellen</h4>
        <ul className="checklist">
          <li><input type="checkbox" id="c20" /><label htmlFor="c20">Nur EINE Änderung pro Testfahrt</label></li>
          <li><input type="checkbox" id="c21" /><label htmlFor="c21">Teststrecke: Gerade, 500m+, Vollgas möglich</label></li>
          <li><input type="checkbox" id="c22" /><label htmlFor="c22">Motor betriebswarm (Öltemp &gt; 60°C)</label></li>
          <li><input type="checkbox" id="c23" /><label htmlFor="c23">Zündkerze nach JEDER Fahrt "lesen" (abkühlen lassen, dann raus)</label></li>
          <li><input type="checkbox" id="c24" /><label htmlFor="c24">Notizen machen: HD, ND, Nadel, Wetter, Kerzenbild, Eindruck</label></li>
          <li><input type="checkbox" id="c25" /><label htmlFor="c25">Sicherungskopie der Original-Düsen aufbewahren!</label></li>
        </ul>

        <div className="alert alert-success" style={{marginTop:'1.5rem'}}>
          <span className="alert-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg></span>
          <div className="alert-content"><div className="alert-title">Alles grün?</div><div className="alert-message">Dann viel Spaß beim Fahren! 🛵💨 Denk an regelmäßige Kerzenbild-Kontrolle.</div></div>
        </div>
      </div>
    )
  }
];

function InfoTabs() {
  const [activeTab, setActiveTab] = useState('basics');

  return (
    <section className="section" aria-labelledby="info-heading">
      <header className="section-header">
        <h2 className="section-title" id="info-heading">
          <span className="section-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
          </span>
          Wissen &amp; Tipps
        </h2>
      </header>

      <div className="card">
        <div className="tabs" role="tablist">
          {infoTabs.map(tab => (
            <button key={tab.id} role="tab" className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`} onClick={() => setActiveTab(tab.id)} aria-selected={activeTab === tab.id} aria-controls={`panel-${tab.id}`}>
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {infoTabs.map(tab => (
          <div key={tab.id} id={`panel-${tab.id}`} role="tabpanel" className="tab-panel" hidden={activeTab !== tab.id} style={{display: activeTab === tab.id ? 'block' : 'none', padding: '1.5rem'}}>
            {tab.content}
          </div>
        ))}
      </div>
    </section>
  );
}

export default InfoTabs;
import React, { useState } from 'react';

const infoTabs = [
  {
    id: 'basics',
    label: 'Grundlagen',
    icon: '📖',
    content: (
      <div>
        <h3>Vergaser-Grundlagen</h3>
        <p>Der Vergaser mischt Benzin mit Luft für den Motor. Das Verhältnis ist entscheidend:</p>
        <ul>
          <li><strong>Zu mager (zu wenig Benzin):</strong> Motor läuft heiß, Leistungsverlust, Kolbenklemmer-Gefahr, weißes Kerzenbild</li>
          <li><strong>Optimal:</strong> Hellbraunes Kerzenbild ("Rehbraun"), beste Leistung, sauberer Lauf</li>
          <li><strong>Zu fett (zu viel Benzin):</strong> Verrußte Zündkerze, schlechter Start, Ruckeln, hoher Verbrauch, schwarzer Auspuff</li>
        </ul>

        <h4>Die drei Hauptdüsen-Systeme</h4>
        <table style={{ width: '100%', borderCollapse: 'collapse', margin: '1rem 0' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--border)' }}>
              <th style={{ textAlign: 'left', padding: '0.5rem' }}>Bereich</th>
              <th style={{ textAlign: 'left', padding: '0.5rem' }}>Düse</th>
              <th style={{ textAlign: 'left', padding: '0.5rem' }}>Wirkung</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              <td style={{ padding: '0.5rem' }}>Leerlauf / Teillast (0-1/4 Gas)</td>
              <td style={{ padding: '0.5rem' }}><strong>ND/LD</strong> (Leerlaufdüse)</td>
              <td style={{ padding: '0.5rem' }}>Leerlaufqualität, Ansprechverhalten</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              <td style={{ padding: '0.5rem' }}>Teillast (1/4-3/4 Gas)</td>
              <td style={{ padding: '0.5rem' }}><strong>Nadel</strong> (Clip-Position)</td>
              <td style={{ padding: '0.5rem' }}>Beschleunigung, Durchzug</td>
            </tr>
            <tr>
              <td style={{ padding: '0.5rem' }}>Vollast (3/4-4/4 Gas)</td>
              <td style={{ padding: '0.5rem' }}><strong>HD</strong> (Hauptdüse)</td>
              <td style={{ padding: '0.5rem' }}>Maximale Leistung, Motorschutz</td>
            </tr>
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
    icon: '🔧',
    content: (
      <div>
        <h3>Düsen-Typen & Größen</h3>
        <p>Je nach Vergaserhersteller gibt es unterschiedliche Düsen-Systeme:</p>

        <h4>Bing Vergaser (Deutsch, z.B. Puch, Sachs, Kreidler, Zündapp, Hercules)</h4>
        <ul>
          <li><strong>HD:</strong> 2er Schritte (60, 62, 64, 66, 68, 70, 72, 74, 76, 78, 80...)</li>
          <li><strong>ND:</strong> 2er Schritte (38, 40, 42, 44, 46...)</li>
          <li><strong>Nadel:</strong> 5 Positionen (Clip 1=oben=mager bis 5=unten=fett)</li>
          <li>Typen: 1/12/111 (12mm), 1/14/161 (14mm), 1/15/161 (15mm)</li>
        </ul>

        <h4>Dellorto Vergaser (Italienisch, z.B. Piaggio, Tomos, Gilera, Beta, Malaguti)</h4>
        <ul>
          <li><strong>HD:</strong> 5er Schritte (50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100...)</li>
          <li><strong>ND:</strong> 5er Schritte (38, 40, 42, 45, 48, 50, 52...)</li>
          <li><strong>Nadel:</strong> Oft fest, bei PHBG/VHST verstellbar</li>
          <li>Typen: SHA 12/12, SHA 14/12, SHA 15/15, PHBG 17.5/19/21, VHST 24/28</li>
        </ul>

        <h4>Gurtner Vergaser (Französisch, z.B. Peugeot, Motobécane)</h4>
        <ul>
          <li><strong>HD:</strong> 2er Schritte (ähnlich Bing)</li>
          <li>Typen: AR 12, AR 14</li>
        </ul>

        <h4>Mikuni / Keihin (Japanisch, Tuning-Vergaser)</h4>
        <ul>
          <li><strong>HD:</strong> 2.5er oder 5er Schritte (VM: 2.5er, PWK: 5er)</li>
          <li>Typen: VM18/20/22/24/26/28/30/34, PWK 28/33/35/38/39</li>
        </ul>

        <div className="notice notice-warning" style={{ marginTop: '1rem' }}>
          <span className="notice-icon">⚠</span>
          <div className="notice-content">
            <div className="notice-title">WICHTIG: Düsen nicht verwechseln!</div>
            Bing HD 70 ≠ Dellorto HD 70! Bing düst ca. 18% größer. Immer passend zum Vergaser kaufen.
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'tuning',
    label: 'Tuning-Guide',
    icon: '🚀',
    content: (
      <div>
        <h3>Schritt-für-Schritt Einstellanleitung</h3>

        <h4>Phase 1: Hauptdüse (HD) - Vollast</h4>
        <ol>
          <li>Motor warmfahren (10-15 km)</li>
          <li>Vollgas auf gerader Strecke (mind. 500m)</li>
          <li>Gas wegnehmen, Kupplung ziehen, Motor aus</li>
          <li>Zündkerze rausdrehen & Farbe prüfen:
            <ul>
              <li><strong>Weiß/Grau:</strong> Zu mager → HD größer (nächste Größe)</li>
              <li><strong>Hellbraun (Rehbraun):</strong> Perfekt ✓</li>
              <li><strong>Dunkelbraun/Schwarz:</strong> Zu fett → HD kleiner</li>
              <li><strong>Verrußt/Ölig:</strong> Deutlich zu fett, Nadel/HD prüfen</li>
            </ul>
          </li>
        </ol>

        <h4>Phase 2: Nadelclip - Teillast</h4>
        <ol>
          <li>Bei 1/2 bis 3/4 Gas testen (Beschleunigung aus Kurve)</li>
          <li><strong>Ruckeln, "Loch", nicht sauber hochdrehen:</strong> Zu mager → Nadelclip runter (Position 3→4)</li>
          <li><strong>Verschluckt sich, qualmt, schlechter Durchzug:</strong> Zu fett → Nadelclip rauf (Position 3→2)</li>
        </ol>

        <h4>Phase 3: Leerlaufdüse (ND) & Mischungsschraube</h4>
        <ol>
          <li>Motor im Leerlauf warm</li>
          <li>Mischungsschraube: Herausdrehen bis Motor unrund läuft, dann reindrehen bis max. Drehzahl, dann 1/4 raus</li>
          <li>Leerlaufdrehzahl einstellen (ca. 1400-1600 U/min)</li>
          <li>Gas aufreißen: Sauber hochdrehen ohne Verschlucken = gut</li>
        </ol>

        <h4>Häufige Tuning-Kombinationen & typische HD</h4>
        <table style={{ width: '100%', borderCollapse: 'collapse', margin: '1rem 0' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--border)' }}>
              <th style={{ textAlign: 'left', padding: '0.5rem' }}>Setup</th>
              <th style={{ textAlign: 'left', padding: '0.5rem' }}>Bing 12mm HD</th>
              <th style={{ textAlign: 'left', padding: '0.5rem' }}>Dellorto 12mm HD</th>
              <th style={{ textAlign: 'left', padding: '0.5rem' }}>Bing 14mm HD</th>
              <th style={{ textAlign: 'left', padding: '0.5rem' }}>Dellorto 14mm HD</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              <td style={{ padding: '0.5rem' }}>Serie (50ccm)</td>
              <td style={{ padding: '0.5rem' }}>60-64</td>
              <td style={{ padding: '0.5rem' }}>50-52</td>
              <td style={{ padding: '0.5rem' }}>70-74</td>
              <td style={{ padding: '0.5rem' }}>55-58</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              <td style={{ padding: '0.5rem' }}>Sportfilter + Original-Auspuff</td>
              <td style={{ padding: '0.5rem' }}>64-68</td>
              <td style={{ padding: '0.5rem' }}>52-55</td>
              <td style={{ padding: '0.5rem' }}>74-78</td>
              <td style={{ padding: '0.5rem' }}>58-62</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              <td style={{ padding: '0.5rem' }}>Original Filter + Sportauspuff</td>
              <td style={{ padding: '0.5rem' }}>66-70</td>
              <td style={{ padding: '0.5rem' }}>55-58</td>
              <td style={{ padding: '0.5rem' }}>76-80</td>
              <td style={{ padding: '0.5rem' }}>60-65</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              <td style={{ padding: '0.5rem' }}>Sportfilter + Sportauspuff</td>
              <td style={{ padding: '0.5rem' }}>70-74</td>
              <td style={{ padding: '0.5rem' }}>58-62</td>
              <td style={{ padding: '0.5rem' }}>80-84</td>
              <td style={{ padding: '0.5rem' }}>65-68</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              <td style={{ padding: '0.5rem' }}>70ccm Kit + Sportauspuff</td>
              <td style={{ padding: '0.5rem' }}>-</td>
              <td style={{ padding: '0.5rem' }}>-</td>
              <td style={{ padding: '0.5rem' }}>82-88</td>
              <td style={{ padding: '0.5rem' }}>68-75</td>
            </tr>
            <tr>
              <td style={{ padding: '0.5rem' }}>80ccm Kit + Racing</td>
              <td style={{ padding: '0.5rem' }}>-</td>
              <td style={{ padding: '0.5rem' }}>-</td>
              <td style={{ padding: '0.5rem' }}>95-110</td>
              <td style={{ padding: '0.5rem' }}>80-95</td>
            </tr>
          </tbody>
        </table>
        <p style={{ fontSize: '0.8125rem', color: 'var(--text-dim)' }}>Werte sind Richtwerte! Immer nach Kerzenbild feinjustieren.</p>
      </div>
    )
  },
  {
    id: 'troubleshooting',
    label: 'Probleme',
    icon: '🔍',
    content: (
      <div>
        <h3>Fehlersuche & Problemlösung</h3>

        <h4>Symptom → Ursache → Lösung</h4>
        <table style={{ width: '100%', borderCollapse: 'collapse', margin: '1rem 0' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--border)' }}>
              <th style={{ textAlign: 'left', padding: '0.5rem' }}>Symptom</th>
              <th style={{ textAlign: 'left', padding: '0.5rem' }}>Wahrscheinliche Ursache</th>
              <th style={{ textAlign: 'left', padding: '0.5rem' }}>Lösung</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              <td style={{ padding: '0.5rem' }}>Motor klemmt (Kolben fest)</td>
              <td style={{ padding: '0.5rem' }}>Extrem mager (HD zu klein, Luftleck, falscher Vergaser)</td>
              <td style={{ padding: '0.5rem' }}>Sofort größere HD, Dichtheit prüfen, Kolben/Zylinder prüfen</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              <td style={{ padding: '0.5rem' }}>Kerze weiß/porzellan</td>
              <td style={{ padding: '0.5rem' }}>Zu mager</td>
              <td style={{ padding: '0.5rem' }}>HD 2-4 Größen größer, Nadel fetter</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              <td style={{ padding: '0.5rem' }}>Kerze schwarz/verrußt</td>
              <td style={{ padding: '0.5rem' }}>Zu fett</td>
              <td style={{ padding: '0.5rem' }}>HD kleiner, Nadel magerer, Luftfilter prüfen</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              <td style={{ padding: '0.5rem' }}>Ruckeln bei Teillast (1/2 Gas)</td>
              <td style={{ padding: '0.5rem' }}>Nadel falsch (meist zu mager)</td>
              <td style={{ padding: '0.5rem' }}>Nadelclip 1 Position runter (z.B. 2→3)</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              <td style={{ padding: '0.5rem' }}>Motor "säuft" ab, qualmt</td>
              <td style={{ padding: '0.5rem' }}>Zu fett (HD, ND, Nadel, Choke hängt)</td>
              <td style={{ padding: '0.5rem' }}>HD/ND kleiner, Nadel magerer, Choke prüfen</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              <td style={{ padding: '0.5rem' }}>Schlechter Kaltstart</td>
              <td style={{ padding: '0.5rem' }}>ND zu mager, Mischungsschraube falsch, Choke defekt</td>
              <td style={{ padding: '0.5rem' }}>ND größer, Mischungsschraube einstellen, Choke prüfen</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              <td style={{ padding: '0.5rem' }}>Leerlauf unrund, stirbt ab</td>
              <td style={{ padding: '0.5rem' }}>ND falsch, Luftleck, Mischungsschraube</td>
              <td style={{ padding: '0.5rem' }}>ND anpassen, Dichtheit prüfen (Bremsenreiniger-Test)</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              <td style={{ padding: '0.5rem' }}>Keine Leistung oben raus</td>
              <td style={{ padding: '0.5rem' }}>HD zu klein, Auspuff verstopft, Zündung falsch</td>
              <td style={{ padding: '0.5rem' }}>HD größer, Auspuff prüfen, Zündzeitpunkt</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              <td style={{ padding: '0.5rem' }}>Vergaser überläuft</td>
              <td style={{ padding: '0.5rem' }}>Schwimmernadel defekt, Schwimmerhöhe falsch, Dreck</td>
              <td style={{ padding: '0.5rem' }}>Vergaser reinigen, Schwimmernadel tauschen, Höhe einstellen</td>
            </tr>
            <tr>
              <td style={{ padding: '0.5rem' }}>Motor läuft nur mit Choke</td>
              <td style={{ padding: '0.5rem' }}>Hauptdüse verstopft oder zu mager, Luftleck</td>
              <td style={{ padding: '0.5rem' }}>HD reinigen/größer, Dichtheit prüfen</td>
            </tr>
          </tbody>
        </table>
      </div>
    )
  },
  {
    id: 'checklist',
    label: 'Checkliste',
    icon: '✅',
    content: (
      <div>
        <h3>Vor dem Einstellen prüfen</h3>
        <p>Viele "Bedüsungsprobleme" sind gar keine - erst Basics checken:</p>

        <h4>🔧 Mechanisch</h4>
        <ul>
          <li>[ ] Zündkerze neu (richtiger Wärmewert! NGK B7HS/B8HS für 50ccm 2T)</li>
          <li>[ ] Kerzenstecker & Kabel OK (kein Funkenverlust)</li>
          <li>[ ] Zündzeitpunkt stimmt (Frühzündung ca. 1.8-2.0mm vor OT bei Puch/Tomos)</li>
          <li>[ ] Kompression OK (&gt;8 bar bei 50ccm, &gt;10 bar bei 70ccm)</li>
          <li>[ ] Keine Luftlecks (Ansaugstutzen, Vergaserflansch, Kurbelwellen-Dichtungen - Bremsenreiniger-Test!)</li>
          <li>[ ] Auspuff nicht verstopft/verölt (durchblasen, ggf. ausbrennen)</li>
          <li>[ ] Benzinhahn & Filter sauber (Benzinfluss prüfen)</li>
          <li>[ ] Tank entlüftet (Lüftungsbohrung im Deckel frei?)</li>
        </ul>

        <h4>⛽ Vergaser</h4>
        <ul>
          <li>[ ] Vergaser komplett gereinigt (alle Düsen, Kanäle, Schwimmerkammer)</li>
          <li>[ ] Schwimmerhöhe stimmt (parallel zur Dichtfläche bei Bing, Maß bei Dellorto)</li>
          <li>[ ] Schwimmernadel dichtet (kein Überlaufen)</li>
          <li>[ ] Schieber läuft frei (kein Kratzen, keine Luft am Schieber)</li>
          <li>[ ] Nadel nicht verbogen/abgenutzt</li>
          <li>[ ] Choke/Starterklappe schließt komplett</li>
          <li>[ ] Richtige Düsen für Vergasertyp (Bing ≠ Dellorto!)</li>
        </ul>

        <h4>🛠️ Setup</h4>
        <ul>
          <li>[ ] Luftfilter sauber/geölt (bei Schaum) oder neu (Papier)</li>
          <li>[ ] Sportfilter: Eintrittsfläche ≥ Original, nicht direkt am Vergaser ende</li>
          <li>[ ] Auspuff passt zu Zylinder (Resonanzlänge!)</li>
          <li>[ ] Übersetzung passend (Ritzel/Kettenrad für Drehzahlband)</li>
        </ul>

        <h4>📋 Beim Einstellen</h4>
        <ul>
          <li>[ ] Nur EINE Änderung pro Testfahrt</li>
          <li>[ ] Teststrecke: Gerade, 500m+, Vollgas möglich</li>
          <li>[ ] Motor betriebswarm (Öltemp &gt; 60°C)</li>
          <li>[ ] Zündkerze nach JEDER Fahrt "lesen" (abkühlen lassen, dann raus)</li>
          <li>[ ] Notizen machen: HD, ND, Nadel, Wetter, Kerzenbild, Eindruck</li>
          <li>[ ] Sicherungskopie der Original-Düsen aufbewahren!</li>
        </ul>

        <div className="notice notice-success" style={{ marginTop: '1rem' }}>
          <span className="notice-icon">✓</span>
          <div className="notice-content">
            <div className="notice-title">Alles grün?</div>
            Dann viel Spaß beim Fahren! 🛵💨 Denk an regelmäßige Kerzenbild-Kontrolle.
          </div>
        </div>
      </div>
    )
  }
];

function InfoTabs() {
  const [activeTab, setActiveTab] = useState('basics');

  return (
    <div className="card">
      <div className="tabs" role="tablist">
        {infoTabs.map(tab => (
          <button
            key={tab.id}
            role="tab"
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
            aria-selected={activeTab === tab.id}
            aria-controls={`panel-${tab.id}`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {infoTabs.map(tab => (
        <div
          key={tab.id}
          id={`panel-${tab.id}`}
          role="tabpanel"
          className={`tab-panel ${activeTab === tab.id ? 'active' : ''}`}
          hidden={activeTab !== tab.id}
          aria-labelledby={`tab-${tab.id}`}
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}

export default InfoTabs;
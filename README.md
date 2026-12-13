# 🛵 Moped Düsenrechner

Eine moderne Web-App zur Berechnung der optimalen Vergaser-Bedüsung für Mopeds aller Marken.

## ✨ Features

- **Umfassende Modell-Datenbank**: 50+ Modelle von Puch, Tomos, Piaggio, Kreidler, Sachs, Hercules, Zündapp, Gilera, Beta, Malaguti, Peugeot, Motobécane, DKW, Express
- **Duale Berechnung**: Physikalische Formeln + Erfahrungswerte aus der Community
- **Alle Parameter**: Hubraum, Leistung, Vergasertyp/-größe, Luftfilter, Auspuff, Höhe, Temperatur, Luftfeuchtigkeit
- **Düsen-Typen**: Bing (2er Schritte), Dellorto (5er Schritte), Gurtner, Mikuni, Keihin
- **Export & Druck**: Ergebnisse als Textdatei speichern oder drucken
- **Offline-fähig**: PWA-ready, läuft komplett im Browser
- **Cloudflare Pages ready**: Optimiert für kostenloses Hosting

## 🚀 Lokale Entwicklung

```bash
# Dependencies installieren
npm install

# Dev-Server starten (http://localhost:5173)
npm run dev

# Production Build
npm run build

# Build lokal testen
npm run preview
```

## ☁️ Deployment auf Cloudflare Pages

### Option 1: Git-Integration (Empfohlen)

1. Repository auf GitHub/GitLab pushen
2. In Cloudflare Dashboard: **Pages** → **Create a project** → **Connect to Git**
3. Build-Einstellungen werden automatisch aus `wrangler.toml` erkannt:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Root directory**: `/` (oder Unterordner falls Monorepo)

### Option 2: Wrangler CLI

```bash
# Wrangler installieren
npm install -g wrangler

# Login
wrangler login

# Deploy
npm run deploy
```

### Option 3: Direkter Upload

1. `npm run build` ausführen
2. `dist` Ordner als ZIP in Cloudflare Pages Dashboard hochladen

## 📁 Projektstruktur

```
├── public/                 # Statische Assets
│   ├── _redirects         # SPA Routing für Cloudflare
│   └── favicon.svg
├── src/
│   ├── components/        # React Komponenten
│   │   ├── Header.jsx
│   │   ├── InputForm.jsx
│   │   ├── ResultsPanel.jsx
│   │   ├── ModelDatabase.jsx
│   │   ├── InfoTabs.jsx
│   │   ├── Footer.jsx
│   │   └── LoadingOverlay.jsx
│   ├── data/
│   │   └── mopedDatabase.js  # Modell-Datenbank (erweiterbar!)
│   ├── utils/
│   │   └── calculations.js   # Berechnungsformeln
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
├── vite.config.js
├── wrangler.toml
└── README.md
```

## 🔧 Datenbank erweitern

Die Modell-Datenbank liegt in `src/data/mopedDatabase.js`. Einfach neue Objekte zum Array hinzufügen:

```javascript
{
  id: 'marke-modell',
  brand: 'Marke',
  model: 'Modellname',
  yearRange: '1980-1990',
  engine: 'Motorkennbuchstabe',
  ccm: 50,
  stroke: '2T',
  kw: 1.5,
  hp: 2,
  carburetor: 'Bing 1/12/111',
  carbSize: 12,
  stockMainJet: 62,
  stockIdleJet: 40,
  needleClip: 2,
  airFilter: 'Original',
  exhaust: 'Original',
  altitude: 0,
  recommendedJets: {
    original: { main: 62, idle: 40, needle: 2 },
    sportFilter: { main: 65, idle: 42, needle: 2 },
    sportExhaust: { main: 68, idle: 42, needle: 3 },
    sportFilterExhaust: { main: 70, idle: 45, needle: 3 },
    bigBore: { main: 72, idle: 45, needle: 3 }
  },
  notes: 'Besonderheiten, Tipps...'
}
```

## ⚠️ Wichtige Hinweise

- **Alle Werte sind Startwerte!** Immer nach Kerzenbild (hellbraun = optimal) feinjustieren
- **Keine Haftung** für Motorschäden durch falsche Bedüsung
- **Nur eine Änderung pro Testfahrt** machen
- **Motor warmfahren** vor Messung (10-15 km)
- **Dichtheit prüfen** (Bremsenreiniger-Test) bevor man düst

## 🤝 Mitwirken

1. Fork & Clone
2. Feature Branch erstellen
3. Änderungen committen
4. Pull Request öffnen

Besonders willkommen:
- Neue Modelle in der Datenbank
- Korrekturen bei bestehenden Daten
- Übersetzungen
- Bugfixes

## 📄 Lizenz

MIT License - Frei für private und kommerzielle Nutzung.

---

**Entwickelt mit ❤️ für die Moped-Community**

*Viel Spaß beim Schrauben & Fahren! 🛵💨*
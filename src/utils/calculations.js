/**
 * Berechnungsformeln für Vergaser-Bedüsung
 * Basiert auf physikalischen Grundlagen und Community-Erfahrungswerten
 */

import { airFilterTypes, exhaustTypes } from '../data/mopedDatabase';

/**
 * Berechnet die empfohlene Hauptdüse (HD) basierend auf Motorparametern
 */
export function calculateMainJet(params) {
  const {
    ccm,
    kw,
    carbSize,
    carbType,
    airFilter,
    exhaust,
    altitude = 0,
    temperature = 20,
    humidity = 50,
    needleClip = 2,
    engineType = '2T'
  } = params;

  // Basisdüse nach Hubraum und Vergasergröße (Faustformel)
  // HD ≈ (ccm * kw * 1.5) / (carbSize / 10)  -> angepasst an Praxiswerte
  let baseJet = calculateBaseJet(ccm, kw, carbSize, carbType);

  // Korrekturfaktoren
  const filterFactor = getAirFilterFactor(airFilter);
  const exhaustFactor = getExhaustFactor(exhaust);
  const altitudeFactor = getAltitudeFactor(altitude);
  const tempFactor = getTemperatureFactor(temperature);
  const humidityFactor = getHumidityFactor(humidity);
  const needleFactor = getNeedleFactor(needleClip);

  // Gesamtkorrektur
  const totalFactor = filterFactor * exhaustFactor * altitudeFactor * tempFactor * humidityFactor * needleFactor;

  let recommendedJet = Math.round(baseJet * totalFactor);

  // Auf gängige Düsengrößen runden (5er oder 2er Schritte je nach Vergaser)
  recommendedJet = roundToStandardJet(recommendedJet, carbType);

  // Plausibilitätsgrenzen
  const minJet = getMinJet(carbSize, carbType);
  const maxJet = getMaxJet(carbSize, carbType);
  recommendedJet = Math.max(minJet, Math.min(maxJet, recommendedJet));

  return {
    value: recommendedJet,
    baseJet: Math.round(baseJet),
    factors: {
      filter: filterFactor,
      exhaust: exhaustFactor,
      altitude: altitudeFactor,
      temperature: tempFactor,
      humidity: humidityFactor,
      needle: needleFactor,
      total: totalFactor
    },
    range: {
      min: Math.max(minJet, recommendedJet - getJetStep(carbType)),
      max: Math.min(maxJet, recommendedJet + getJetStep(carbType))
    }
  };
}

/**
 * Berechnet Basisdüse nach Hubraum, Leistung, Vergasergröße
 */
function calculateBaseJet(ccm, kw, carbSize, carbType) {
  // Erfahrungsbasierte Formel
  // Für 50ccm 2T mit 12mm Vergaser: ~60-65 HD (Bing) / ~50-55 HD (Dellorto)
  // Für 50ccm 2T mit 14mm Vergaser: ~70-75 HD (Bing) / ~55-60 HD (Dellorto)
  // Für 70ccm 2T mit 14mm Vergaser: ~80-85 HD (Bing) / ~65-70 HD (Dellorto)

  const isDellorto = carbType && carbType.toLowerCase().includes('dellorto');
  const isGurtner = carbType && carbType.toLowerCase().includes('gurtner');
  const isMikuni = carbType && carbType.toLowerCase().includes('mikuni');
  const isKeihin = carbType && carbType.toLowerCase().includes('keihin');

  // Basisfaktor je Vergasertyp (Dellorto düst kleiner als Bing)
  let typeFactor = 1.0;
  if (isDellorto) typeFactor = 0.82;  // Dellorto HD ~18% kleiner
  else if (isGurtner) typeFactor = 0.95;
  else if (isMikuni) typeFactor = 1.1;
  else if (isKeihin) typeFactor = 1.15;

  // Grundformel: HD skaliert mit ccm * kw / carbSize
  // Kalibriert auf Praxiswerte
  const displacementFactor = ccm / 50;  // 50ccm = 1.0
  const powerFactor = kw / 1.5;         // 1.5kW = 1.0
  const carbFactor = 12 / carbSize;     // 12mm = 1.0, 14mm = 0.86

  let baseJet = 62 * displacementFactor * powerFactor * carbFactor * typeFactor;

  // Korrektur für 4-Takter (brauchen größere Düsen)
  if (engineType === '4T') {
    baseJet *= 1.25;
  }

  return baseJet;
}

/**
 * Luftfilter-Korrekturfaktor
 */
function getAirFilterFactor(airFilterId) {
  const filter = airFilterTypes.find(f => f.id === airFilterId);
  return filter ? filter.factor : 1.0;
}

/**
 * Auspuff-Korrekturfaktor
 */
function getExhaustFactor(exhaustId) {
  const exhaust = exhaustTypes.find(e => e.id === exhaustId);
  return exhaust ? exhaust.factor : 1.0;
}

/**
 * Höhenkorrektur (pro 1000m ~3-4% magerer)
 */
function getAltitudeFactor(altitude) {
  if (altitude <= 0) return 1.0;
  // Ca. 3.5% pro 1000m
  return 1 - (altitude / 1000) * 0.035;
}

/**
 * Temperaturkorrektur (kälter = fetter nötig)
 */
function getTemperatureFactor(temp) {
  // Bei 20°C = 1.0
  // Pro 10°C kälter: +2% Düse, pro 10°C wärmer: -2% Düse
  return 1 + (20 - temp) * 0.002;
}

/**
 * Luftfeuchtigkeitskorrektur (feuchter = magerer)
 */
function getHumidityFactor(humidity) {
  // Bei 50% = 1.0
  // Pro 10% mehr Feuchte: -0.5% Düse
  return 1 - (humidity - 50) * 0.0005;
}

/**
 * Nadelclip-Korrektur (beeinflusst Teillast, aber auch HD leicht)
 */
function getNeedleFactor(clipPosition) {
  // Position 1 (mager) -> HD kann etwas kleiner
  // Position 5 (fett) -> HD sollte etwas größer
  const factors = { 1: 0.98, 2: 1.0, 3: 1.02, 4: 1.04, 5: 1.06 };
  return factors[clipPosition] || 1.0;
}

/**
 * Rundet auf gängige Düsengrößen
 */
function roundToStandardJet(jet, carbType) {
  const isDellorto = carbType && carbType.toLowerCase().includes('dellorto');
  const isGurtner = carbType && carbType.toLowerCase().includes('gurtner');

  // Dellorto: 5er Schritte (50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100...)
  // Bing/Gurtner: 2er Schritte (60, 62, 64, 66, 68, 70, 72, 74, 76, 78, 80...)
  // Mikuni/Keihin: 2.5er oder 5er Schritte

  if (isDellorto) {
    return Math.round(jet / 5) * 5;
  } else if (isGurtner) {
    return Math.round(jet / 2) * 2;
  } else {
    // Standard: 2er Schritte (Bing)
    return Math.round(jet / 2) * 2;
  }
}

function getJetStep(carbType) {
  const isDellorto = carbType && carbType.toLowerCase().includes('dellorto');
  return isDellorto ? 5 : 2;
}

function getMinJet(carbSize, carbType) {
  const isDellorto = carbType && carbType.toLowerCase().includes('dellorto');
  if (isDellorto) {
    return carbSize <= 12 ? 40 : carbSize <= 14 ? 45 : 50;
  }
  return carbSize <= 12 ? 50 : carbSize <= 14 ? 58 : 65;
}

function getMaxJet(carbSize, carbType) {
  const isDellorto = carbType && carbType.toLowerCase().includes('dellorto');
  if (isDellorto) {
    return carbSize <= 12 ? 80 : carbSize <= 14 ? 95 : 120;
  }
  return carbSize <= 12 ? 90 : carbSize <= 14 ? 110 : 140;
}

/**
 * Berechnet Leerlaufdüse (LD/ND) - Faustregel: ca. 60-70% der HD
 */
export function calculateIdleJet(mainJet, carbType) {
  const isDellorto = carbType && carbType.toLowerCase().includes('dellorto');
  const factor = isDellorto ? 0.68 : 0.65;  // Dellorto LD etwas größer relativ
  return roundToStandardJet(Math.round(mainJet * factor), carbType);
}

/**
 * Empfiehlt Nadelposition basierend auf Setup
 */
export function recommendNeedleClip(params) {
  const { airFilter, exhaust, ccm, kw } = params;

  let score = 2; // Standard

  if (airFilter === 'sport' || airFilter === 'pod' || airFilter === 'racing') score += 0.5;
  if (exhaust === 'sport') score += 0.5;
  if (exhaust === 'racing') score += 1;
  if (ccm >= 70) score += 0.5;
  if (kw >= 3) score += 0.5;

  return Math.max(1, Math.min(5, Math.round(score)));
}

/**
 * Vollständige Bedüsungsempfehlung
 */
export function getFullJettingRecommendation(params) {
  const mainJetResult = calculateMainJet(params);
  const idleJet = calculateIdleJet(mainJetResult.value, params.carbType);
  const needleClip = params.needleClip || recommendNeedleClip(params);

  // Mischungsschraube (Luftschraube) - Grundeinstellung
  const mixtureScrew = getMixtureScrewBase(params.carbType);

  return {
    mainJet: mainJetResult.value,
    mainJetRange: mainJetResult.range,
    idleJet,
    needleClip,
    mixtureScrew,
    factors: mainJetResult.factors,
    baseJet: mainJetResult.baseJet,
    notes: generateNotes(params, mainJetResult.value, idleJet, needleClip)
  };
}

function getMixtureScrewBase(carbType) {
  const isDellorto = carbType && carbType.toLowerCase().includes('dellorto');
  const isGurtner = carbType && carbType.toLowerCase().includes('gurtner');

  if (isDellorto) return '1.5 - 2.0 Umdrehungen heraus';
  if (isGurtner) return '1.0 - 1.5 Umdrehungen heraus';
  return '1.5 - 2.0 Umdrehungen heraus'; // Bing Standard
}

function generateNotes(params, mainJet, idleJet, needleClip) {
  const notes = [];

  if (params.altitude > 500) {
    notes.push(`Höhenkorrektur: ${params.altitude}m → Düse um ${Math.round((1 - params.altitude/1000*0.035)*100)}% reduziert.`);
  }

  if (params.temperature < 10) {
    notes.push(`Kalte Temperaturen (${params.temperature}°C): Tendenziell 1-2 Düsengrößen fetter einstellen.`);
  } else if (params.temperature > 30) {
    notes.push(`Heiße Temperaturen (${params.temperature}°C): Tendenziell 1-2 Düsengrößen magerer einstellen.`);
  }

  if (params.airFilter === 'racing' || params.airFilter === 'pod') {
    notes.push('Offener Luftfilter: Vergaser zieht mehr Luft → deutlich fetter düsen! Kerzenbild genau prüfen.');
  }

  if (params.exhaust === 'racing') {
    notes.push('Racing-Auspuff: Starker Überströmeffekt → Hauptdüse deutlich größer wählen.');
  }

  if (params.ccm > 50) {
    notes.push(`${params.ccm}ccm Kit: Mindestens 14mm Vergaser empfohlen, besser 15-17mm (PHBG/VHST).`);
  }

  if (needleClip >= 4) {
    notes.push(`Nadel auf Position ${needleClip}: Sehr fett in Teillast. Bei Ruckeln/Verstopfen auf 3 zurück.`);
  }

  notes.push(`Startwerte: HD ${mainJet}, ND ${idleJet}, Nadel ${needleClip}. Immer nach Kerzenbild (hellbraun = optimal) feinjustieren!`);

  return notes;
}

/**
 * Validiert Eingabeparameter
 */
export function validateParams(params) {
  const errors = [];

  if (!params.ccm || params.ccm < 40 || params.ccm > 125) {
    errors.push('Hubraum muss zwischen 40 und 125 ccm liegen.');
  }

  if (!params.kw || params.kw < 0.5 || params.kw > 15) {
    errors.push('Leistung muss zwischen 0.5 und 15 kW liegen.');
  }

  if (!params.carbSize || params.carbSize < 10 || params.carbSize > 30) {
    errors.push('Vergasergröße muss zwischen 10 und 30 mm liegen.');
  }

  if (!params.carbType) {
    errors.push('Vergasertyp muss gewählt werden.');
  }

  return {
    valid: errors.length === 0,
    errors
  };
}
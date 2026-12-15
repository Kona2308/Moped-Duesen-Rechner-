/**
 * Berechnungsformeln für Vergaser-Bedüsung
 * Basiert auf physikalischen Grundlagen und Community-Erfahrungswerten
 * Unterstützt 2T und 4T, alle Vergaser-Typen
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
    needleClip = 3,
    engineType = '2T'
  } = params;

  // Basisdüse nach Hubraum, Leistung, Vergasergröße
  let baseJet = calculateBaseJet(ccm, kw, carbSize, carbType, engineType);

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

  // Auf gängige Düsengrößen runden (je nach Vergaser-Typ)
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
 * Berechnet Basisdüse nach Hubraum, Leistung, Vergasergröße, Motorart
 */
function calculateBaseJet(ccm, kw, carbSize, carbType, engineType) {
  const isDellorto = carbType && carbType.toLowerCase().includes('dellorto');
  const isGurtner = carbType && carbType.toLowerCase().includes('gurtner');
  const isMikuni = carbType && carbType.toLowerCase().includes('mikuni');
  const isKeihin = carbType && carbType.toLowerCase().includes('keihin');
  const isBing = carbType && carbType.toLowerCase().includes('bing');
  const isCV = carbType && (carbType.toLowerCase().includes('cvk') || carbType.toLowerCase().includes('cv '));
  const isPHBG = carbType && carbType.toLowerCase().includes('phbg');
  const isVHST = carbType && carbType.toLowerCase().includes('vhst');
  const isTM = carbType && carbType.toLowerCase().includes('tm');
  const isPWK = carbType && carbType.toLowerCase().includes('pwk');
  const isPJ = carbType && carbType.toLowerCase().includes('pj');

  // Basisfaktor je Vergasertyp (relativ zu Bing 12mm = 1.0)
  // Dellorto SHA düst ~18% kleiner als Bing
  // Dellorto PHBG ~10% kleiner als Bing (aber größerer Durchlass)
  // VHST/VHSB ~Bing-Niveau
  // Mikuni VM ~5% größer
  // Keihin PWK/PJ ~15% größer
  // CV Vergaser brauchen größere HD wegen konstanter Geschwindigkeit
  let typeFactor = 1.0;
  if (isDellorto && !isPHBG && !isVHST && !isVHSB) typeFactor = 0.82;     // SHA, PHVA
  else if (isPHBG) typeFactor = 0.90;                                        // PHBG
  else if (isVHST || isVHSB) typeFactor = 0.95;                              // VHST/VHSB
  else if (isGurtner) typeFactor = 0.95;
  else if (isMikuni) typeFactor = 1.05;
  else if (isKeihin) typeFactor = isCV ? 1.15 : 1.12;                        // CV braucht mehr
  else if (isPWK || isPJ) typeFactor = 1.12;
  else if (isTM) typeFactor = 1.08;
  else if (isBing) typeFactor = 1.0;

  // Grundformel: HD skaliert mit ccm * kw / carbSize
  // Kalibriert auf Praxiswerte: 50ccm 2T 1.5kW 12mm Bing = ~62 HD
  const displacementFactor = ccm / 50;
  const powerFactor = kw / 1.5;
  const carbFactor = 12 / carbSize;

  let baseJet = 62 * displacementFactor * powerFactor * carbFactor * typeFactor;

  // Korrektur für 4-Takter (brauchen größere Düsen wegen anderer Strömung)
  if (engineType === '4T') {
    baseJet *= 1.25;
  }

  // Korrektur für sehr große Vergaser (nicht-linear)
  if (carbSize >= 28) {
    baseJet *= 1.08; // Große Flachschieber brauchen leicht mehr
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
 * Höhenkorrektur (pro 1000m ~3.5% magerer)
 */
function getAltitudeFactor(altitude) {
  if (altitude <= 0) return 1.0;
  return 1 - (altitude / 1000) * 0.035;
}

/**
 * Temperaturkorrektur (kälter = fetter nötig)
 * Basis 20°C = 1.0, pro 10°C kälter +2%, pro 10°C wärmer -2%
 */
function getTemperatureFactor(temp) {
  return 1 + (20 - temp) * 0.002;
}

/**
 * Luftfeuchtigkeitskorrektur (feuchter = magerer)
 * Basis 50% = 1.0, pro 10% mehr Feuchte -0.5%
 */
function getHumidityFactor(humidity) {
  return 1 - (humidity - 50) * 0.0005;
}

/**
 * Nadelclip-Korrektur (beeinflusst Teillast, aber auch HD leicht)
 * Position 1 (mager) -> HD kann etwas kleiner
 * Position 5 (fett) -> HD sollte etwas größer
 */
function getNeedleFactor(clipPosition) {
  const factors = { 1: 0.97, 2: 0.99, 3: 1.0, 4: 1.02, 5: 1.04 };
  return factors[clipPosition] || 1.0;
}

/**
 * Rundet auf gängige Düsengrößen je Vergaser-Typ
 * Unterstützt auch Zwischenschritte (15.5, 16.5, etc.) für Mikuni VM
 */
function roundToStandardJet(jet, carbType) {
  const isDellorto = carbType && carbType.toLowerCase().includes('dellorto');
  const isGurtner = carbType && carbType.toLowerCase().includes('gurtner');
  const isMikuni = carbType && carbType.toLowerCase().includes('mikuni');
  const isKeihin = carbType && carbType.toLowerCase().includes('keihin');
  const isPWK = carbType && carbType.toLowerCase().includes('pwk');
  const isPJ = carbType && carbType.toLowerCase().includes('pj');
  const isCV = carbType && (carbType.toLowerCase().includes('cvk') || carbType.toLowerCase().includes('cv '));
  const isPolini = carbType && carbType.toLowerCase().includes('polini');

  // Dellorto SHA/PHVA/PHBG/VHST/VHSB/Polini: 5er Schritte
  // Dellorto VHB: 2er oder 5er
  // Gurtner: 2er (wie Bing)
  // Mikuni VM (Rundschieber): 2.5er Schritte -> erlaubt 15.5, 16.5, 17.5 etc.
  // Mikuni TM/BSR: 5er
  // Keihin PWK/PJ: 5er
  // Keihin CVK: 5er
  // Keihin PB: 2.5er
  // Bing: 2er
  // Walbro: 2er
  // Polini: wie Dellorto (5er Schritte)

  if (isDellorto || isPolini) {
    return Math.round(jet / 5) * 5;
  } else if (isGurtner) {
    return Math.round(jet / 2) * 2;
  } else if (isMikuni && !carbType.toLowerCase().includes('tm') && !carbType.toLowerCase().includes('bsr')) {
    // VM Serie: 2.5er Schritte (z.B. 140, 142.5, 145, 147.5...)
    // Für kleine Vergaser auch 0.5er Schritte möglich (15.5, 16.5)
    return Math.round(jet / 2.5) * 2.5;
  } else if (isKeihin) {
    if (isCV || isPWK || isPJ) {
      return Math.round(jet / 5) * 5;
    } else {
      // PB Serie: 2.5er
      return Math.round(jet / 2.5) * 2.5;
    }
  } else {
    // Bing, Walbro, Standard: 2er
    return Math.round(jet / 2) * 2;
  }
}

function getJetStep(carbType) {
  const isDellorto = carbType && carbType.toLowerCase().includes('dellorto');
  const isPolini = carbType && carbType.toLowerCase().includes('polini');
  const isMikuni = carbType && carbType.toLowerCase().includes('mikuni');
  const isKeihin = carbType && carbType.toLowerCase().includes('keihin');
  const isCV = carbType && (carbType.toLowerCase().includes('cvk') || carbType.toLowerCase().includes('cv '));
  const isPWK = carbType && carbType.toLowerCase().includes('pwk');
  const isPJ = carbType && carbType.toLowerCase().includes('pj');

  if (isDellorto || isPolini) return 5;
  if (isMikuni && !carbType.toLowerCase().includes('tm') && !carbType.toLowerCase().includes('bsr')) return 2.5;
  if (isKeihin && (isCV || isPWK || isPJ)) return 5;
  if (isKeihin) return 2.5;
  return 2;
}

function getMinJet(carbSize, carbType) {
  const isDellorto = carbType && carbType.toLowerCase().includes('dellorto');
  if (isDellorto) {
    return carbSize <= 12 ? 40 : carbSize <= 14 ? 45 : carbSize <= 17 ? 50 : carbSize <= 21 ? 55 : 60;
  }
  return carbSize <= 12 ? 50 : carbSize <= 14 ? 58 : carbSize <= 17 ? 65 : carbSize <= 21 ? 72 : 80;
}

function getMaxJet(carbSize, carbType) {
  const isDellorto = carbType && carbType.toLowerCase().includes('dellorto');
  if (isDellorto) {
    return carbSize <= 12 ? 80 : carbSize <= 14 ? 95 : carbSize <= 17 ? 110 : carbSize <= 21 ? 130 : 160;
  }
  return carbSize <= 12 ? 90 : carbSize <= 14 ? 110 : carbSize <= 17 ? 130 : carbSize <= 21 ? 150 : 180;
}

/**
 * Berechnet Leerlaufdüse (LD/ND) - Faustregel: ca. 60-70% der HD
 * Dellorto/Polini: ~68%, Bing/Gurtner: ~65%, Mikuni/Keihin: ~62%
 */
export function calculateIdleJet(mainJet, carbType) {
  const isDellorto = carbType && carbType.toLowerCase().includes('dellorto');
  const isPolini = carbType && carbType.toLowerCase().includes('polini');
  const isMikuni = carbType && carbType.toLowerCase().includes('mikuni');
  const isKeihin = carbType && carbType.toLowerCase().includes('keihin');

  let factor = 0.65; // Bing/Gurtner Standard
  if (isDellorto || isPolini) factor = 0.68;
  else if (isMikuni || isKeihin) factor = 0.62;

  return roundToStandardJet(Math.round(mainJet * factor), carbType);
}

/**
 * Empfiehlt Nadelposition basierend auf Setup
 */
export function recommendNeedleClip(params) {
  const { airFilter, exhaust, ccm, kw, carbSize } = params;

  let score = 3; // Standard Mitte

  if (airFilter === 'sport' || airFilter === 'pod') score += 0.5;
  if (airFilter === 'racing') score += 1;
  if (exhaust === 'sport') score += 0.5;
  if (exhaust === 'racing') score += 1;
  if (ccm >= 70) score += 0.5;
  if (ccm >= 80) score += 0.5;
  if (kw >= 3) score += 0.5;
  if (kw >= 4) score += 0.5;
  if (carbSize >= 19) score += 0.5;
  if (carbSize >= 24) score += 0.5;

  return Math.max(1, Math.min(5, Math.round(score)));
}

/**
 * Mischungsschraube Grundeinstellung
 */
function getMixtureScrewBase(carbType) {
  const isDellorto = carbType && carbType.toLowerCase().includes('dellorto');
  const isPolini = carbType && carbType.toLowerCase().includes('polini');
  const isGurtner = carbType && carbType.toLowerCase().includes('gurtner');
  const isMikuni = carbType && carbType.toLowerCase().includes('mikuni');
  const isKeihin = carbType && carbType.toLowerCase().includes('keihin');

  if (isDellorto || isPolini) return '1.5 – 2.0 Umdrehungen heraus';
  if (isGurtner) return '1.0 – 1.5 Umdrehungen heraus';
  if (isMikuni) return '1.0 – 1.5 Umdrehungen heraus';
  if (isKeihin) return '1.5 – 2.0 Umdrehungen heraus';
  return '1.5 – 2.0 Umdrehungen heraus'; // Bing Standard
}

/**
 * Vollständige Bedüsungsempfehlung
 */
export function getFullJettingRecommendation(params) {
  const mainJetResult = calculateMainJet(params);
  const idleJet = calculateIdleJet(mainJetResult.value, params.carbType);
  const needleClip = params.needleClip || recommendNeedleClip(params);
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

function generateNotes(params, mainJet, idleJet, needleClip) {
  const notes = [];

  if (params.altitude > 500) {
    notes.push(`[ALT] Höhenkorrektur: ${params.altitude}m → Düse um ${Math.round((1 - params.altitude/1000*0.035)*100)}% reduziert.`);
  }

  if (params.temperature < 10) {
    notes.push(`[TEMP] Kalte Temperaturen (${params.temperature}°C): Tendenziell 1-2 Düsengrößen fetter einstellen.`);
  } else if (params.temperature > 30) {
    notes.push(`[TEMP] Heiße Temperaturen (${params.temperature}°C): Tendenziell 1-2 Düsengrößen magerer einstellen.`);
  }

  if (params.airFilter === 'racing' || params.airFilter === 'pod') {
    notes.push('[AIR] Offener Luftfilter: Vergaser zieht mehr Luft → deutlich fetter düsen! Kerzenbild genau prüfen.');
  }

  if (params.exhaust === 'racing') {
    notes.push('[EXH] Racing-Auspuff: Starker Überströmeffekt → Hauptdüse deutlich größer wählen.');
  }

  if (params.ccm > 50) {
    notes.push(`[KIT] ${params.ccm}ccm Kit: Mindestens ${params.ccm >= 80 ? '21-24mm' : '17-19mm'} Vergaser empfohlen (PHBG/VHST/TM).`);
  }

  if (needleClip >= 4) {
    notes.push(`[NEEDLE] Nadel auf Position ${needleClip}: Sehr fett in Teillast. Bei Ruckeln/Verstopfen auf 3 zurück.`);
  }

  if (params.engineType === '4T') {
    notes.push('[4T] 4-Takter: Andere Abstimmung! Leerlaufdüse wichtiger, Hauptdüse größer. Kein Gemischölen.');
  }

  const carbType = params.carbType || '';
  if (carbType.toLowerCase().includes('cvk') || carbType.toLowerCase().includes('cv ')) {
    notes.push('[CV] CV-Vergaser (Constant Velocity): Andere Charakteristik. Mischungsschraube sehr empfindlich!');
  }
  if (carbType.toLowerCase().includes('polini')) {
    notes.push('[POLINI] Polini Vergaser: Dellorto-kompatible Düsen (5er Schritte). CP-Serie = PHBG kompatibel.');
  }
  if (carbType.toLowerCase().includes('mikuni vm')) {
    notes.push('[MIKUNI VM] Rundschieber: 2.5er HD-Schritte (z.B. 140, 142.5, 145...). Zwischenschritte möglich!');
  }

  notes.push(`[OK] Startwerte: HD ${mainJet}, ND ${idleJet}, Nadel ${needleClip}. Immer nach Kerzenbild (hellbraun = optimal) feinjustieren!`);

  return notes;
}

/**
 * Validiert Eingabeparameter
 */
export function validateParams(params) {
  const errors = [];

  if (!params.ccm || params.ccm < 40 || params.ccm > 200) {
    errors.push('Hubraum muss zwischen 40 und 200 ccm liegen.');
  }

  if (!params.kw || params.kw < 0.5 || params.kw > 25) {
    errors.push('Leistung muss zwischen 0.5 und 25 kW liegen.');
  }

  if (!params.carbSize || params.carbSize < 10 || params.carbSize > 50) {
    errors.push('Vergasergröße muss zwischen 10 und 50 mm liegen.');
  }

  if (!params.carbType) {
    errors.push('Vergasertyp muss gewählt werden.');
  }

  return {
    valid: errors.length === 0,
    errors
  };
}
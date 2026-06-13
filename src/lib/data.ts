// UrbanPulse AI — Synthetic Data Engine
// Generates realistic environmental time-series data for all city zones

export const CITY_ZONES = [
  { id: 'Z1', name: 'Downtown Core', lat: 28.6139, lng: 77.2090, type: 'commercial', risk: 'high' },
  { id: 'Z2', name: 'Industrial Belt', lat: 28.6300, lng: 77.2200, type: 'industrial', risk: 'critical' },
  { id: 'Z3', name: 'Green Suburbs', lat: 28.5900, lng: 77.1900, type: 'residential', risk: 'low' },
  { id: 'Z4', name: 'Tech Corridor', lat: 28.6200, lng: 77.3500, type: 'mixed', risk: 'medium' },
  { id: 'Z5', name: 'Transport Hub', lat: 28.6450, lng: 77.2500, type: 'transport', risk: 'high' },
  { id: 'Z6', name: 'Old City', lat: 28.6500, lng: 77.2300, type: 'heritage', risk: 'medium' },
];

export const AQI_CATEGORIES = [
  { range: [0, 50], label: 'Good', color: '#00d4aa', bg: 'rgba(0,212,170,0.1)' },
  { range: [51, 100], label: 'Moderate', color: '#eab308', bg: 'rgba(234,179,8,0.1)' },
  { range: [101, 150], label: 'Unhealthy (Sensitive)', color: '#f97316', bg: 'rgba(249,115,22,0.1)' },
  { range: [151, 200], label: 'Unhealthy', color: '#ef4444', bg: 'rgba(239,68,68,0.1)' },
  { range: [201, 300], label: 'Very Unhealthy', color: '#a855f7', bg: 'rgba(168,85,247,0.1)' },
  { range: [301, 500], label: 'Hazardous', color: '#7c3aed', bg: 'rgba(124,58,237,0.1)' },
];

export function getAQICategory(aqi: number) {
  return AQI_CATEGORIES.find(c => aqi >= c.range[0] && aqi <= c.range[1]) || AQI_CATEGORIES[0];
}

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function generateDailyPattern(hour: number, base: number, amplitude: number) {
  // Morning peak (8-10am), evening peak (6-8pm)
  const morningPeak = Math.exp(-Math.pow(hour - 9, 2) / 8);
  const eveningPeak = Math.exp(-Math.pow(hour - 19, 2) / 8);
  return base + amplitude * (morningPeak + eveningPeak * 0.8);
}

export function generateAQIData(days = 30) {
  const data = [];
  const now = new Date();
  const baselines = { Z1: 145, Z2: 220, Z3: 72, Z4: 118, Z5: 168, Z6: 135 };

  for (let d = days - 1; d >= 0; d--) {
    const date = new Date(now);
    date.setDate(date.getDate() - d);
    const dateStr = date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });

    const weekendFactor = (date.getDay() === 0 || date.getDay() === 6) ? 0.8 : 1.0;
    const seasonFactor = 1 + 0.2 * Math.sin((date.getMonth() / 12) * 2 * Math.PI);
    const noise = (seededRandom(d * 7) - 0.5) * 30;

    const point: Record<string, unknown> = { date: dateStr, fullDate: date.toISOString() };
    Object.entries(baselines).forEach(([zone, base]) => {
      const val = Math.max(20, Math.round(base * weekendFactor * seasonFactor + noise));
      point[zone] = val;
      point[`${zone}_predicted`] = Math.max(20, Math.round(val * (1 + (seededRandom(d + 100) - 0.48) * 0.1)));
    });
    data.push(point);
  }
  return data;
}

export function generateHourlyAQI(zone = 'Z1', hoursBack = 24) {
  const data = [];
  const now = new Date();
  const baselines: Record<string, number> = { Z1: 145, Z2: 220, Z3: 72, Z4: 118, Z5: 168, Z6: 135 };
  const base = baselines[zone] || 145;

  for (let h = hoursBack - 1; h >= 0; h--) {
    const time = new Date(now);
    time.setHours(time.getHours() - h);
    const hour = time.getHours();
    const actual = Math.max(20, Math.round(generateDailyPattern(hour, base * 0.7, base * 0.5) + (seededRandom(h * 3) - 0.5) * 25));
    const predicted = Math.max(20, Math.round(actual * (1 + (seededRandom(h + 50) - 0.48) * 0.08)));
    const isAnomaly = actual > base * 1.6 && seededRandom(h * 11) > 0.85;

    data.push({
      time: time.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      actual,
      predicted,
      isAnomaly,
      zone,
    });
  }
  return data;
}

export function generateEnergyData(days = 30) {
  const data = [];
  const now = new Date();

  for (let d = days - 1; d >= 0; d--) {
    const date = new Date(now);
    date.setDate(date.getDate() - d);
    const dateStr = date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
    const weekendFactor = (date.getDay() === 0 || date.getDay() === 6) ? 0.75 : 1.0;
    const noise = (seededRandom(d * 13) - 0.5) * 200;
    const base = 3200;

    data.push({
      date: dateStr,
      consumption: Math.round(base * weekendFactor + noise),
      renewable: Math.round(base * 0.28 * weekendFactor + noise * 0.3),
      target: Math.round(base * 0.85),
      predicted: Math.round(base * weekendFactor * (1 + (seededRandom(d + 200) - 0.49) * 0.06) + noise * 0.8),
    });
  }
  return data;
}

export function generateCarbonData(days = 30) {
  const data = [];
  const now = new Date();

  for (let d = days - 1; d >= 0; d--) {
    const date = new Date(now);
    date.setDate(date.getDate() - d);
    const dateStr = date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
    const trend = 1 - (d / days) * 0.05; // slight downward trend
    const noise = (seededRandom(d * 17) - 0.5) * 80;

    data.push({
      date: dateStr,
      transport: Math.round(820 * trend + noise * 0.4),
      industry: Math.round(1450 * trend + noise * 0.6),
      residential: Math.round(380 * trend + noise * 0.2),
      commercial: Math.round(290 * trend + noise * 0.15),
      total: 0,
      predicted: 0,
    });
    data[data.length - 1].total = data[data.length - 1].transport + data[data.length - 1].industry + data[data.length - 1].residential + data[data.length - 1].commercial;
    data[data.length - 1].predicted = Math.round(data[data.length - 1].total * (1 + (seededRandom(d + 300) - 0.49) * 0.07));
  }
  return data;
}

export function generateForecastData(days = 7) {
  const data = [];
  const now = new Date();
  const baseAQI = 155;
  const baseEnergy = 3200;
  const baseCarbon = 2940;

  for (let d = 0; d < days; d++) {
    const date = new Date(now);
    date.setDate(date.getDate() + d);
    const dateStr = date.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' });
    const weekendFactor = (date.getDay() === 0 || date.getDay() === 6) ? 0.82 : 1.0;
    const uncertainty = d * 0.03;

    data.push({
      date: dateStr,
      aqi: Math.round(baseAQI * weekendFactor * (1 + (seededRandom(d * 31) - 0.5) * 0.1)),
      aqiUpper: Math.round(baseAQI * weekendFactor * (1 + uncertainty + 0.08)),
      aqiLower: Math.round(baseAQI * weekendFactor * (1 - uncertainty - 0.04)),
      energy: Math.round(baseEnergy * weekendFactor * (1 + (seededRandom(d * 37) - 0.5) * 0.08)),
      carbon: Math.round(baseCarbon * weekendFactor * (1 + (seededRandom(d * 41) - 0.5) * 0.09)),
      confidence: Math.round(92 - d * 3.5),
    });
  }
  return data;
}

export function generateAnomalies() {
  return [
    {
      id: 'AN-001',
      zone: 'Z2',
      zoneName: 'Industrial Belt',
      type: 'carbon_spike',
      label: 'Carbon Emission Spike',
      severity: 'critical',
      value: 342,
      baseline: 220,
      deviation: '+55.5%',
      time: '09:23 AM',
      message: 'Industrial zone carbon readings 3.2x above baseline. Possible unplanned emission event.',
      resolved: false,
    },
    {
      id: 'AN-002',
      zone: 'Z5',
      zoneName: 'Transport Hub',
      type: 'energy_anomaly',
      label: 'Unusual Energy Surge',
      severity: 'warning',
      value: 4850,
      baseline: 3200,
      deviation: '+51.6%',
      time: '08:45 AM',
      message: 'Transport hub energy consumption 51% above expected. Check HVAC and lighting systems.',
      resolved: false,
    },
    {
      id: 'AN-003',
      zone: 'Z1',
      zoneName: 'Downtown Core',
      type: 'aqi_spike',
      label: 'AQI Unhealthy Threshold Exceeded',
      severity: 'warning',
      value: 187,
      baseline: 145,
      deviation: '+29%',
      time: '07:58 AM',
      message: 'AQI crossed unhealthy threshold. Morning traffic congestion likely cause.',
      resolved: true,
    },
    {
      id: 'AN-004',
      zone: 'Z3',
      zoneName: 'Green Suburbs',
      type: 'positive',
      label: 'Record Low Emissions',
      severity: 'positive',
      value: 48,
      baseline: 72,
      deviation: '-33.3%',
      time: '06:15 AM',
      message: 'Green suburbs achieved record low AQI. Solar generation at peak efficiency.',
      resolved: false,
    },
  ];
}

export function generateZoneStats() {
  return [
    { id: 'Z1', name: 'Downtown Core', aqi: 145, carbon: 820, energy: 1240, trend: 'up', score: 62 },
    { id: 'Z2', name: 'Industrial Belt', aqi: 220, carbon: 1450, energy: 2100, trend: 'up', score: 28 },
    { id: 'Z3', name: 'Green Suburbs', aqi: 72, carbon: 180, energy: 420, trend: 'down', score: 84 },
    { id: 'Z4', name: 'Tech Corridor', aqi: 118, carbon: 290, energy: 680, trend: 'stable', score: 71 },
    { id: 'Z5', name: 'Transport Hub', aqi: 168, carbon: 560, energy: 1890, trend: 'up', score: 45 },
    { id: 'Z6', name: 'Old City', aqi: 135, carbon: 340, energy: 520, trend: 'down', score: 58 },
  ];
}

// What-If Calculation Engine (Physics-based + ML-adjusted)
export interface WhatIfInputs {
  solarPanels: number;      // number of panels (250W each)
  evBusPercent: number;     // % of buses converted to EV
  treesPlanted: number;     // number of trees
  industrialLimit: number;  // % reduction in industrial output cap
  ledStreetlights: number;  // % of streetlights converted to LED
}

export interface WhatIfResults {
  carbonReduction: number;     // tons CO₂/year
  carbonReductionPct: number;
  energySavings: number;       // MWh/year
  energySavingsPct: number;
  costSavings: number;         // ₹ Lakhs/year
  aqiImprovement: number;      // AQI points
  treesAbsorption: number;     // tons CO₂/year from trees
  implementationCost: number;  // ₹ Crores
  paybackYears: number;
  sustainabilityScore: number;
}

export function calculateWhatIf(inputs: WhatIfInputs): WhatIfResults {
  const { solarPanels, evBusPercent, treesPlanted, industrialLimit, ledStreetlights } = inputs;

  // Solar: 250W panel, 5 peak sun hours/day, 365 days
  const solarEnergyMWh = (solarPanels * 0.25 * 5 * 365) / 1000;
  const solarCarbonTons = solarEnergyMWh * 0.82; // India grid emission factor: 0.82 tCO2/MWh
  const solarCostSavingsLakh = solarEnergyMWh * 7 / 100; // ₹7/kWh
  const solarInstallCost = (solarPanels * 45000) / 1e7; // ₹45k per panel → crores

  // EV Buses: avg city bus = 80L diesel/day, 365 days, 40 buses total
  const busCount = Math.round(40 * evBusPercent / 100);
  const fuelSavedL = busCount * 80 * 365;
  const evCarbonTons = fuelSavedL * 2.68 / 1000; // 2.68 kg CO2/L diesel
  const evCostSavingsLakh = (fuelSavedL * 85 - busCount * 365 * 400) / 1e5; // diesel vs electric cost
  const evInstallCost = (busCount * 8500000) / 1e7; // ₹85L per EV bus

  // Trees: avg tree absorbs 21kg CO2/year
  const treesCarbonTons = (treesPlanted * 21) / 1000;
  const treesInstallCost = (treesPlanted * 500) / 1e7; // ₹500 per tree

  // Industrial limit: proportional reduction
  const industrialCarbonTons = 1450 * 365 * (industrialLimit / 100) * 0.001;
  const industrialEnergy = 2100 * 365 * (industrialLimit / 100) * 0.001;

  // LED streetlights: 40W LED vs 150W sodium
  const streetlightCount = Math.round(15000 * ledStreetlights / 100);
  const ledEnergySavingsMWh = (streetlightCount * (150 - 40) * 10 * 365) / 1e6; // 10h/day
  const ledCarbonTons = ledEnergySavingsMWh * 0.82;
  const ledCostSavingsLakh = ledEnergySavingsMWh * 7 / 100;
  const ledInstallCost = (streetlightCount * 3000) / 1e7;

  const totalCarbon = solarCarbonTons + evCarbonTons + treesCarbonTons + industrialCarbonTons + ledCarbonTons;
  const totalEnergy = solarEnergyMWh + industrialEnergy + ledEnergySavingsMWh;
  const totalCostSavings = solarCostSavingsLakh + evCostSavingsLakh + ledCostSavingsLakh;
  const totalInstallCost = solarInstallCost + evInstallCost + treesInstallCost + ledInstallCost;

  const baselineCarbon = 2940 * 365 * 0.001; // tons/year (from daily data * 365 / 1000)
  const baselineEnergy = 3200 * 365 / 1000; // MWh/year

  const aqiImprovement = Math.round((totalCarbon / baselineCarbon) * 45 + (treesCarbonTons / 5));

  const sustainabilityScore = Math.min(100, Math.round(
    (totalCarbon / baselineCarbon) * 30 +
    (totalEnergy / baselineEnergy) * 25 +
    (treesPlanted / 10000) * 15 +
    (evBusPercent / 100) * 20 +
    (ledStreetlights / 100) * 10
  ));

  return {
    carbonReduction: Math.round(totalCarbon),
    carbonReductionPct: Math.round((totalCarbon / baselineCarbon) * 100 * 10) / 10,
    energySavings: Math.round(totalEnergy),
    energySavingsPct: Math.round((totalEnergy / baselineEnergy) * 100 * 10) / 10,
    costSavings: Math.round(totalCostSavings * 10) / 10,
    aqiImprovement: Math.min(aqiImprovement, 80),
    treesAbsorption: Math.round(treesCarbonTons * 10) / 10,
    implementationCost: Math.round(totalInstallCost * 10) / 10,
    paybackYears: totalCostSavings > 0 ? Math.round((totalInstallCost * 100 / totalCostSavings) * 10) / 10 : 0,
    sustainabilityScore,
  };
}

export const KPI_DATA = {
  predictionAccuracy: 87.3,
  energySavingsPotential: 19.4,
  anomalyPrecision: 91.8,
  cityCarbonToday: 2847,
  cityAQIAvg: 143,
  renewableShare: 28.4,
  activeAlerts: 2,
  zonesMonitored: 6,
};

export const AI_SUGGESTIONS = [
  {
    id: 1,
    zone: 'Industrial Belt',
    priority: 'critical',
    icon: '🏭',
    title: 'Immediate Emission Control Required',
    description: 'Industrial Zone 2 is 55% above safe emission thresholds. Recommend enforcing operational curfew between 11 PM–5 AM and requiring scrubber upgrades within 30 days.',
    impact: 'Estimated 340 tons CO₂/month reduction',
    kpi: '-23% Zone 2 carbon',
  },
  {
    id: 2,
    zone: 'Transport Hub',
    priority: 'high',
    icon: '🚌',
    title: 'EV Bus Fleet Conversion — Phase 1',
    description: 'Convert 30% of diesel buses to electric on Routes 12, 45, and 67 (highest frequency, highest emission routes). Partner with BEST/DTC for bulk procurement.',
    impact: 'Estimated ₹2.1 Cr annual fuel savings + 180 tons CO₂/year',
    kpi: '-18% transport emissions',
  },
  {
    id: 3,
    zone: 'Downtown Core',
    priority: 'high',
    icon: '☀️',
    title: 'Rooftop Solar Mandate for Commercial Buildings',
    description: 'AI analysis shows 847 commercial buildings with suitable roof area (>200 sq.m). Mandatory solar installation with 5-year payback via net metering would offset 890 MWh/year.',
    impact: '890 MWh/year clean energy + ₹62L annual savings',
    kpi: '+31% renewable share',
  },
  {
    id: 4,
    zone: 'Green Suburbs',
    priority: 'medium',
    icon: '🌳',
    title: 'Urban Forest Expansion Program',
    description: 'Zone 3 has 12 km² of available green corridors. Planting 8,000 native trees (neem, peepal, banyan) creates carbon sinks and reduces urban heat island by 1.8°C.',
    impact: '168 tons CO₂ absorbed/year + 2°C temperature reduction',
    kpi: '+12% urban green cover',
  },
  {
    id: 5,
    zone: 'All Zones',
    priority: 'medium',
    icon: '💡',
    title: 'Smart LED Streetlight Grid',
    description: 'Replace 15,000 sodium vapor streetlights with sensor-enabled LED systems. Motion-adaptive dimming reduces consumption by 65% vs current. ROI in 2.8 years.',
    impact: '4,600 MWh/year energy saved + ₹3.2 Cr annual savings',
    kpi: '-65% street lighting energy',
  },
];

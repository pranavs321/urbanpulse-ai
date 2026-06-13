'use client';

import { useState, useEffect } from 'react';
import { calculateWhatIf, WhatIfInputs } from '@/lib/data';
import { AnimatedCounter } from './AnimatedCounter';

const DEFAULT_INPUTS: WhatIfInputs = {
  solarPanels: 0,
  evBusPercent: 0,
  treesPlanted: 0,
  industrialLimit: 0,
  ledStreetlights: 0,
};

interface SliderConfig {
  key: keyof WhatIfInputs;
  label: string;
  icon: string;
  min: number;
  max: number;
  step: number;
  unit: string;
  description: string;
  color: string;
}

const SLIDERS: SliderConfig[] = [
  {
    key: 'solarPanels',
    label: 'Rooftop Solar Panels',
    icon: '☀️',
    min: 0,
    max: 5000,
    step: 100,
    unit: 'panels',
    description: '250W panels on commercial rooftops',
    color: '#eab308',
  },
  {
    key: 'evBusPercent',
    label: 'Electric Bus Conversion',
    icon: '🚌',
    min: 0,
    max: 100,
    step: 5,
    unit: '%',
    description: '% of city bus fleet converted to EV',
    color: '#0ea5e9',
  },
  {
    key: 'treesPlanted',
    label: 'Urban Trees Planted',
    icon: '🌳',
    min: 0,
    max: 50000,
    step: 500,
    unit: 'trees',
    description: 'Native trees in green corridors',
    color: '#00d4aa',
  },
  {
    key: 'industrialLimit',
    label: 'Industrial Emission Cap',
    icon: '🏭',
    min: 0,
    max: 40,
    step: 2,
    unit: '%',
    description: '% reduction in industrial emission cap',
    color: '#ef4444',
  },
  {
    key: 'ledStreetlights',
    label: 'LED Streetlight Rollout',
    icon: '💡',
    min: 0,
    max: 100,
    step: 5,
    unit: '%',
    description: '% of streetlights upgraded to LED',
    color: '#a855f7',
  },
];

const PRESETS = [
  {
    name: 'Green Push',
    icon: '🌿',
    inputs: { solarPanels: 2000, evBusPercent: 30, treesPlanted: 10000, industrialLimit: 0, ledStreetlights: 60 },
  },
  {
    name: 'Industrial Clamp',
    icon: '🔒',
    inputs: { solarPanels: 0, evBusPercent: 0, treesPlanted: 0, industrialLimit: 30, ledStreetlights: 0 },
  },
  {
    name: 'Full Sustainable',
    icon: '🏆',
    inputs: { solarPanels: 5000, evBusPercent: 80, treesPlanted: 30000, industrialLimit: 35, ledStreetlights: 100 },
  },
  {
    name: 'Reset',
    icon: '↺',
    inputs: { solarPanels: 0, evBusPercent: 0, treesPlanted: 0, industrialLimit: 0, ledStreetlights: 0 },
  },
];

export default function WhatIfSimulator() {
  const [inputs, setInputs] = useState<WhatIfInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState(calculateWhatIf(DEFAULT_INPUTS));
  const [isCalculating, setIsCalculating] = useState(false);

  useEffect(() => {
    setIsCalculating(true);
    const timer = setTimeout(() => {
      setResults(calculateWhatIf(inputs));
      setIsCalculating(false);
    }, 150);
    return () => clearTimeout(timer);
  }, [inputs]);

  const handleSlider = (key: keyof WhatIfInputs, value: number) => {
    setInputs(prev => ({ ...prev, [key]: value }));
  };

  const hasAnyInput = Object.values(inputs).some(v => v > 0);

  return (
    <div className="glass-card-static p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-1">
        <div>
          <h3 className="font-bold text-base flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
            <span>🎮</span>
            What-If Scenario Simulator
          </h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
            Simulate sustainability interventions • AI calculates projected impact in real-time
          </p>
        </div>
        {isCalculating && <div className="spinner" />}
      </div>

      {/* Presets */}
      <div className="flex gap-2 mt-3 mb-5 flex-wrap">
        {PRESETS.map(preset => (
          <button
            key={preset.name}
            onClick={() => setInputs(preset.inputs as WhatIfInputs)}
            className="btn-secondary text-xs px-3 py-1.5 flex items-center gap-1"
            style={{ borderRadius: 8 }}
          >
            {preset.icon} {preset.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sliders */}
        <div className="space-y-5">
          {SLIDERS.map(slider => (
            <div key={slider.key}>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                  <span>{slider.icon}</span> {slider.label}
                </label>
                <span className="font-bold text-sm" style={{ color: slider.color }}>
                  {inputs[slider.key].toLocaleString('en-IN')} {slider.unit}
                </span>
              </div>
              <input
                type="range"
                min={slider.min}
                max={slider.max}
                step={slider.step}
                value={inputs[slider.key]}
                onChange={e => handleSlider(slider.key, Number(e.target.value))}
                style={{
                  background: `linear-gradient(to right, ${slider.color} ${(inputs[slider.key] / slider.max) * 100}%, rgba(255,255,255,0.08) ${(inputs[slider.key] / slider.max) * 100}%)`,
                }}
              />
              <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{slider.description}</p>
            </div>
          ))}
        </div>

        {/* Results Panel */}
        <div>
          {!hasAnyInput ? (
            <div className="flex flex-col items-center justify-center h-full gap-3 py-8">
              <span className="text-4xl">🎯</span>
              <p className="text-sm text-center" style={{ color: 'var(--text-muted)' }}>
                Move the sliders to simulate sustainability interventions and see the projected impact instantly.
              </p>
              <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>
                Or try a preset: <strong style={{ color: 'var(--accent-green)' }}>Green Push</strong>, <strong style={{ color: 'var(--accent-green)' }}>Full Sustainable</strong>
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {/* Score */}
              <div className="whatif-result text-center">
                <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>Sustainability Impact Score</p>
                <p className="text-5xl font-black gradient-text">
                  <AnimatedCounter value={results.sustainabilityScore} />
                </p>
                <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>out of 100</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl" style={{ background: 'rgba(0,212,170,0.06)', border: '1px solid rgba(0,212,170,0.15)' }}>
                  <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>🌍 Carbon Reduced</p>
                  <p className="text-xl font-bold" style={{ color: '#00d4aa' }}>
                    <AnimatedCounter value={results.carbonReduction} />
                    <span className="text-sm ml-1">t CO₂/yr</span>
                  </p>
                  <p className="text-xs" style={{ color: '#00d4aa' }}>↓ {results.carbonReductionPct}% reduction</p>
                </div>

                <div className="p-3 rounded-xl" style={{ background: 'rgba(14,165,233,0.06)', border: '1px solid rgba(14,165,233,0.15)' }}>
                  <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>⚡ Energy Saved</p>
                  <p className="text-xl font-bold" style={{ color: '#0ea5e9' }}>
                    <AnimatedCounter value={results.energySavings} />
                    <span className="text-sm ml-1">MWh/yr</span>
                  </p>
                  <p className="text-xs" style={{ color: '#0ea5e9' }}>↓ {results.energySavingsPct}% saved</p>
                </div>

                <div className="p-3 rounded-xl" style={{ background: 'rgba(234,179,8,0.06)', border: '1px solid rgba(234,179,8,0.15)' }}>
                  <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>💰 Annual Savings</p>
                  <p className="text-xl font-bold" style={{ color: '#eab308' }}>
                    ₹<AnimatedCounter value={results.costSavings} decimals={1} />L
                  </p>
                  <p className="text-xs" style={{ color: '#eab308' }}>Projected per year</p>
                </div>

                <div className="p-3 rounded-xl" style={{ background: 'rgba(249,115,22,0.06)', border: '1px solid rgba(249,115,22,0.15)' }}>
                  <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>🌬️ AQI Improvement</p>
                  <p className="text-xl font-bold" style={{ color: '#f97316' }}>
                    -<AnimatedCounter value={results.aqiImprovement} />
                    <span className="text-sm ml-1">pts</span>
                  </p>
                  <p className="text-xs" style={{ color: '#f97316' }}>Projected drop</p>
                </div>

                {results.treesAbsorption > 0 && (
                  <div className="p-3 rounded-xl col-span-1" style={{ background: 'rgba(0,212,170,0.04)', border: '1px solid rgba(0,212,170,0.1)' }}>
                    <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>🌳 Tree Absorption</p>
                    <p className="text-lg font-bold" style={{ color: '#00d4aa' }}>
                      <AnimatedCounter value={results.treesAbsorption} decimals={1} /> t/yr
                    </p>
                  </div>
                )}

                <div className="p-3 rounded-xl" style={{ background: 'rgba(168,85,247,0.06)', border: '1px solid rgba(168,85,247,0.15)' }}>
                  <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>📈 Payback Period</p>
                  <p className="text-xl font-bold" style={{ color: '#a855f7' }}>
                    <AnimatedCounter value={results.paybackYears} decimals={1} />
                    <span className="text-sm ml-1">years</span>
                  </p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Cost: ₹{results.implementationCost}Cr</p>
                </div>
              </div>

              {/* KPI bar */}
              <div className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)' }}>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>Impact Progress</p>
                  <p className="text-xs" style={{ color: 'var(--accent-green)' }}>{results.sustainabilityScore}%</p>
                </div>
                <div className="progress-bar">
                  <div className="progress-bar-fill" style={{ width: `${results.sustainabilityScore}%` }} />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

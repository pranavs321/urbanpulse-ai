'use client';

import { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { generateZoneStats, getAQICategory, CITY_ZONES } from '@/lib/data';

// Dynamic import for Leaflet (SSR incompatible)
const CityMap = dynamic(() => import('./CityMapLeaflet'), { ssr: false, loading: () => (
  <div style={{ height: 340, background: 'rgba(10,22,40,0.8)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <div style={{ textAlign: 'center' }}>
      <div className="spinner mx-auto mb-2" />
      <p style={{ color: 'var(--text-muted)', fontSize: 12 }}>Loading city map…</p>
    </div>
  </div>
)});

export default function CityMapPanel() {
  const zones = generateZoneStats();
  const [selectedZone, setSelectedZone] = useState(zones[0]);

  return (
    <div className="glass-card-static p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-bold text-base" style={{ color: 'var(--text-primary)' }}>
            City Environmental Map
          </h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
            Real-time zone monitoring • Delhi NCR
          </p>
        </div>
        <div className="flex gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
          <span className="badge badge-green">6 zones</span>
        </div>
      </div>

      <CityMap zones={zones} selectedZone={selectedZone} onZoneSelect={setSelectedZone} />

      {/* Zone selector pills */}
      <div className="flex gap-2 mt-3 flex-wrap">
        {zones.map(z => {
          const cat = getAQICategory(z.aqi);
          return (
            <button
              key={z.id}
              onClick={() => setSelectedZone(z)}
              className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
              style={{
                background: selectedZone.id === z.id ? `${cat.bg}` : 'rgba(255,255,255,0.04)',
                border: `1px solid ${selectedZone.id === z.id ? cat.color : 'rgba(255,255,255,0.08)'}`,
                color: selectedZone.id === z.id ? cat.color : 'var(--text-secondary)',
                cursor: 'pointer',
              }}
            >
              {z.name}
            </button>
          );
        })}
      </div>

      {/* Selected zone details */}
      {selectedZone && (
        <div className="mt-3 p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)' }}>
          <div className="flex items-center justify-between">
            <span className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{selectedZone.name}</span>
            <span className="badge" style={{
              color: getAQICategory(selectedZone.aqi).color,
              background: getAQICategory(selectedZone.aqi).bg,
              border: `1px solid ${getAQICategory(selectedZone.aqi).color}40`
            }}>
              AQI {selectedZone.aqi} — {getAQICategory(selectedZone.aqi).label}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-3 mt-2">
            {[
              { label: 'Carbon', value: `${selectedZone.carbon} t/day`, icon: '🏭' },
              { label: 'Energy', value: `${selectedZone.energy} MWh`, icon: '⚡' },
              { label: 'Score', value: `${selectedZone.score}/100`, icon: '📊' },
            ].map(item => (
              <div key={item.label} className="text-center">
                <p className="text-base">{item.icon}</p>
                <p className="text-xs font-bold mt-0.5" style={{ color: 'var(--text-primary)' }}>{item.value}</p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

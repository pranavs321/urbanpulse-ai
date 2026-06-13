'use client';

import { useEffect, useRef } from 'react';
import { getAQICategory } from '@/lib/data';

interface ZoneStat {
  id: string;
  name: string;
  aqi: number;
  carbon: number;
  energy: number;
  trend: string;
  score: number;
}

interface Props {
  zones: ZoneStat[];
  selectedZone: ZoneStat;
  onZoneSelect: (z: ZoneStat) => void;
}

const ZONE_COORDS: Record<string, [number, number]> = {
  Z1: [28.6139, 77.2090],
  Z2: [28.6300, 77.2200],
  Z3: [28.5900, 77.1900],
  Z4: [28.6200, 77.3500],
  Z5: [28.6450, 77.2500],
  Z6: [28.6500, 77.2300],
};

export default function CityMapLeaflet({ zones, selectedZone, onZoneSelect }: Props) {
  const mapRef = useRef<any>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const init = async () => {
      const L = (await import('leaflet')).default;
      await import('leaflet/dist/leaflet.css');

      if (mapInstanceRef.current) return;

      const map = L.map(mapRef.current!, {
        center: [28.6200, 77.2500],
        zoom: 12,
        zoomControl: true,
        attributionControl: false,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap',
      }).addTo(map);

      mapInstanceRef.current = map;

      zones.forEach(zone => {
        const coords = ZONE_COORDS[zone.id];
        if (!coords) return;
        const cat = getAQICategory(zone.aqi);

        const icon = L.divIcon({
          className: '',
          html: `
            <div style="
              background: ${cat.bg};
              border: 2px solid ${cat.color};
              border-radius: 50%;
              width: 44px;
              height: 44px;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              box-shadow: 0 0 16px ${cat.color}60;
              cursor: pointer;
              transition: all 0.2s;
            ">
              <span style="color: ${cat.color}; font-size: 11px; font-weight: 800; line-height: 1">${zone.aqi}</span>
              <span style="color: ${cat.color}; font-size: 7px; opacity: 0.8">AQI</span>
            </div>
          `,
          iconSize: [44, 44],
          iconAnchor: [22, 22],
        });

        const marker = L.marker(coords, { icon })
          .addTo(map)
          .bindPopup(`
            <div style="font-family: Inter, sans-serif; min-width: 160px">
              <strong style="color: #f0f6ff">${zone.name}</strong><br/>
              <span style="color: ${cat.color}; font-size:12px">AQI ${zone.aqi} — ${cat.label}</span><br/>
              <span style="color: #8da3be; font-size: 11px">Carbon: ${zone.carbon} t/day | Score: ${zone.score}/100</span>
            </div>
          `, {
            className: 'leaflet-dark-popup',
          })
          .on('click', () => onZoneSelect(zone));

        markersRef.current.push(marker);
      });
    };

    init();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div style={{ position: 'relative' }}>
      <div ref={mapRef} style={{ height: 300, borderRadius: 12, overflow: 'hidden' }} />
      <style>{`
        .leaflet-dark-popup .leaflet-popup-content-wrapper {
          background: rgba(10,22,40,0.97) !important;
          border: 1px solid rgba(0,212,170,0.2) !important;
          color: #f0f6ff !important;
          border-radius: 10px !important;
          box-shadow: 0 8px 32px rgba(0,0,0,0.5) !important;
        }
        .leaflet-dark-popup .leaflet-popup-tip { background: rgba(10,22,40,0.97) !important; }
        .leaflet-control-zoom a { background: rgba(10,22,40,0.9) !important; color: #8da3be !important; border-color: rgba(255,255,255,0.1) !important; }
        .leaflet-control-zoom a:hover { color: #00d4aa !important; }
      `}</style>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { AnimatedCounter } from './AnimatedCounter';

interface CarbonProject {
  id: string;
  type: string;
  zone: string;
  icon: string;
  title: string;
  carbonCredits: number; // tCO₂e
  pricePerCredit: number; // USD
  totalValue: number; // USD
  inrValue: number; // INR lakhs
  verificationStandard: string;
  status: 'verified' | 'pending' | 'projected';
  vintage: string;
  methodology: string;
}

const CARBON_PROJECTS: CarbonProject[] = [
  {
    id: 'CC-001', type: 'Solar', zone: 'Downtown Core', icon: '☀️',
    title: 'Rooftop Solar Program — Phase I',
    carbonCredits: 730, pricePerCredit: 12.5, totalValue: 9125, inrValue: 7.6,
    verificationStandard: 'Gold Standard (GS)', status: 'verified',
    vintage: '2024–2025', methodology: 'GS Methodology: Renewable Energy Generation',
  },
  {
    id: 'CC-002', type: 'Transport', zone: 'Transport Hub', icon: '🚌',
    title: 'EV Bus Fleet Conversion',
    carbonCredits: 480, pricePerCredit: 15.0, totalValue: 7200, inrValue: 6.0,
    verificationStandard: 'Verra (VCS)', status: 'verified',
    vintage: '2024–2025', methodology: 'VCS VM0038: Modal Shift in Transport',
  },
  {
    id: 'CC-003', type: 'Forestry', zone: 'Green Suburbs', icon: '🌳',
    title: 'Urban Afforestation Initiative',
    carbonCredits: 168, pricePerCredit: 18.0, totalValue: 3024, inrValue: 2.5,
    verificationStandard: 'Gold Standard (GS)', status: 'pending',
    vintage: '2025–2030', methodology: 'GS A/R Methodology: Afforestation/Reforestation',
  },
  {
    id: 'CC-004', type: 'Energy', zone: 'All Zones', icon: '💡',
    title: 'LED Streetlight Grid Upgrade',
    carbonCredits: 3772, pricePerCredit: 8.0, totalValue: 30176, inrValue: 25.1,
    verificationStandard: 'CDM (UNFCCC)', status: 'projected',
    vintage: '2025–2028', methodology: 'CDM AMS-II.L: Energy Efficiency in Lighting',
  },
  {
    id: 'CC-005', type: 'Industrial', zone: 'Industrial Belt', icon: '🏭',
    title: 'Industrial Emission Cap & Trade',
    carbonCredits: 5292, pricePerCredit: 10.0, totalValue: 52920, inrValue: 44.1,
    verificationStandard: 'India Carbon Market (ICM)', status: 'projected',
    vintage: '2025–2030', methodology: 'BEE PAT Scheme + ICM Offset Protocol',
  },
];

export default function CarbonCreditMarket() {
  const [filter, setFilter] = useState<'all' | 'verified' | 'pending' | 'projected'>('all');

  const filtered = CARBON_PROJECTS.filter(p => filter === 'all' || p.status === filter);
  const totalCredits = CARBON_PROJECTS.reduce((s, p) => s + p.carbonCredits, 0);
  const totalValueINR = CARBON_PROJECTS.reduce((s, p) => s + p.inrValue, 0);
  const totalValueUSD = CARBON_PROJECTS.reduce((s, p) => s + p.totalValue, 0);
  const verifiedCredits = CARBON_PROJECTS.filter(p => p.status === 'verified').reduce((s, p) => s + p.carbonCredits, 0);

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'verified': return { color: '#00d4aa', bg: 'rgba(0,212,170,0.08)', border: 'rgba(0,212,170,0.25)', label: '✓ VERIFIED' };
      case 'pending': return { color: '#eab308', bg: 'rgba(234,179,8,0.08)', border: 'rgba(234,179,8,0.25)', label: '⏳ PENDING' };
      case 'projected': return { color: '#0ea5e9', bg: 'rgba(14,165,233,0.08)', border: 'rgba(14,165,233,0.25)', label: '🔮 PROJECTED' };
      default: return { color: '#8da3be', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', label: 'UNKNOWN' };
    }
  };

  return (
    <div className="glass-card-static p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="font-bold text-lg flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
            <span>💰</span>
            Carbon Credit Marketplace
          </h3>
          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
            Monetization via verified carbon offsets • Gold Standard + Verra + India Carbon Market
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="badge badge-green">Revenue Stream</span>
        </div>
      </div>

      {/* Market Summary KPIs */}
      <div className="grid grid-cols-4 gap-4 mb-5">
        {[
          { label: 'Total Credits', value: totalCredits, suffix: ' tCO₂e', color: '#00d4aa', icon: '🌍' },
          { label: 'Verified Credits', value: verifiedCredits, suffix: ' tCO₂e', color: '#eab308', icon: '✓' },
          { label: 'Portfolio Value', value: totalValueINR, suffix: 'L INR', color: '#0ea5e9', icon: '₹', decimals: 1 },
          { label: 'USD Value', value: totalValueUSD, suffix: ' USD', color: '#a855f7', icon: '$' },
        ].map(kpi => (
          <div key={kpi.label} className="p-3 rounded-xl text-center" style={{
            background: `${kpi.color}08`, border: `1px solid ${kpi.color}20`,
          }}>
            <p className="text-lg mb-1">{kpi.icon}</p>
            <p className="text-xl font-black" style={{ color: kpi.color }}>
              <AnimatedCounter value={kpi.value} decimals={kpi.decimals || 0} /><span className="text-xs">{kpi.suffix}</span>
            </p>
            <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{kpi.label}</p>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1 mb-4" style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 8, padding: 3 }}>
        {(['all', 'verified', 'pending', 'projected'] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)} className={`tab-btn capitalize ${filter === f ? 'active' : ''}`} style={{ flex: 1 }}>
            {f}
          </button>
        ))}
      </div>

      {/* Project Cards */}
      <div className="space-y-3">
        {filtered.map(project => {
          const statusStyle = getStatusStyle(project.status);
          return (
            <div key={project.id} className="p-4 rounded-xl transition-all" style={{
              background: statusStyle.bg, border: `1px solid ${statusStyle.border}`,
            }}>
              <div className="flex items-start gap-3">
                <span className="text-2xl shrink-0">{project.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{project.title}</span>
                    <span className="badge" style={{ color: statusStyle.color, background: statusStyle.bg, border: `1px solid ${statusStyle.border}`, fontSize: 10 }}>
                      {statusStyle.label}
                    </span>
                  </div>
                  <p className="text-xs mb-2" style={{ color: 'var(--text-muted)' }}>
                    📍 {project.zone} • {project.verificationStandard} • Vintage: {project.vintage}
                  </p>
                  <div className="flex items-center gap-4 flex-wrap">
                    <span className="text-xs px-2.5 py-1 rounded-lg" style={{ background: 'rgba(0,212,170,0.08)', color: '#00d4aa', border: '1px solid rgba(0,212,170,0.15)' }}>
                      🌍 {project.carbonCredits.toLocaleString()} tCO₂e
                    </span>
                    <span className="text-xs px-2.5 py-1 rounded-lg" style={{ background: 'rgba(14,165,233,0.08)', color: '#0ea5e9', border: '1px solid rgba(14,165,233,0.15)' }}>
                      💲 ${project.pricePerCredit}/credit
                    </span>
                    <span className="text-xs px-2.5 py-1 rounded-lg" style={{ background: 'rgba(234,179,8,0.08)', color: '#eab308', border: '1px solid rgba(234,179,8,0.15)' }}>
                      💰 ₹{project.inrValue}L total
                    </span>
                  </div>
                  <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
                    📋 Methodology: {project.methodology}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Revenue Model */}
      <div className="mt-5 p-4 rounded-xl" style={{
        background: 'linear-gradient(135deg, rgba(234,179,8,0.06), rgba(0,212,170,0.06))',
        border: '1px solid rgba(234,179,8,0.15)',
      }}>
        <h4 className="text-sm font-bold mb-3" style={{ color: 'var(--text-primary)' }}>📈 Business Model — Revenue Projection</h4>
        <div className="grid grid-cols-3 gap-4">
          {[
            { year: 'Year 1', revenue: '₹13.6L', credits: '1,210 tCO₂e', note: 'Solar + EV verified credits' },
            { year: 'Year 3', revenue: '₹51.8L', credits: '5,442 tCO₂e', note: '+ LED + Industrial offsets' },
            { year: 'Year 5', revenue: '₹85.3L', credits: '10,442 tCO₂e', note: 'Full portfolio at market price' },
          ].map(p => (
            <div key={p.year} className="p-3 rounded-lg text-center" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)' }}>
              <p className="text-xs font-semibold mb-1" style={{ color: '#eab308' }}>{p.year}</p>
              <p className="text-lg font-black" style={{ color: 'var(--text-primary)' }}>{p.revenue}</p>
              <p className="text-xs" style={{ color: '#00d4aa' }}>{p.credits}</p>
              <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{p.note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

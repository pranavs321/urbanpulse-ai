'use client';

import { useState } from 'react';
import { generateAnomalies } from '@/lib/data';

export default function AnomalyPanel() {
  const [anomalies, setAnomalies] = useState(generateAnomalies());
  const [filter, setFilter] = useState<'all' | 'active' | 'resolved'>('all');

  const filtered = anomalies.filter(a => {
    if (filter === 'active') return !a.resolved;
    if (filter === 'resolved') return a.resolved;
    return true;
  });

  const getSeverityStyle = (severity: string) => {
    switch (severity) {
      case 'critical': return { color: '#ef4444', bg: 'rgba(239,68,68,0.08)', border: 'rgba(239,68,68,0.25)' };
      case 'warning': return { color: '#eab308', bg: 'rgba(234,179,8,0.08)', border: 'rgba(234,179,8,0.25)' };
      case 'positive': return { color: '#00d4aa', bg: 'rgba(0,212,170,0.08)', border: 'rgba(0,212,170,0.25)' };
      default: return { color: '#8da3be', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.08)' };
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical': return '🔴';
      case 'warning': return '🟡';
      case 'positive': return '🟢';
      default: return '⚪';
    }
  };

  const resolve = (id: string) => {
    setAnomalies(prev => prev.map(a => a.id === id ? { ...a, resolved: true } : a));
  };

  const activeCount = anomalies.filter(a => !a.resolved && a.severity !== 'positive').length;

  return (
    <div className="glass-card-static p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-bold text-base flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
            <span>🚨</span>
            Anomaly Detection
            {activeCount > 0 && (
              <span style={{
                background: 'rgba(239,68,68,0.15)',
                border: '1px solid rgba(239,68,68,0.3)',
                color: '#ef4444',
                fontSize: 11,
                fontWeight: 700,
                padding: '1px 8px',
                borderRadius: 999,
              }}>
                {activeCount} active
              </span>
            )}
          </h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
            Isolation Forest model • 91.8% precision • Real-time monitoring
          </p>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1 mb-4" style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 8, padding: 3 }}>
        {(['all', 'active', 'resolved'] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)} className={`tab-btn capitalize ${filter === f ? 'active' : ''}`} style={{ flex: 1 }}>
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map(anomaly => {
          const style = getSeverityStyle(anomaly.severity);
          return (
            <div
              key={anomaly.id}
              className="rounded-xl p-4 transition-all"
              style={{ background: style.bg, border: `1px solid ${style.border}` }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="text-lg mt-0.5">{getSeverityIcon(anomaly.severity)}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                        {anomaly.label}
                      </span>
                      <span className="badge" style={{ color: style.color, background: style.bg, border: `1px solid ${style.border}`, fontSize: 10 }}>
                        {anomaly.severity.toUpperCase()}
                      </span>
                      {anomaly.resolved && (
                        <span className="badge badge-green" style={{ fontSize: 10 }}>RESOLVED</span>
                      )}
                    </div>
                    <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                      {anomaly.message}
                    </p>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        📍 {anomaly.zoneName}
                      </span>
                      <span className="text-xs font-semibold" style={{ color: style.color }}>
                        {anomaly.deviation} vs baseline
                      </span>
                      <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        🕒 {anomaly.time}
                      </span>
                    </div>
                  </div>
                </div>

                {!anomaly.resolved && anomaly.severity !== 'positive' && (
                  <button
                    onClick={() => resolve(anomaly.id)}
                    className="text-xs px-3 py-1.5 rounded-lg shrink-0"
                    style={{
                      background: 'rgba(0,212,170,0.1)',
                      border: '1px solid rgba(0,212,170,0.2)',
                      color: '#00d4aa',
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    ✓ Resolve
                  </button>
                )}
              </div>

              {/* Deviation bar */}
              {anomaly.severity !== 'positive' && (
                <div className="mt-3">
                  <div className="flex justify-between text-xs mb-1" style={{ color: 'var(--text-muted)' }}>
                    <span>Current: {anomaly.value}</span>
                    <span>Baseline: {anomaly.baseline}</span>
                  </div>
                  <div className="progress-bar">
                    <div
                      className="progress-bar-fill"
                      style={{
                        width: `${Math.min((anomaly.value / (anomaly.baseline * 2)) * 100, 100)}%`,
                        background: `linear-gradient(90deg, ${style.color}80, ${style.color})`,
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Model metrics */}
      <div className="mt-4 p-3 rounded-xl grid grid-cols-3 gap-3" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)' }}>
        {[
          { label: 'Precision', value: '91.8%', color: '#00d4aa' },
          { label: 'Recall', value: '88.4%', color: '#0ea5e9' },
          { label: 'F1 Score', value: '0.90', color: '#a855f7' },
        ].map(m => (
          <div key={m.label} className="text-center">
            <p className="font-bold text-sm" style={{ color: m.color }}>{m.value}</p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{m.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

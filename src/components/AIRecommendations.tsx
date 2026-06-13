'use client';

import { AI_SUGGESTIONS } from '@/lib/data';

export default function AIRecommendations() {
  const getPriorityStyle = (priority: string) => {
    switch (priority) {
      case 'critical': return { color: '#ef4444', bg: 'rgba(239,68,68,0.08)', border: 'rgba(239,68,68,0.2)', label: 'CRITICAL' };
      case 'high': return { color: '#f97316', bg: 'rgba(249,115,22,0.08)', border: 'rgba(249,115,22,0.2)', label: 'HIGH' };
      case 'medium': return { color: '#eab308', bg: 'rgba(234,179,8,0.08)', border: 'rgba(234,179,8,0.2)', label: 'MEDIUM' };
      default: return { color: '#0ea5e9', bg: 'rgba(14,165,233,0.08)', border: 'rgba(14,165,233,0.2)', label: 'LOW' };
    }
  };

  return (
    <div className="glass-card-static p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="font-bold text-base flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
            <span>🤖</span>
            AI Sustainability Recommendations
          </h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
            Gemini AI-generated • Ranked by impact & urgency
          </p>
        </div>
        <span className="badge badge-green">{AI_SUGGESTIONS.length} recommendations</span>
      </div>

      <div className="space-y-4">
        {AI_SUGGESTIONS.map((rec, idx) => {
          const style = getPriorityStyle(rec.priority);
          return (
            <div
              key={rec.id}
              className="rounded-xl p-4 transition-all duration-300 hover:scale-[1.01]"
              style={{ background: style.bg, border: `1px solid ${style.border}` }}
            >
              <div className="flex items-start gap-3">
                <div className="text-2xl shrink-0">{rec.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                      {rec.title}
                    </span>
                    <span
                      className="badge"
                      style={{
                        color: style.color,
                        background: style.bg,
                        border: `1px solid ${style.border}`,
                        fontSize: 10,
                      }}
                    >
                      {style.label}
                    </span>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>📍 {rec.zone}</span>
                  </div>
                  <p className="text-xs mb-2" style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    {rec.description}
                  </p>
                  <div className="flex items-center gap-3 flex-wrap">
                    <span
                      className="text-xs px-2.5 py-1 rounded-lg"
                      style={{ background: 'rgba(0,212,170,0.08)', color: '#00d4aa', border: '1px solid rgba(0,212,170,0.15)' }}
                    >
                      📈 {rec.impact}
                    </span>
                    <span
                      className="text-xs px-2.5 py-1 rounded-lg"
                      style={{ background: 'rgba(255,255,255,0.04)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}
                    >
                      🎯 KPI: {rec.kpi}
                    </span>
                  </div>
                </div>
                <span
                  className="text-2xl font-black shrink-0"
                  style={{ color: style.color, opacity: 0.4, lineHeight: 1 }}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

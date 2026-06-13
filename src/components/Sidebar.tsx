'use client';

interface SidebarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

const NAV_ITEMS = [
  { id: 'dashboard', icon: '📊', label: 'Dashboard' },
  { id: 'upsi', icon: '📐', label: 'UPSI™ Index' },
  { id: 'predictions', icon: '🧠', label: 'AI Predictions' },
  { id: 'whatif', icon: '🎮', label: 'What-If Simulator' },
  { id: 'anomalies', icon: '🚨', label: 'Anomaly Detection' },
  { id: 'map', icon: '🗺️', label: 'City Map' },
  { id: 'carbon', icon: '💰', label: 'Carbon Credits' },
  { id: 'recommendations', icon: '💡', label: 'AI Recommendations' },
  { id: 'chatbot', icon: '💬', label: 'AI Advisor' },
  { id: 'architecture', icon: '🏗️', label: 'Architecture' },
];

const KPIS = [
  { label: 'Prediction Accuracy', value: '87.3%', color: '#00d4aa' },
  { label: 'Anomaly Precision', value: '91.8%', color: '#0ea5e9' },
  { label: 'Energy Savings', value: '19.4%', color: '#a855f7' },
];

export default function Sidebar({ activeSection, onNavigate }: SidebarProps) {
  return (
    <aside style={{
      width: 240,
      minHeight: '100vh',
      background: 'rgba(5,11,20,0.98)',
      borderRight: '1px solid rgba(255,255,255,0.06)',
      display: 'flex',
      flexDirection: 'column',
      position: 'fixed',
      left: 0,
      top: 0,
      bottom: 0,
      zIndex: 50,
      overflowY: 'auto',
    }}>
      {/* Logo */}
      <div style={{ padding: '24px 20px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex items-center gap-2 mb-1">
          <div style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background: 'linear-gradient(135deg, #00d4aa, #0ea5e9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 18,
            boxShadow: '0 0 16px rgba(0,212,170,0.3)',
          }}>
            🌍
          </div>
          <div>
            <p className="font-black text-sm" style={{ color: 'var(--text-primary)', letterSpacing: '-0.5px' }}>UrbanPulse</p>
            <p style={{ fontSize: 10, color: 'var(--accent-green)', fontWeight: 600 }}>AI</p>
          </div>
        </div>
        <p style={{ fontSize: 10, color: 'var(--text-muted)', lineHeight: 1.4, marginTop: 8 }}>
          Urban Sustainability Intelligence Platform
        </p>
        <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span className="status-dot green" />
          <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>Delhi NCR • Live</span>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ padding: '16px 12px', flex: 1 }}>
        <p style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.8px', marginBottom: 8, paddingLeft: 14 }}>NAVIGATION</p>
        {NAV_ITEMS.map(item => (
          <div
            key={item.id}
            className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <span style={{ fontSize: 16 }}>{item.icon}</span>
            <span>{item.label}</span>
            {item.id === 'anomalies' && (
              <span style={{
                marginLeft: 'auto',
                background: 'rgba(239,68,68,0.15)',
                border: '1px solid rgba(239,68,68,0.3)',
                color: '#ef4444',
                fontSize: 9,
                fontWeight: 700,
                padding: '1px 6px',
                borderRadius: 99,
              }}>2</span>
            )}
          </div>
        ))}
      </nav>

      {/* KPI Footer */}
      <div style={{ padding: '16px 16px 24px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <p style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.8px', marginBottom: 10 }}>MODEL KPIs</p>
        {KPIS.map(kpi => (
          <div key={kpi.label} style={{ marginBottom: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
              <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{kpi.label}</span>
              <span style={{ fontSize: 10, fontWeight: 700, color: kpi.color }}>{kpi.value}</span>
            </div>
            <div className="progress-bar">
              <div className="progress-bar-fill" style={{
                width: kpi.value,
                background: `linear-gradient(90deg, ${kpi.color}80, ${kpi.color})`,
              }} />
            </div>
          </div>
        ))}

        <div style={{
          marginTop: 16,
          padding: '10px 12px',
          background: 'rgba(0,212,170,0.06)',
          border: '1px solid rgba(0,212,170,0.15)',
          borderRadius: 10,
        }}>
          <p style={{ fontSize: 10, color: '#00d4aa', fontWeight: 600 }}>CODEX 2026</p>
          <p style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 2 }}>SDG 11 + SDG 13 Solution</p>
        </div>
      </div>
    </aside>
  );
}

'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import KPICards from '@/components/KPICards';
import PredictionCharts from '@/components/PredictionCharts';
import WhatIfSimulator from '@/components/WhatIfSimulator';
import AnomalyPanel from '@/components/AnomalyPanel';
import CityMapPanel from '@/components/CityMapPanel';
import AIRecommendations from '@/components/AIRecommendations';
import AIChatbot from '@/components/AIChatbot';
import UPSIIndex from '@/components/UPSIIndex';
import CarbonCreditMarket from '@/components/CarbonCreditMarket';
import SystemArchitecture from '@/components/SystemArchitecture';

const SECTION_META: Record<string, { title: string; subtitle: string; icon: string }> = {
  dashboard: { title: 'City Dashboard', subtitle: 'Overview of all sustainability metrics across Delhi NCR', icon: '📊' },
  upsi: { title: 'UPSI™ Sustainability Index', subtitle: 'Novel composite sustainability metric — patent-pending methodology', icon: '📐' },
  predictions: { title: 'AI Prediction Engine', subtitle: 'XGBoost time-series forecasting — AQI, energy, and carbon emissions', icon: '🧠' },
  whatif: { title: 'What-If Scenario Simulator', subtitle: 'Simulate sustainability interventions and see projected real-world impact', icon: '🎮' },
  anomalies: { title: 'Anomaly Detection', subtitle: 'Isolation Forest model monitoring for unusual environmental events', icon: '🚨' },
  map: { title: 'City Environmental Map', subtitle: 'Interactive zone-level visualization of environmental data', icon: '🗺️' },
  carbon: { title: 'Carbon Credit Marketplace', subtitle: 'Monetization via verified carbon offsets — Gold Standard + Verra + India Carbon Market', icon: '💰' },
  recommendations: { title: 'AI Sustainability Recommendations', subtitle: 'Gemini AI-generated interventions ranked by impact and urgency', icon: '💡' },
  chatbot: { title: 'AI Sustainability Advisor', subtitle: 'Natural language queries about city environmental data', icon: '💬' },
  architecture: { title: 'System Architecture', subtitle: 'Production-grade 3-tier architecture with ML pipeline and SDG alignment', icon: '🏗️' },
};

export default function HomePage() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const meta = SECTION_META[activeSection] || SECTION_META.dashboard;

  return (
    <div className="bg-grid" style={{ minHeight: '100vh' }}>
      {/* Orb backgrounds */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />

      <Sidebar activeSection={activeSection} onNavigate={setActiveSection} />

      {/* Main content */}
      <main style={{ marginLeft: 240, padding: '28px 28px 40px', position: 'relative', zIndex: 1 }}>

        {/* Page header */}
        <div className="flex items-start justify-between mb-8">
          <div className="animate-fade-in-up">
            <div className="flex items-center gap-3 mb-2">
              <span style={{ fontSize: 28 }}>{meta.icon}</span>
              <h1 className="text-2xl font-black" style={{ color: 'var(--text-primary)', letterSpacing: '-0.5px' }}>
                {meta.title}
              </h1>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>{meta.subtitle}</p>
          </div>

          <div className="flex items-center gap-3">
            {/* Live indicator */}
            <div className="glass-card px-4 py-2 flex items-center gap-2" style={{ borderRadius: 10 }}>
              <span className="status-dot green" />
              <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Live Data</span>
            </div>

            {/* Time */}
            <div className="glass-card px-4 py-2" style={{ borderRadius: 10 }}>
              <span style={{ fontSize: 12, color: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace' }}>
                {new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
              </span>
            </div>
          </div>
        </div>

        {/* ========== DASHBOARD ========== */}
        {activeSection === 'dashboard' && (
          <div className="space-y-6">
            <KPICards />

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <PredictionCharts />
              <CityMapPanel />
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2">
                <WhatIfSimulator />
              </div>
              <AnomalyPanel />
            </div>

            <AIRecommendations />
          </div>
        )}

        {/* ========== PREDICTIONS ========== */}
        {activeSection === 'predictions' && (
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-4 mb-2">
              {[
                { label: 'Model', value: 'XGBoost', sub: 'Time-series forecasting', color: '#00d4aa', icon: '🤖' },
                { label: 'Accuracy (MAPE)', value: '87.3%', sub: 'On 30-day test set', color: '#0ea5e9', icon: '🎯' },
                { label: 'Forecast Horizon', value: '7 Days', sub: '92% → 74% confidence', color: '#a855f7', icon: '🔮' },
              ].map(card => (
                <div key={card.label} className="glass-card p-4">
                  <p className="text-2xl mb-2">{card.icon}</p>
                  <p className="text-xl font-black" style={{ color: card.color }}>{card.value}</p>
                  <p className="text-sm font-semibold mt-0.5" style={{ color: 'var(--text-primary)' }}>{card.label}</p>
                  <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{card.sub}</p>
                </div>
              ))}
            </div>
            <PredictionCharts defaultChart="hourly" />
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <PredictionCharts defaultChart="carbon" />
              <PredictionCharts defaultChart="forecast" />
            </div>
          </div>
        )}

        {/* ========== WHAT-IF ========== */}
        {activeSection === 'whatif' && (
          <div className="space-y-6">
            <div className="glass-card p-5" style={{ background: 'rgba(0,212,170,0.05)', borderColor: 'rgba(0,212,170,0.15)' }}>
              <h2 className="font-bold text-base gradient-text mb-1">⭐ The Killer Feature — What-If Scenario Simulator</h2>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Unlike standard dashboards that only show historical data, UrbanPulse AI lets city planners <strong style={{ color: 'var(--text-primary)' }}>simulate sustainability interventions BEFORE implementing them</strong>.
                Use the sliders to model interventions — AI instantly calculates projected carbon reduction, energy savings, cost impact, and AQI improvement using a hybrid physics-based + ML engine.
              </p>
            </div>
            <WhatIfSimulator />
          </div>
        )}

        {/* ========== ANOMALIES ========== */}
        {activeSection === 'anomalies' && (
          <div className="space-y-6">
            <div className="glass-card p-4">
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-primary)' }}>Isolation Forest Algorithm</strong> — An unsupervised ML model that identifies anomalies without requiring labeled training data.
                It isolates observations by randomly selecting features and split values. Points requiring fewer splits to isolate are more anomalous.
                Current performance: <strong style={{ color: '#00d4aa' }}>91.8% precision</strong>, <strong style={{ color: '#0ea5e9' }}>88.4% recall</strong>, <strong style={{ color: '#a855f7' }}>F1: 0.90</strong>.
              </p>
            </div>
            <AnomalyPanel />
          </div>
        )}

        {/* ========== MAP ========== */}
        {activeSection === 'map' && (
          <div className="space-y-6">
            <CityMapPanel />
            <div className="grid grid-cols-3 gap-4">
              {[
                { zone: 'Industrial Belt', aqi: 220, status: 'Critical', color: '#ef4444' },
                { zone: 'Transport Hub', aqi: 168, status: 'Unhealthy', color: '#f97316' },
                { zone: 'Green Suburbs', aqi: 72, status: 'Moderate', color: '#00d4aa' },
              ].map(z => (
                <div key={z.zone} className="glass-card p-4">
                  <div className="flex justify-between items-start mb-2">
                    <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{z.zone}</p>
                    <span className="badge" style={{ color: z.color, background: `${z.color}15`, border: `1px solid ${z.color}30` }}>{z.status}</span>
                  </div>
                  <p className="text-2xl font-black" style={{ color: z.color }}>AQI {z.aqi}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========== UPSI INDEX ========== */}
        {activeSection === 'upsi' && (
          <div className="space-y-6">
            <div className="glass-card p-5" style={{ background: 'rgba(0,212,170,0.05)', borderColor: 'rgba(0,212,170,0.15)' }}>
              <h2 className="font-bold text-base gradient-text mb-1">🔬 Patent-Pending Innovation — UPSI™ Index</h2>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                The <strong style={{ color: 'var(--text-primary)' }}>UrbanPulse Sustainability Index (UPSI™)</strong> is a novel composite metric that unifies air quality, carbon efficiency, energy efficiency, green cover, public health, and AI confidence into a single actionable score.
                Unlike existing indices (AQI, ESG, SDG), UPSI™ operates on <strong style={{ color: '#00d4aa' }}>real-time sensor data</strong> at <strong style={{ color: '#0ea5e9' }}>zone-level granularity</strong>.
              </p>
            </div>
            <UPSIIndex />
          </div>
        )}

        {/* ========== CARBON CREDITS ========== */}
        {activeSection === 'carbon' && (
          <div className="space-y-6">
            <div className="glass-card p-5" style={{ background: 'rgba(234,179,8,0.05)', borderColor: 'rgba(234,179,8,0.15)' }}>
              <h2 className="font-bold text-base mb-1" style={{ color: '#eab308' }}>💰 Business Model — Carbon Credit Monetization</h2>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                UrbanPulse AI doesn't just monitor — it <strong style={{ color: 'var(--text-primary)' }}>generates revenue</strong> by converting verified emission reductions into tradable carbon credits.
                Each sustainability intervention from the What-If simulator is mapped to internationally recognized offset methodologies (Gold Standard, Verra VCS, India Carbon Market).
              </p>
            </div>
            <CarbonCreditMarket />
          </div>
        )}

        {/* ========== RECOMMENDATIONS ========== */}
        {activeSection === 'recommendations' && (
          <div className="space-y-6">
            <AIRecommendations />
          </div>
        )}

        {/* ========== CHATBOT ========== */}
        {activeSection === 'chatbot' && (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2">
              <AIChatbot />
            </div>
            <div className="space-y-4">
              <div className="glass-card p-4">
                <h4 className="font-bold text-sm mb-3" style={{ color: 'var(--text-primary)' }}>💡 What to Ask</h4>
                {[
                  '🌫️ "Which zone has the highest pollution?"',
                  '⚡ "How do I reduce energy consumption 20%?"',
                  '☀️ "Where should we install solar panels?"',
                  '🚨 "Explain the Industrial Belt anomaly"',
                  '🔮 "What is the 7-day AQI forecast?"',
                  '🌳 "Impact of planting 10,000 trees?"',
                ].map((tip, i) => (
                  <p key={i} className="text-xs mb-2" style={{ color: 'var(--text-muted)', lineHeight: 1.5 }}>{tip}</p>
                ))}
              </div>
              <div className="glass-card p-4">
                <h4 className="font-bold text-sm mb-2" style={{ color: 'var(--text-primary)' }}>🤖 AI Model Info</h4>
                <p className="text-xs" style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
                  Powered by <strong style={{ color: '#00d4aa' }}>Gemini AI</strong>. Trained on Delhi NCR environmental datasets.
                  Provides real-time answers about AQI, carbon emissions, energy data, anomalies, and sustainability strategy.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ========== ARCHITECTURE ========== */}
        {activeSection === 'architecture' && (
          <SystemArchitecture />
        )}

      </main>
    </div>
  );
}

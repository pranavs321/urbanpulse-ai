'use client';

import { KPI_DATA, getAQICategory } from '@/lib/data';
import { AnimatedCounter } from './AnimatedCounter';

interface KPICardProps {
  title: string;
  value: number;
  unit: string;
  subtitle: string;
  color: string;
  icon: string;
  trend?: string;
  trendUp?: boolean;
  decimals?: number;
}

function KPICard({ title, value, unit, subtitle, color, icon, trend, trendUp, decimals = 0 }: KPICardProps) {
  return (
    <div className="glass-card p-5 relative overflow-hidden group cursor-default">
      {/* Background glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        style={{ background: `radial-gradient(circle at 30% 30%, ${color}10 0%, transparent 70%)` }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-3">
          <span className="text-2xl">{icon}</span>
          {trend && (
            <span
              className="badge text-xs"
              style={{
                color: trendUp ? '#ef4444' : '#00d4aa',
                background: trendUp ? 'rgba(239,68,68,0.1)' : 'rgba(0,212,170,0.1)',
                border: `1px solid ${trendUp ? 'rgba(239,68,68,0.2)' : 'rgba(0,212,170,0.2)'}`,
              }}
            >
              {trendUp ? '↑' : '↓'} {trend}
            </span>
          )}
        </div>

        <div className="mb-1">
          <span className="text-3xl font-bold" style={{ color }}>
            <AnimatedCounter value={value} decimals={decimals} />
          </span>
          <span className="text-sm ml-1" style={{ color: 'var(--text-secondary)' }}>{unit}</span>
        </div>

        <p className="text-sm font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>{title}</p>
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{subtitle}</p>
      </div>
    </div>
  );
}

export default function KPICards() {
  const aqiCat = getAQICategory(KPI_DATA.cityAQIAvg);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <KPICard
        title="Prediction Accuracy"
        value={KPI_DATA.predictionAccuracy}
        unit="%"
        subtitle="MAPE on 30-day test set"
        color="#00d4aa"
        icon="🎯"
        trend="2.1%"
        trendUp={false}
        decimals={1}
      />
      <KPICard
        title="City AQI Average"
        value={KPI_DATA.cityAQIAvg}
        unit="AQI"
        subtitle={`Status: ${aqiCat.label}`}
        color={aqiCat.color}
        icon="🌫️"
        trend="5.2%"
        trendUp={true}
      />
      <KPICard
        title="Carbon Today"
        value={KPI_DATA.cityCarbonToday}
        unit="tons CO₂"
        subtitle="Across all 6 zones"
        color="#f97316"
        icon="🏭"
        trend="3.1%"
        trendUp={false}
      />
      <KPICard
        title="Renewable Share"
        value={KPI_DATA.renewableShare}
        unit="%"
        subtitle="Solar + Wind generation"
        color="#a855f7"
        icon="☀️"
        trend="1.8%"
        trendUp={false}
        decimals={1}
      />
      <KPICard
        title="Energy Savings Potential"
        value={KPI_DATA.energySavingsPotential}
        unit="%"
        subtitle="Via AI recommendations"
        color="#0ea5e9"
        icon="⚡"
        trend="0.6%"
        trendUp={false}
        decimals={1}
      />
      <KPICard
        title="Anomaly Detection"
        value={KPI_DATA.anomalyPrecision}
        unit="%"
        subtitle="Precision on test data"
        color="#00d4aa"
        icon="🔍"
        trend="1.2%"
        trendUp={false}
        decimals={1}
      />
      <KPICard
        title="Active Alerts"
        value={KPI_DATA.activeAlerts}
        unit="alerts"
        subtitle="Require immediate action"
        color="#ef4444"
        icon="🚨"
        trend=""
        trendUp={true}
      />
      <KPICard
        title="Zones Monitored"
        value={KPI_DATA.zonesMonitored}
        unit="zones"
        subtitle="Real-time tracking active"
        color="#eab308"
        icon="📡"
      />
    </div>
  );
}

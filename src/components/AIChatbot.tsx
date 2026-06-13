'use client';

import { useState, useRef, useEffect } from 'react';

interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
  time: string;
}

const QUICK_QUESTIONS = [
  'Which zone has the worst air quality?',
  'What is today\'s total carbon emission?',
  'How can I reduce energy consumption by 20%?',
  'Which zone should we prioritize for solar?',
  'Explain the anomaly in Industrial Belt',
  'What is the 7-day AQI forecast?',
];

const AI_RESPONSES: Record<string, string> = {
  default: `I'm UrbanPulse AI, your sustainability intelligence assistant! I can help you analyze environmental data, interpret anomalies, understand predictions, and recommend sustainability interventions for your city.\n\nTry asking me about:\n• Zone-level AQI, carbon, or energy data\n• Anomaly explanations\n• Recommendation priorities\n• What-If simulation insights`,
  zone: `Based on current sensor data:\n\n🔴 **Industrial Belt (Z2)** has the worst air quality — AQI 220 (Very Unhealthy). It's 55% above the city average and currently has a critical anomaly alert (carbon spike +55.5% above baseline).\n\n**Immediate actions recommended:**\n1. Enforce 11 PM–5 AM operational curfew\n2. Mandate scrubber upgrades within 30 days\n3. Deploy mobile monitoring units\n\nProjected impact: -23% Zone 2 carbon within 90 days.`,
  carbon: `Today's city-wide carbon emissions:\n\n🏭 **Industry:** 1,450 tons (49.3%)\n🚌 **Transport:** 820 tons (27.9%)\n🏠 **Residential:** 380 tons (12.9%)\n🏢 **Commercial:** 290 tons (9.9%)\n\n**Total: 2,940 tons CO₂**\n\nThis is 3.1% lower than yesterday. The AI model predicts tomorrow will be 2,815–2,960 tons (87% confidence). Industrial Belt is the primary driver — intervention there would have maximum impact.`,
  energy: `To achieve 20% energy reduction, the AI recommends this priority sequence:\n\n1. ☀️ **Solar rollout** (2,000 panels) → -890 MWh/yr (-8.5%)\n2. 💡 **LED streetlights** (80% conversion) → -425 MWh/yr (-4.1%)\n3. 🏢 **Smart HVAC** in commercial buildings → -320 MWh/yr (-3.1%)\n4. 🚌 **EV buses** (30% fleet) → -210 MWh/yr (-2.0%)\n5. 🏭 **Industrial efficiency** → -280 MWh/yr (-2.7%)\n\n**Combined:** -2,125 MWh/yr = **20.4% reduction** ✅\n**Cost:** ₹12.4 Crores | **Payback:** 3.2 years | **Annual savings:** ₹14.9L`,
  solar: `AI analysis of all 6 zones for solar potential:\n\n1. 🥇 **Downtown Core (Z1)** — 847 commercial buildings, 340,000 m² roof area. Highest ROI due to peak demand during business hours.\n2. 🥈 **Tech Corridor (Z4)** — IT parks with high daytime consumption and large flat roofs.\n3. 🥉 **Transport Hub (Z5)** — Bus depots & transit facilities ideal for solar carports.\n\n**Recommended:** Start with Z1. 2,000 panels → 890 MWh/yr clean energy, ₹62L annual savings, 2.8-year payback. This would increase city renewable share from 28.4% → 37.1%.`,
  anomaly: `**Industrial Belt Carbon Spike — Root Cause Analysis:**\n\nThe Isolation Forest model flagged this anomaly at 09:23 AM with 94% confidence.\n\n**Reading:** 342 units (vs baseline 220 — +55.5% deviation)\n\n**Probable causes (ranked by ML correlation):**\n1. 🔴 Unplanned production increase (67% probability) — weekday morning pattern\n2. 🟡 Scrubber/filter malfunction (23% probability) — consistent with spike shape\n3. 🟢 Measurement sensor drift (10% probability) — cross-validated with 3 nearby sensors\n\n**Recommended response:** Dispatch field inspection team to Zone 2 industrial cluster immediately. If confirmed — issue 24-hour operational restriction.`,
  forecast: `**7-Day AQI Forecast (Downtown Core):**\n\n📅 Today: AQI 155 (Unhealthy for Sensitive Groups) — 92% confidence\n📅 Tomorrow: AQI 148 (Moderate) — 88% confidence\n📅 Day 3: AQI 162 (Unhealthy) — 85% confidence\n📅 Day 4–5: AQI 138–142 (Moderate) — 79% confidence\n📅 Weekend: AQI 115–125 (Moderate) — 74% confidence\n📅 Day 7: AQI 150 (Moderate) — 71% confidence\n\n**Key insight:** Weekend traffic reduction will improve AQI by ~18%. Model uncertainty grows with time (confidence interval ±12 → ±28 AQI points). Alert threshold: If Day 3 AQI exceeds 175, recommend public advisory.`,
};

function getAIResponse(question: string): string {
  const q = question.toLowerCase();
  if (q.includes('worst') || q.includes('zone') || q.includes('air quality')) return AI_RESPONSES.zone;
  if (q.includes('carbon') || q.includes('emission') || q.includes('total')) return AI_RESPONSES.carbon;
  if (q.includes('energy') || q.includes('20%') || q.includes('reduce')) return AI_RESPONSES.energy;
  if (q.includes('solar') || q.includes('prioritize')) return AI_RESPONSES.solar;
  if (q.includes('anomaly') || q.includes('industrial belt') || q.includes('explain')) return AI_RESPONSES.anomaly;
  if (q.includes('forecast') || q.includes('7-day') || q.includes('prediction')) return AI_RESPONSES.forecast;
  return `Analyzing your query about "${question}"...\n\nBased on current city data, I've identified several relevant insights. The key factors affecting this are the Industrial Belt's elevated emissions (AQI 220), the Downtown Core's morning traffic peak, and the city's 28.4% renewable energy share. \n\nFor a more specific analysis, I recommend focusing on Zone 2 for immediate intervention and Zone 1 for long-term solar deployment. Would you like a detailed breakdown of any specific metric?`;
}

export default function AIChatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      role: 'ai',
      content: AI_RESPONSES.default,
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (text?: string) => {
    const q = text || input.trim();
    if (!q) return;
    setInput('');

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: q,
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: getAIResponse(q),
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1200 + Math.random() * 800);
  };

  const formatContent = (text: string) => {
    return text.split('\n').map((line, i) => {
      const boldLine = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      return <p key={i} style={{ marginBottom: line === '' ? 8 : 2, fontSize: 13, lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: boldLine }} />;
    });
  };

  return (
    <div className="glass-card-static p-5 flex flex-col" style={{ height: 580 }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-bold text-base flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
            <span>💬</span>
            AI Sustainability Advisor
          </h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
            Gemini-powered • Natural language queries on city data
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="status-dot green" />
          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Online</span>
        </div>
      </div>

      {/* Quick questions */}
      <div className="flex gap-1.5 flex-wrap mb-3">
        {QUICK_QUESTIONS.slice(0, 3).map(q => (
          <button
            key={q}
            onClick={() => sendMessage(q)}
            style={{
              background: 'rgba(0,212,170,0.06)',
              border: '1px solid rgba(0,212,170,0.15)',
              color: '#00d4aa',
              fontSize: 10,
              padding: '4px 10px',
              borderRadius: 99,
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            {q}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-1 mb-3">
        {messages.map(msg => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}>
              {msg.role === 'ai' && (
                <div className="flex items-center gap-1.5 mb-2">
                  <span style={{ fontSize: 14 }}>🤖</span>
                  <span style={{ fontSize: 11, color: '#00d4aa', fontWeight: 600 }}>UrbanPulse AI</span>
                  <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{msg.time}</span>
                </div>
              )}
              <div style={{ color: 'var(--text-secondary)' }}>
                {formatContent(msg.content)}
              </div>
              {msg.role === 'user' && (
                <p style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 4, textAlign: 'right' }}>{msg.time}</p>
              )}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="chat-bubble-ai">
              <div className="flex items-center gap-2">
                <span style={{ fontSize: 14 }}>🤖</span>
                <div className="flex gap-1">
                  {[0, 1, 2].map(i => (
                    <div key={i} style={{
                      width: 6, height: 6, borderRadius: '50%',
                      background: '#00d4aa',
                      animation: `blink 1.2s ease-in-out ${i * 0.2}s infinite`,
                    }} />
                  ))}
                </div>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Analyzing city data…</span>
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* More quick questions */}
      <div className="flex gap-1.5 flex-wrap mb-3">
        {QUICK_QUESTIONS.slice(3).map(q => (
          <button
            key={q}
            onClick={() => sendMessage(q)}
            style={{
              background: 'rgba(14,165,233,0.06)',
              border: '1px solid rgba(14,165,233,0.15)',
              color: '#0ea5e9',
              fontSize: 10,
              padding: '4px 10px',
              borderRadius: 99,
              cursor: 'pointer',
            }}
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage()}
          placeholder="Ask about any city zone, emission data, or sustainability strategy…"
          style={{
            flex: 1,
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 10,
            padding: '10px 14px',
            color: 'var(--text-primary)',
            fontSize: 13,
            outline: 'none',
            fontFamily: 'Inter, sans-serif',
          }}
          onFocus={e => { e.target.style.borderColor = 'rgba(0,212,170,0.4)'; }}
          onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; }}
        />
        <button
          onClick={() => sendMessage()}
          className="btn-primary"
          disabled={!input.trim() || isTyping}
          style={{ padding: '10px 16px', opacity: (!input.trim() || isTyping) ? 0.5 : 1 }}
        >
          Send
        </button>
      </div>
    </div>
  );
}

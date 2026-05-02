'use client';
import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { History } from 'lucide-react';

const generateData = (timeframe: string) => {
  const data = [];
  const now = new Date();
  let count = 24;
  let interval = 60 * 60 * 1000;

  if (timeframe === '1w') { count = 7; interval = 24 * 60 * 60 * 1000; }
  if (timeframe === '1m') { count = 30; interval = 24 * 60 * 60 * 1000; }
  if (timeframe === '1y') { count = 12; interval = 30 * 24 * 60 * 60 * 1000; }

  for (let i = count; i >= 0; i--) {
    const t = new Date(now.getTime() - i * interval);
    let label = '';
    if (timeframe === '24h') label = t.getHours() + ':00';
    else if (timeframe === '1w') label = t.toLocaleDateString('en-US', { weekday: 'short' });
    else if (timeframe === '1m') label = t.getDate() + '/' + (t.getMonth() + 1);
    else label = t.toLocaleDateString('en-US', { month: 'short' });

    data.push({
      time: label,
      ammonia: 8 + Math.random() * 6 + (i < 5 ? Math.random() * 8 : 0),
      moisture: 20 + Math.random() * 5 + (i < 8 ? Math.random() * 4 : 0),
      temp: 23 + Math.random() * 3,
    });
  }
  return data;
};

export default function ChartPanel({ title, timeframe = '24h' }: { title?: string, timeframe?: '24h' | '1w' | '1m' | '1y' }) {
  const [data, setData] = useState<any[]>([]);
  const [view, setView] = useState<'all' | 'ammonia' | 'moisture' | 'temp'>('all');

  useEffect(() => {
    setData(generateData(timeframe));
    const t = setInterval(() => setData(generateData(timeframe)), 60000);
    return () => clearInterval(t);
  }, [timeframe]);

  const TABS = ['all', 'ammonia', 'moisture', 'temp'] as const;

  const customTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
      <div style={{ background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.1)', borderRadius: 12, padding: '12px 16px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
        <div style={{ fontSize: 11, color: '#999', marginBottom: 8, fontWeight: 800, textTransform: 'uppercase' }}>{label}</div>
        {payload.map((p: { name: string; value: number; color: string }, i: number) => (
          <div key={i} style={{ fontSize: 14, color: p.color, fontWeight: 700, marginBottom: 4 }}>{p.name}: {p.value.toFixed(1)}</div>
        ))}
      </div>
    );
  };

  return (
    <div className="dash-card" style={{ padding: 24, background: '#FFFFFF' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <History size={18} color="#666" />
          <h3 style={{ fontSize: 18, fontWeight: 800, color: '#1A1A1A' }}>{title || '24-Hour Trends'}</h3>
        </div>

        <div style={{ display: 'flex', gap: 4, background: '#F5F5F5', padding: 4, borderRadius: 10 }}>
          {TABS.map(t => (
            <button key={t} onClick={() => setView(t)} style={{
              padding: '6px 14px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 700,
              background: view === t ? '#FFFFFF' : 'transparent',
              color: view === t ? '#1A1A1A' : '#999',
              boxShadow: view === t ? '0 2px 6px rgba(0,0,0,0.05)' : 'none',
              transition: 'all 0.2s'
            }}>{t === 'all' ? 'All' : t === 'temp' ? 'Temp' : t === 'ammonia' ? 'Ammonia' : 'Moisture'}</button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div style={{ height: 320, width: '100%' }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" vertical={false} />
            <XAxis dataKey="time" tick={{ fill: '#999', fontSize: 11, fontWeight: 600 }} tickLine={false} axisLine={false} dy={10} />
            <YAxis tick={{ fill: '#999', fontSize: 11, fontWeight: 600 }} tickLine={false} axisLine={false} />
            <Tooltip content={customTooltip} />
            <Legend wrapperStyle={{ fontSize: 12, fontWeight: 600, color: '#666', paddingTop: 20 }} />
            {(view === 'all' || view === 'ammonia') && <Line type="monotone" dataKey="ammonia" name="Ammonia" stroke="#FF8A00" strokeWidth={3} dot={false} activeDot={{ r: 6, strokeWidth: 0 }} />}
            {(view === 'all' || view === 'moisture') && <Line type="monotone" dataKey="moisture" name="Moisture" stroke="#3B82F6" strokeWidth={3} dot={false} activeDot={{ r: 6, strokeWidth: 0 }} />}
            {(view === 'all' || view === 'temp') && <Line type="monotone" dataKey="temp" name="Temperature" stroke="#8B0000" strokeWidth={3} dot={false} activeDot={{ r: 6, strokeWidth: 0 }} />}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

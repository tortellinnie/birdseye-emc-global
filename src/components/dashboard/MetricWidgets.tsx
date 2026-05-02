'use client';
import { useState, useEffect } from 'react';
import { Wind, Droplets, Users, Thermometer } from 'lucide-react';

function useSimulatedValue(initial: number, step: number, min: number, max: number) {
  const [val, setVal] = useState(initial);
  useEffect(() => {
    const t = setInterval(() => {
      setVal(v => {
        const change = (Math.random() - 0.5) * step;
        return Math.max(min, Math.min(max, v + change));
      });
    }, 2000);
    return () => clearInterval(t);
  }, [step, min, max]);
  return val;
}

export default function MetricWidgets() {
  const ammonia = useSimulatedValue(12, 0.5, 8, 25);
  const moisture = useSimulatedValue(22, 1, 15, 35);
  const count = useSimulatedValue(4205, 2, 4200, 4210);
  const temp = useSimulatedValue(24.5, 0.2, 22, 28);

  const widgets = [
    {
      title: 'Ammonia (NH₃)',
      value: ammonia.toFixed(1),
      unit: 'ppm',
      icon: <Wind size={18} color="#FF8A00" />,
      color: '#FF8A00',
    },
    {
      title: 'Litter Moisture',
      value: moisture.toFixed(1),
      unit: '%',
      icon: <Droplets size={18} color="#3B82F6" />,
      color: '#3B82F6',
    },
    {
      title: 'House Temp',
      value: temp.toFixed(1),
      unit: '°C',
      icon: <Thermometer size={18} color="#10B981" />,
      color: '#10B981',
    },
    {
      title: 'Flock Count',
      value: Math.round(count).toLocaleString(),
      unit: 'birds',
      icon: <Users size={18} color="#8B0000" />,
      color: '#8B0000',
    },
  ];

  return (
    <div className="dash-card" style={{ padding: 0, overflow: 'hidden', background: '#FFFFFF' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
        {widgets.map((w, i) => (
          <div key={i} style={{ 
            padding: '24px', 
            borderRight: i === widgets.length - 1 ? 'none' : '1px solid rgba(0,0,0,0.05)',
            display: 'flex', flexDirection: 'column', gap: 12
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#666', fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {w.icon}
              {w.title}
            </div>
            
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              <span style={{ fontSize: 36, fontWeight: 900, color: '#1A1A1A', lineHeight: 1 }}>{w.value}</span>
              <span style={{ fontSize: 14, color: '#999', fontWeight: 700 }}>{w.unit}</span>
            </div>
            
          </div>
        ))}
      </div>
    </div>
  );
}

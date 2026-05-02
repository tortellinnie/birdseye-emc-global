'use client';
import { useState } from 'react';
import { Bell, AlertTriangle, Droplets, Info, X } from 'lucide-react';

const INITIAL_ALERTS = [
  { id: 1, type: 'critical', icon: <AlertTriangle size={18} />, title: 'High Ammonia Level', time: 'Just now', desc: 'House 2 NH₃ exceeded 20ppm limit. Ventilation increased automatically.' },
  { id: 2, type: 'warning', icon: <Droplets size={18} />, title: 'Rising Moisture', time: '12m ago', desc: 'Litter moisture in House 1 approaching 28% threshold.' },
  { id: 3, type: 'info', icon: <Info size={18} />, title: 'System Update', time: '2h ago', desc: 'Camera firmware updated to v1.2 successfully.' },
  { id: 4, type: 'warning', icon: <AlertTriangle size={18} />, title: 'Temperature Fluctuation', time: '3h ago', desc: 'House temp dropped below 23°C for 15 mins. Heating engaged.' },
  { id: 5, type: 'info', icon: <Info size={18} />, title: 'Weekly Report Ready', time: '5h ago', desc: 'Your flock health and mortality report for Week 3 is ready to view.' },
  { id: 6, type: 'critical', icon: <Droplets size={18} />, title: 'Water Line Leak Detected', time: '1d ago', desc: 'Abnormal moisture spike detected near water line 4 in House 1. Maintenance required.' },
  { id: 7, type: 'info', icon: <Info size={18} />, title: 'Feed Delivery', time: '1d ago', desc: 'Scheduled feed delivery for House 3 arrived and logged.' },
  { id: 8, type: 'warning', icon: <AlertTriangle size={18} />, title: 'Power Backup Test', time: '2d ago', desc: 'House 2 generator test completed with minor delay.' },
  { id: 9, type: 'info', icon: <Info size={18} />, title: 'Biosecurity Check', time: '3d ago', desc: 'Monthly perimeter audit for House 1-4 completed.' },
  { id: 10, type: 'critical', icon: <AlertTriangle size={18} />, title: 'Fan Motor Failure', time: '3d ago', desc: 'Exhaust fan 3 in House 2 is not responding. Service technician dispatched.' },
];

export default function AlertCenter() {
  const [alerts, setAlerts] = useState(INITIAL_ALERTS);

  const dismiss = (id: number) => setAlerts(alerts.filter(a => a.id !== id));

  return (
    <div className="dash-card" style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 300, height: '100%' }}>
      {/* Header */}
      <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Bell size={18} color="#1A1A1A" />
          <h3 style={{ fontSize: 18, fontWeight: 700, color: '#1A1A1A' }}>Alerts</h3>
        </div>
        <div style={{ fontSize: 12, fontWeight: 600, color: '#666' }}>{alerts.length} New</div>
      </div>

      {/* List */}
      <div style={{ padding: 16, overflowY: 'auto', flex: 1 }}>
        {alerts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 0', color: '#666', fontSize: 14 }}>
            All clear. No active alerts.
          </div>
        ) : (
          alerts.map(a => (
            <div key={a.id} className={`alert-item ${a.type}`} style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 12,
              padding: '12px 16px',
              borderRadius: 12,
              marginBottom: 8,
              border: '1px solid rgba(0,0,0,0.05)',
              background: a.type === 'critical' ? 'rgba(255,0,0,0.05)' : a.type === 'warning' ? 'rgba(255,138,0,0.05)' : '#F9F9F9'
            }}>
              <div style={{ flexShrink: 0, marginTop: 2, color: a.type === 'critical' ? '#FF0000' : a.type === 'warning' ? '#FF8A00' : '#3B82F6' }}>
                {a.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 15, fontWeight: 700, color: '#1A1A1A' }}>{a.title}</span>
                  <span style={{ fontSize: 12, color: '#666', fontWeight: 500 }}>{a.time}</span>
                </div>
                <div style={{ fontSize: 13, color: '#4A4A4A', lineHeight: 1.5, fontWeight: 500 }}>{a.desc}</div>
              </div>
              <button onClick={() => dismiss(a.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#999', padding: 4 }}>
                <X size={14} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

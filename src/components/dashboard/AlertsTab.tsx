'use client';
import { useState } from 'react';
import { Bell, AlertTriangle, Droplets, Info, X, Filter, Thermometer, Wind, Bird } from 'lucide-react';

const ALL_ALERTS = [
  { id: 1, type: 'critical', category: 'ammonia', icon: <Wind size={18} />, title: 'High Ammonia Level', time: 'Just now', desc: 'House 2 NH₃ exceeded 20ppm limit. Ventilation increased automatically.' },
  { id: 2, type: 'warning', category: 'moisture', icon: <Droplets size={18} />, title: 'Rising Moisture', time: '12m ago', desc: 'Litter moisture in House 1 approaching 28% threshold.' },
  { id: 3, type: 'info', category: 'system', icon: <Info size={18} />, title: 'System Update', time: '2h ago', desc: 'Camera firmware updated to v1.2 successfully.' },
  { id: 4, type: 'warning', category: 'temperature', icon: <Thermometer size={18} />, title: 'Temperature Fluctuation', time: '3h ago', desc: 'House temp dropped below 23°C for 15 mins. Heating engaged.' },
  { id: 5, type: 'info', category: 'welfare', icon: <Bird size={18} />, title: 'Flock Activity Alert', time: '5h ago', desc: 'Cluster behavior detected in House 3 rear quadrant. Potential drafts or cold spot.' },
  { id: 6, type: 'critical', category: 'moisture', icon: <Droplets size={18} />, title: 'Water Line Leak Detected', time: '1d ago', desc: 'Abnormal moisture spike detected near water line 4 in House 1. Maintenance required.' },
  { id: 7, type: 'info', category: 'system', icon: <Info size={18} />, title: 'Feed Delivery', time: '1d ago', desc: 'Scheduled feed delivery for House 3 arrived and logged.' },
  { id: 8, type: 'warning', category: 'system', icon: <AlertTriangle size={18} />, title: 'Power Backup Test', time: '2d ago', desc: 'House 2 generator test completed with minor delay.' },
  { id: 9, type: 'info', category: 'system', icon: <Info size={18} />, title: 'Biosecurity Check', time: '3d ago', desc: 'Monthly perimeter audit for House 1-4 completed.' },
  { id: 10, type: 'critical', category: 'welfare', icon: <Bird size={18} />, title: 'Mortality Spike Detected', time: '3d ago', desc: 'Automated bird counting in House 2 shows an 0.8% anomaly in the past 24h. Manual inspection urgent.' },
];

export default function AlertsTab() {
  const [severityFilter, setSeverityFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [alerts, setAlerts] = useState(ALL_ALERTS);

  const filteredAlerts = alerts.filter(a => {
    const matchesSeverity = severityFilter === 'all' || a.type === severityFilter;
    const matchesCategory = categoryFilter === 'all' || a.category === categoryFilter;
    return matchesSeverity && matchesCategory;
  });

  const dismiss = (id: number) => setAlerts(alerts.filter(a => a.id !== id));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, width: '100%', color: '#1A1A1A' }}>
      {/* Dual Row Filters */}
      <div className="dash-card" style={{ padding: '32px', background: '#FFFFFF' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          
          {/* Row 1: Severity */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ width: 140, fontSize: 13, fontWeight: 800, color: '#999', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Severity</div>
            <div style={{ display: 'flex', gap: 8 }}>
              {(['all', 'critical', 'warning', 'info']).map(f => (
                <button
                  key={f}
                  onClick={() => setSeverityFilter(f)}
                  style={{
                    padding: '10px 24px', borderRadius: 12, fontSize: 13, fontWeight: 800, textTransform: 'capitalize', cursor: 'pointer', transition: 'all 0.2s',
                    background: severityFilter === f ? '#8B0000' : '#F5F5F5',
                    color: severityFilter === f ? '#FFFFFF' : '#666666', border: 'none'
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div style={{ height: '1px', background: '#EEEEEE', width: '100%' }} />

          {/* Row 2: Category */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ width: 140, fontSize: 13, fontWeight: 800, color: '#999', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Environment</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {[
                { id: 'all', label: 'All Categories' },
                { id: 'ammonia', label: 'Ammonia' },
                { id: 'temperature', label: 'Temperature' },
                { id: 'moisture', label: 'Moisture' },
                { id: 'welfare', label: 'Bird Welfare' }
              ].map(f => (
                <button
                  key={f.id}
                  onClick={() => setCategoryFilter(f.id)}
                  style={{
                    padding: '10px 24px', borderRadius: 12, fontSize: 13, fontWeight: 800, cursor: 'pointer', transition: 'all 0.2s',
                    background: categoryFilter === f.id ? '#059669' : '#F5F5F5',
                    color: categoryFilter === f.id ? '#FFFFFF' : '#666666', border: 'none'
                  }}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Stats Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#666', fontSize: 14, fontWeight: 700 }}>
          <Filter size={16} />
          Showing {filteredAlerts.length} results
        </div>
        {(severityFilter !== 'all' || categoryFilter !== 'all') && (
          <button onClick={() => { setSeverityFilter('all'); setCategoryFilter('all'); }} style={{ background: 'none', border: 'none', color: '#8B0000', fontWeight: 800, cursor: 'pointer', fontSize: 14 }}>
            Clear all filters
          </button>
        )}
      </div>

      {/* List */}
      <div className="dash-card" style={{ padding: 24, background: '#FFFFFF' }}>
        {filteredAlerts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0', color: '#999' }}>
            <Bell size={64} style={{ opacity: 0.1, marginBottom: 16 }} />
            <p style={{ fontSize: 20, fontWeight: 800, color: '#1A1A1A' }}>No matching alerts found.</p>
            <p style={{ fontSize: 14, fontWeight: 600 }}>Try adjusting your filters to see more results.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {filteredAlerts.map(a => (
              <div key={a.id} style={{ 
                margin: 0, padding: 24, borderRadius: 20, display: 'flex', alignItems: 'flex-start', gap: 20,
                background: a.type === 'critical' ? 'rgba(255,0,0,0.05)' : a.type === 'warning' ? 'rgba(255,165,0,0.05)' : '#F9F9F9',
                border: '1px solid rgba(0,0,0,0.05)'
              }}>
                <div style={{ 
                  width: 56, height: 56, borderRadius: 14, flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: a.type === 'critical' ? '#FF0000' : a.type === 'warning' ? '#FF8A00' : '#3B82F6',
                  color: '#FFFFFF'
                }}>
                  {a.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                        <h4 style={{ fontSize: 20, fontWeight: 900, color: '#1A1A1A', margin: 0 }}>{a.title}</h4>
                        <span style={{ fontSize: 10, fontWeight: 900, textTransform: 'uppercase', padding: '3px 10px', borderRadius: 6, background: 'rgba(0,0,0,0.08)', color: '#666', letterSpacing: '0.05em' }}>
                          {a.category}
                        </span>
                      </div>
                      <span style={{ fontSize: 13, color: '#999', fontWeight: 700 }}>{a.time}</span>
                    </div>
                    <button onClick={() => dismiss(a.id)} style={{ padding: 10, background: 'rgba(0,0,0,0.05)', border: 'none', borderRadius: 10, cursor: 'pointer', color: '#999', transition: 'all 0.2s' }}>
                      <X size={18} />
                    </button>
                  </div>
                  <p style={{ fontSize: 16, color: '#4A4A4A', lineHeight: 1.6, maxWidth: '95%', fontWeight: 500 }}>{a.desc}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

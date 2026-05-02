'use client';
import { useState, useEffect } from 'react';
import DashboardSidebar from './DashboardSidebar';
import MetricWidgets from './MetricWidgets';
import AlertCenter from './AlertCenter';
import CameraFeed from './CameraFeed';
import ChartPanel from './ChartPanel';
import AiInsights from './AiInsights';
import AlertsTab from './AlertsTab';
import SettingsTab from './SettingsTab';
import ProfileTab from './ProfileTab';
import { Bell, RefreshCw, Camera } from 'lucide-react';

export default function DashboardClient() {
  const [time, setTime] = useState<Date | null>(null);
  const [activeTab, setActiveTab] = useState('Overview');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTime(new Date());
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ 
      display: 'flex', 
      minHeight: '100vh', 
      background: '#FDF5E6',
      color: '#1A1A1A', // FORCE DARK TEXT GLOBALLY FOR DASHBOARD
      fontFamily: 'Inter, sans-serif'
    }}>
      {/* Sidebar */}
      <div className="db-sidebar-desktop">
        <DashboardSidebar active={activeTab} onNavigate={setActiveTab} />
      </div>

      {/* Main content */}
      <main style={{ flex: 1, marginLeft: 240, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}
        className="db-main">
        {/* Top bar */}
        <header style={{
          padding: '24px 32px', 
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: '#8B0000',
          position: 'sticky', top: 0, zIndex: 40,
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <div>
              <h1 style={{ fontSize: 26, fontWeight: 950, marginBottom: 4, color: '#fff', letterSpacing: '-0.03em' }}>
                {activeTab === 'Overview' ? 'Sunrise Poultry Co. Overview' : activeTab}
              </h1>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', fontWeight: 600 }}>
                {mounted && time ? (
                  `${time.toLocaleDateString('en-PH', { weekday: 'long', month: 'long', day: 'numeric' })} · ${time.toLocaleTimeString()}`
                ) : ''}
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button id="dash-refresh" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 18px', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, color: '#fff', fontSize: 13, cursor: 'pointer', fontWeight: 700 }}>
              <RefreshCw size={14} /> Refresh
            </button>
            <div style={{ position: 'relative' }}>
              <button id="dash-notifications" style={{ width: 44, height: 44, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#fff' }}>
                <Bell size={18} />
              </button>
              <span style={{ position: 'absolute', top: -2, right: -2, width: 20, height: 20, background: '#FF0000', borderRadius: '50%', fontSize: 11, fontWeight: 900, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #8B0000' }}>3</span>
            </div>
          </div>
        </header>

        {/* Dashboard body */}
        <div style={{ padding: 32, flex: 1 }}>
          {/* RESET COLOR FOR CONTENT AREA */}
          <div style={{ color: '#1A1A1A' }}>
            {activeTab === 'Overview' && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 24, alignItems: 'stretch' }} className="db-main-grid">
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                  <AiInsights />
                  <CameraFeed showHouseSwitcher={true} />
                  <MetricWidgets />
                  <ChartPanel />
                </div>

                <AlertCenter />
              </div>
            )}

            {activeTab === 'Cameras' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 24 }}>
                <CameraFeed title="House 1 - Main Feed" />
                <CameraFeed title="House 2 - Feeding Line" />
                <CameraFeed title="House 3 - Rear Exit" />
                <button style={{
                  height: 520, border: '2px dashed rgba(0,0,0,0.1)', borderRadius: 24,
                  background: 'rgba(0,0,0,0.02)', color: '#666',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  gap: 16, cursor: 'pointer', transition: 'all 0.2s', fontSize: 16, fontWeight: 700
                }}>
                  <div style={{ width: 56, height: 56, borderRadius: '50%', background: '#8B0000', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 20px rgba(139,0,0,0.2)' }}>
                    <Camera size={24} />
                  </div>
                  Add New Camera
                </button>
              </div>
            )}

            {activeTab === 'History' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
                <ChartPanel title="24-Hour Trends" timeframe="24h" />
                <ChartPanel title="Weekly Trends" timeframe="1w" />
                <ChartPanel title="Monthly Trends" timeframe="1m" />
                <ChartPanel title="Yearly Trends" timeframe="1y" />
              </div>
            )}
            {activeTab === 'Alerts' && <AlertsTab />}
            {activeTab === 'Settings' && <SettingsTab />}
            {activeTab === 'Profile' && <ProfileTab />}
          </div>
        </div>
      </main>

      <style>{`
        .db-sidebar-desktop { display: block; }
        @media (max-width: 1024px) {
          .db-sidebar-desktop { display: none; }
          .db-main { margin-left: 0 !important; }
          .db-main-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

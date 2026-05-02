'use client';
import { User, MapPin, Calendar, Award, ShieldCheck, Activity, BarChart3 } from 'lucide-react';

export default function ProfileTab() {
  const STATS = [
    { label: 'Active Farms', value: '3', icon: <MapPin size={20} />, color: '#FFFFFF' },
    { label: 'Total Houses', value: '42', icon: <Award size={20} />, color: '#FFFFFF' },
    { label: 'Health Index', value: '98%', icon: <Activity size={20} />, color: '#10B981' },
    { label: 'Managed', value: '1.2M', icon: <BarChart3 size={20} />, color: '#FFFFFF' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, width: '100%', color: '#1A1A1A' }}>
      
      {/* Integrated Profile Header + Stats */}
      <div className="dash-card" style={{ 
        padding: '48px', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        gap: 60, 
        background: 'linear-gradient(135deg, #8B0000 0%, #5E0000 100%)', 
        border: 'none', 
        color: '#fff', 
        borderRadius: 24, 
        boxShadow: '0 25px 60px rgba(139,0,0,0.25)' 
      }}>
        {/* Left: Profile Info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 40, flex: 1 }}>
          <div style={{ position: 'relative' }}>
            <div style={{ width: 150, height: 150, borderRadius: '50%', border: '6px solid rgba(255,255,255,0.1)', overflow: 'hidden', background: '#fff' }}>
              <img 
                src="/user_avatar.png" 
                alt="John Doe" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div style={{ position: 'absolute', bottom: 12, right: 12, width: 32, height: 32, background: '#10B981', borderRadius: '50%', border: '4px solid #8B0000', boxShadow: '0 0 15px rgba(16,185,129,0.5)' }} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 8 }}>
              <h1 style={{ fontSize: 40, fontWeight: 950, margin: 0, letterSpacing: '-0.04em', color: '#FFFFFF' }}>John Doe</h1>
              <div style={{ background: 'rgba(255,255,255,0.15)', padding: '5px 16px', borderRadius: 20, fontSize: 11, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#FFFFFF' }}>
                PRO MANAGER
              </div>
            </div>
            <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.7)', marginBottom: 24, fontWeight: 600 }}>Chief Operations Officer @ Sunrise Poultry Co.</p>
            <div style={{ display: 'flex', gap: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'rgba(255,255,255,0.5)', fontWeight: 600 }}>
                <MapPin size={16} /> Georgia, USA
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'rgba(255,255,255,0.5)', fontWeight: 600 }}>
                <Calendar size={16} /> Since 2021
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'rgba(255,255,255,0.5)', fontWeight: 600 }}>
                <ShieldCheck size={16} /> Verified
              </div>
            </div>
          </div>
        </div>

        {/* Right: Integrated Stats Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: 20,
          background: 'rgba(0,0,0,0.2)',
          padding: '24px',
          borderRadius: 20,
          border: '1px solid rgba(255,255,255,0.05)',
          minWidth: 420
        }}>
          {STATS.map((stat, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(255,255,255,0.08)', color: stat.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {stat.icon}
              </div>
              <div>
                <div style={{ fontSize: 24, fontWeight: 950, color: '#FFFFFF', lineHeight: 1 }}>{stat.value}</div>
                <div style={{ fontSize: 11, fontWeight: 800, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: 4 }}>{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 24 }}>
        {/* About Section */}
        <div className="dash-card" style={{ padding: 40, borderRadius: 24, background: '#FFFFFF' }}>
          <h3 style={{ fontSize: 20, fontWeight: 900, color: '#1A1A1A', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 12 }}>
            <User size={20} color="#8B0000" /> About Manager
          </h3>
          <p style={{ fontSize: 16, color: '#4A4A4A', lineHeight: 1.8, marginBottom: 24, fontWeight: 500 }}>
            John is a veteran poultry operations specialist with over 15 years of experience in high-density flock management. He specializes in AI-driven environmental optimization and biosecurity protocols.
          </p>
          <div style={{ borderTop: '1px solid #EEEEEE', paddingTop: 24 }}>
            <h4 style={{ fontSize: 12, fontWeight: 900, color: '#999', textTransform: 'uppercase', marginBottom: 16, letterSpacing: '0.1em' }}>Key Expertise</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {['Automated Ventilation', 'Nutritional Calibration', 'Epidemiological Guarding', 'Real-time Telemetry'].map(tag => (
                <span key={tag} style={{ padding: '8px 16px', background: '#F5F5F5', borderRadius: 10, fontSize: 13, fontWeight: 700, color: '#4A4A4A' }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Farm Summary Card */}
        <div className="dash-card" style={{ padding: 40, borderRadius: 24, background: '#FFFFFF' }}>
          <h3 style={{ fontSize: 20, fontWeight: 900, color: '#1A1A1A', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12 }}>
            <Award size={20} color="#8B0000" /> Farm Summary
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 15, fontWeight: 700, color: '#666' }}>Primary Site</span>
              <span style={{ fontSize: 15, fontWeight: 900, color: '#1A1A1A' }}>Sunrise North</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 15, fontWeight: 700, color: '#666' }}>Current Flock Age</span>
              <span style={{ fontSize: 15, fontWeight: 900, color: '#1A1A1A' }}>Day 14 (Week 3)</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 15, fontWeight: 700, color: '#666' }}>Feed Efficiency</span>
              <span style={{ fontSize: 15, fontWeight: 900, color: '#10B981' }}>1.42 FCR (Optimal)</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 15, fontWeight: 700, color: '#666' }}>Biosecurity Level</span>
              <span style={{ fontSize: 15, fontWeight: 900, color: '#8B0000' }}>Level 4 (Elite)</span>
            </div>
            <button style={{ 
              marginTop: 12, padding: '16px', background: '#F9F9F9', border: '1px solid #DDD', 
              borderRadius: 16, fontSize: 14, fontWeight: 800, color: '#1A1A1A', cursor: 'pointer', transition: 'all 0.2s' 
            }}>
              View Full Farm Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

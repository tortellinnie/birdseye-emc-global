'use client';
import { useState } from 'react';
import { Camera, Settings2, Maximize2, ChevronDown } from 'lucide-react';

export default function CameraFeed({ 
  title = 'Live Feed', 
  showHouseSwitcher = false 
}: { 
  title?: string, 
  showHouseSwitcher?: boolean 
}) {
  const [house, setHouse] = useState('House 2');

  return (
    <div className="dash-card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', background: '#FFFFFF' }}>
      {/* Header */}
      <div style={{ padding: '16px 24px', borderBottom: '1px solid rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#FFFFFF' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Camera size={20} color="#8B0000" />
            <h3 style={{ fontSize: 18, fontWeight: 900, color: '#1A1A1A', margin: 0 }}>{title}</h3>
          </div>
          
          {/* House Switcher (Optional) */}
          {showHouseSwitcher && (
            <div style={{ position: 'relative' }}>
              <select 
                value={house} 
                onChange={(e) => setHouse(e.target.value)}
                style={{
                  appearance: 'none', background: '#F5F5F5', border: '1px solid #EEEEEE', borderRadius: 10,
                  padding: '8px 36px 8px 14px', fontSize: 14, fontWeight: 700, color: '#1A1A1A', cursor: 'pointer', outline: 'none'
                }}
              >
                <option>House 1</option>
                <option>House 2</option>
                <option>House 3</option>
                <option>House 4</option>
              </select>
              <ChevronDown size={14} color="#666" style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
            </div>
          )}
        </div>

        {/* Clean Header - No Zones */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#10B981', boxShadow: '0 0 10px #10B981' }} />
          <span style={{ fontSize: 12, fontWeight: 700, color: '#10B981', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Camera Online</span>
        </div>
      </div>

      {/* Video Area */}
      <div style={{ position: 'relative', backgroundImage: 'url(/poultry-cam.png)', backgroundSize: 'cover', backgroundPosition: 'center', flex: 1, minHeight: 560, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* HUD: Status */}
        <div style={{ position: 'absolute', top: 20, left: 20, display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(0,0,0,0.7)', padding: '6px 14px', borderRadius: 10, color: '#fff', fontSize: 12, fontWeight: 700, backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)' }}>
           <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#10B981', boxShadow: '0 0 10px #10B981' }} />
           LIVE • {house} • 1080p
        </div>

        {/* HUD Controls */}
        <div style={{ position: 'absolute', bottom: 20, right: 20, display: 'flex', gap: 10 }}>
          <button style={{ width: 40, height: 40, background: 'rgba(255,255,255,0.95)', border: '1px solid rgba(0,0,0,0.1)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}>
            <Settings2 size={18} color="#1A1A1A" />
          </button>
          <button style={{ width: 40, height: 40, background: 'rgba(255,255,255,0.95)', border: '1px solid rgba(0,0,0,0.1)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}>
            <Maximize2 size={18} color="#1A1A1A" />
          </button>
        </div>
      </div>
    </div>
  );
}

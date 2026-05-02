'use client';
import { Sparkles } from 'lucide-react';

export default function AiInsights() {
  return (
    <div className="dash-card" style={{ 
      padding: 0, 
      position: 'relative', 
      overflow: 'hidden',
      border: '2px solid #059669',
      boxShadow: '0 8px 30px rgba(5, 150, 105, 0.15)',
      background: '#FFFFFF'
    }}>
      {/* AI Header */}
      <div style={{ background: '#059669', padding: '12px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Sparkles size={18} color="#fff" />
          <h3 style={{ fontSize: 18, fontWeight: 800, color: '#fff', letterSpacing: '0.01em' }}>BIRDSEYE AI INSIGHT</h3>
        </div>
        <div style={{ background: '#fff', color: '#059669', padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 900 }}>AI OPTIMIZATION</div>
      </div>

      <div style={{ padding: 20 }}>
        <p style={{ fontSize: 16, color: '#1A1A1A', lineHeight: 1.6, marginBottom: 16, fontWeight: 500 }}>
          Ammonia levels in <strong style={{ color: '#059669' }}>House 2</strong> have been steadily rising over the past 4 hours. Litter moisture is approaching the 28% threshold in this area.
        </p>

        <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', borderLeft: '4px solid #059669', padding: '16px', borderRadius: '0 8px 8px 0', fontSize: 15, fontWeight: 700, color: '#065F46' }}>
          <div style={{ marginBottom: 4, fontSize: 12, textTransform: 'uppercase', opacity: 0.8 }}>Recommendation</div>
          Increase ventilation in House 2 by 15% and inspect water lines for minor leaks immediately.
        </div>
      </div>
    </div>
  );
}

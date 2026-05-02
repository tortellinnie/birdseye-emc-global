'use client';
import { motion } from 'framer-motion';
import { Cpu, Wifi, Database, Layers, ThermometerSnowflake, ShieldCheck } from 'lucide-react';

const TECH_ITEMS = [
  { icon: <Cpu size={32} />, title: 'Edge Processing', desc: 'On-device AI processing ensures real-time detection even if your internet connection is unstable.' },
  { icon: <Wifi size={32} />, title: 'LoRaWAN Connectivity', desc: 'Long-range wireless transmission that penetrates metal walls and covers thousands of square meters.' },
  { icon: <Database size={32} />, title: 'Real-time Telemetry', desc: 'Millisecond latency for critical alerts, ensuring your dashboard is always current.' },
  { icon: <ThermometerSnowflake size={32} />, title: 'Thermal Durability', desc: 'Operating range from -10°C to 55°C, designed to withstand the heat of tropical poultry houses.' },
  { icon: <ShieldCheck size={32} />, title: 'Secure Encryption', desc: 'End-to-end AES-256 encryption for all farm data, ensuring your operational privacy is never compromised.' },
  { icon: <Layers size={32} />, title: 'Modular Design', desc: 'Easily expand your monitoring network as you add more houses or zones to your operation.' },
];

export default function TechSection() {
  return (
    <section id="tech" style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      position: 'relative',
      padding: '120px 24px',
      overflow: 'hidden',
      background: '#000'
    }}>
      {/* Cinematic Background */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'url("/tech_bg.png")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'brightness(0.25)',
      }} />

      {/* Overlays */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 70% 50%, rgba(59, 130, 246, 0.15), transparent 60%)', zIndex: 1 }} />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '20vh', background: 'linear-gradient(to bottom, #0F0F11, transparent)', zIndex: 2 }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '20vh', background: 'linear-gradient(to top, #000, transparent)', zIndex: 2 }} />

      <div style={{ maxWidth: 1400, margin: '0 auto', position: 'relative', zIndex: 10, width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: 80 }}>
          <div className="section-label" style={{ color: '#3B82F6', background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)' }}>TECHNOLOGY</div>
          <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900, color: '#fff', marginBottom: 24, letterSpacing: '-0.04em' }}>
            Military-Grade <span style={{ color: '#3B82F6' }}>Hardware</span>
          </h2>
          <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.6)', maxWidth: 700, margin: '0 auto', lineHeight: 1.7 }}>
            Built to survive the toughest farm conditions. Our sensors and cameras are IP67-rated, dust-proof, and chemical-resistant.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: 32 }}>
          {TECH_ITEMS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              style={{
                background: 'rgba(255,255,255,0.03)',
                backdropFilter: 'blur(30px)',
                padding: '48px 40px',
                borderRadius: 24,
                border: '1px solid rgba(255,255,255,0.08)',
                textAlign: 'center',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.4)'; e.currentTarget.style.background = 'rgba(255, 255, 255, 0.06)'; e.currentTarget.style.transform = 'translateY(-8px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)'; e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <div style={{ color: '#3B82F6', marginBottom: 24, display: 'flex', justifyContent: 'center' }}>{t.icon}</div>
              <h3 style={{ fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 16 }}>{t.title}</h3>
              <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, margin: 0 }}>{t.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

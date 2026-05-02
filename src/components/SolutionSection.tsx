'use client';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, BarChart, Smartphone } from 'lucide-react';

const FEATURES = [
  { icon: <ShieldCheck size={28} />, title: 'Real-time Guard', desc: 'AI-driven anomaly detection triggers alerts for unusual mortality or flock behavior instantly.' },
  { icon: <Zap size={28} />, title: 'Auto-Ventilation', desc: 'Smart sensors sync with your ventilation systems to drop NH₃ levels before they reach toxic thresholds.' },
  { icon: <BarChart size={28} />, title: 'Growth Analytics', desc: 'Predict harvest weights and FCR with precision data gathered from daily bird tracking.' },
  { icon: <Smartphone size={28} />, title: 'Remote Control', desc: 'Manage your entire operation from anywhere in the world with our high-fidelity mobile app.' },
];

export default function SolutionSection() {
  return (
    <section id="solution" style={{ 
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
        backgroundImage: 'url("/solution_bg.png")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'brightness(0.35)',
      }} />

      {/* Top & Bottom Fades for Seamless Transition */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '20vh', background: 'linear-gradient(to bottom, #000, transparent)', zIndex: 1 }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '20vh', background: 'linear-gradient(to top, #000, transparent)', zIndex: 1 }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 10, width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 80, alignItems: 'center' }}>
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="section-label" style={{ color: '#10B981', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}>THE SOLUTION</div>
            <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900, color: '#fff', marginBottom: 24, lineHeight: 1.1, letterSpacing: '-0.03em' }}>
              From Monitoring <br /> To <span style={{ color: '#10B981' }}>Mastery</span>
            </h2>
            <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.7)', marginBottom: 48, lineHeight: 1.7, fontWeight: 500 }}>
              Birdseye doesn't just watch; it understands. Our platform translates raw sensor data into actionable insights that protect your livestock and your livelihood.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
              {FEATURES.map((f, i) => (
                <div key={i}>
                  <div style={{ color: '#10B981', marginBottom: 12 }}>{f.icon}</div>
                  <h4 style={{ fontSize: 18, fontWeight: 800, color: '#fff', marginBottom: 8 }}>{f.title}</h4>
                  <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', lineHeight: 1.5 }}>{f.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            style={{ position: 'relative' }}
          >
            <div style={{ 
              borderRadius: 32, overflow: 'hidden', 
              boxShadow: '0 50px 100px rgba(0,0,0,0.5)',
              border: '1px solid rgba(255,255,255,0.1)'
            }}>
              <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200" 
                alt="Dashboard" 
                style={{ width: '100%', display: 'block' }} 
              />
            </div>
            {/* Floating UI elements */}
            <div style={{ position: 'absolute', top: -30, right: -30, background: '#10B981', color: '#fff', padding: '20px 32px', borderRadius: 20, fontWeight: 800, boxShadow: '0 20px 40px rgba(16,185,129,0.3)' }}>
              98% Health Score
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

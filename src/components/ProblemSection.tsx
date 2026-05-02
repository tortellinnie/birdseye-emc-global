'use client';
import { AlertTriangle, Wind, Bug, Bird, Thermometer, ClipboardList } from 'lucide-react';
import { motion } from 'framer-motion';

const PROBLEMS = [
  {
    icon: <Wind size={24} />,
    color: '#FF4D4D',
    bg: 'rgba(255, 77, 77, 0.15)',
    title: 'Ammonia Toxicity',
    stat: '70%',
    statLabel: 'of respiratory deaths',
    description: 'Ammonia gas accumulates silently in poorly ventilated houses, triggering respiratory issues and compromising immune systems.',
  },
  {
    icon: <AlertTriangle size={24} />,
    color: '#FF8A00',
    bg: 'rgba(255, 138, 0, 0.15)',
    title: 'The Monitoring Gap',
    stat: '8h+',
    statLabel: 'between manual checks',
    description: 'Traditional inspection cycles miss rapid humidity spikes. By the time the next human walkthrough occurs, damage is already spread.',
  },
  {
    icon: <Bug size={24} />,
    color: '#3B82F6',
    bg: 'rgba(59, 130, 246, 0.15)',
    title: 'Bacterial Pathogens',
    stat: '3×',
    statLabel: 'infection rate in wet litter',
    description: 'Wet litter is an ideal breeding ground for harmful bacteria. Moisture above 30% dramatically accelerates pathogen growth.',
  },
  {
    icon: <Thermometer size={24} />,
    color: '#F59E0B',
    bg: 'rgba(245, 158, 11, 0.15)',
    title: 'Thermal Stress',
    stat: '15%',
    statLabel: 'drop in feed conversion',
    description: 'Heat stress or cold drafts cause birds to stop eating and use energy for temperature regulation, devastating your growth ratios.',
  },
  {
    icon: <ClipboardList size={24} />,
    color: '#8B5CF6',
    bg: 'rgba(139, 92, 246, 0.15)',
    title: 'Inventory Blindness',
    stat: '4.2%',
    statLabel: 'unaccounted mortality',
    description: 'Without real-time vision, dead birds can remain in the house for hours, increasing infection risk and skewing inventory data.',
  },
  {
    icon: <Bird size={24} />,
    color: '#FF0000',
    bg: 'rgba(255, 0, 0, 0.15)',
    title: 'Avian Influenza',
    stat: '100%',
    statLabel: 'potential flock loss',
    description: 'Rapid anomaly detection is the only defense against outbreaks that can wipe out entire operations in a matter of days.',
  },
];

export default function ProblemSection() {
  return (
    <section 
      id="problem" 
      style={{ 
        padding: '120px 24px', 
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden'
      }}
    >
      {/* Real-life Background with Red Tint */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'url("/problem_bg.png")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'brightness(0.3) saturate(1.2)',
      }} />
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to bottom, #0F0F11 0%, rgba(139, 0, 0, 0.45) 15%, rgba(0, 0, 0, 0.95) 100%)',
        mixBlendMode: 'multiply',
        zIndex: 1
      }} />

      {/* Content Container */}
      <motion.div 
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{ maxWidth: 1400, margin: '0 auto', position: 'relative', zIndex: 2, width: '100%' }}
      >
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 80 }}>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            style={{ 
              display: 'inline-block', padding: '6px 16px', borderRadius: 20, 
              background: 'rgba(255, 0, 0, 0.2)', border: '1px solid rgba(255, 0, 0, 0.3)',
              fontSize: 11, fontWeight: 900, color: '#FF4D4D', letterSpacing: '0.15em', marginBottom: 24, textTransform: 'uppercase'
            }}
          >
            Critical Operational Hazards
          </motion.div>
          <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900, color: '#fff', marginBottom: 24, letterSpacing: '-0.04em', lineHeight: 1.1 }}>
            The Industry Under <br /> <span style={{ color: '#FF4D4D' }}>Silent Threat</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 18, maxWidth: 640, margin: '0 auto', lineHeight: 1.6, fontWeight: 500 }}>
            Every minute of unmonitored air or water quality is a gamble with your margins. 
            Birdseye eliminates the blind spots in modern poultry production.
          </p>
        </div>

        {/* Problem cards - Grid fixed for 3x2 on desktop */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', 
          gap: 32 
        }}>
          {PROBLEMS.map((p, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
              style={{ 
                background: 'rgba(255, 255, 255, 0.04)', 
                backdropFilter: 'blur(24px)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: 24,
                padding: '48px 40px',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(255, 77, 77, 0.4)'; e.currentTarget.style.background = 'rgba(255, 255, 255, 0.07)'; e.currentTarget.style.transform = 'translateY(-8px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)'; e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
                <div style={{
                  width: 52, height: 52, borderRadius: 14,
                  background: p.bg,
                  color: p.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  {p.icon}
                </div>
                <h3 style={{ fontSize: 22, fontWeight: 800, color: '#fff', margin: 0 }}>{p.title}</h3>
              </div>

              {/* Big stat with fixed alignment */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                <span style={{ fontSize: 44, fontWeight: 900, color: p.color, lineHeight: 1 }}>{p.stat}</span>
                <span style={{ 
                  fontSize: 12, color: 'rgba(255,255,255,0.45)', fontWeight: 800, 
                  textTransform: 'uppercase', letterSpacing: '0.05em', lineHeight: 1.2,
                  maxWidth: 160
                }}>
                  {p.statLabel}
                </span>
              </div>

              <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, margin: 0 }}>{p.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

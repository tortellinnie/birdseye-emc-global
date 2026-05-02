'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ChevronRight, Play } from 'lucide-react';

export default function HeroSection() {
  return (
    <section style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      background: '#000'
    }}>
      {/* Cinematic Background */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'url("/hero_bg.png")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'brightness(0.4)',
      }} />
      
      {/* Animated Glow Overlay */}
      <motion.div 
        animate={{ 
          opacity: [0.4, 0.6, 0.4],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: 'absolute',
          top: '20%',
          left: '10%',
          width: '60vw',
          height: '60vh',
          background: 'radial-gradient(circle, rgba(139, 0, 0, 0.3) 0%, transparent 70%)',
          filter: 'blur(80px)',
          zIndex: 1
        }}
      />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 10, textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 16px', background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 100, marginBottom: 32 }}>
            <span style={{ width: 8, height: 8, background: '#FF0000', borderRadius: '50%', boxShadow: '0 0 10px #FF0000' }} />
            <span style={{ fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.8)', letterSpacing: '0.05em' }}>NEXT-GEN POULTRY TELEMETRY IS HERE</span>
          </div>

          <h1 style={{ fontSize: 'clamp(3.5rem, 8vw, 6.5rem)', fontWeight: 900, lineHeight: 0.95, color: '#fff', letterSpacing: '-0.04em', marginBottom: 32 }}>
            The Eyes <br /> <span style={{ color: '#FF0000', filter: 'drop-shadow(0 0 20px rgba(255,0,0,0.3))' }}>Of Your Farm</span>
          </h1>

          <p style={{ fontSize: 'clamp(1.1rem, 2vw, 1.4rem)', color: 'rgba(255,255,255,0.7)', maxWidth: 700, margin: '0 auto 48px', lineHeight: 1.6, fontWeight: 500 }}>
            Advanced AI monitoring for high-density poultry operations. 
            Detect anomalies, optimize feed, and protect your margins with 24/7 vision.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, justifyContent: 'center' }}>
            <Link href="/login" className="btn-primary" style={{ padding: '18px 48px', fontSize: 17, height: 'auto' }}>
              Access Dashboard <ChevronRight size={20} />
            </Link>
            <button className="btn-secondary" style={{ padding: '18px 40px', fontSize: 17, height: 'auto', background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)' }}>
              Watch Demo <Play size={18} fill="currentColor" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Gradient Fade */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '30vh', background: 'linear-gradient(to top, #0F0F11, transparent)', zIndex: 5 }} />
    </section>
  );
}

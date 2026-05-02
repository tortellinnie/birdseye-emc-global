'use client';
import Link from 'next/link';
import { Mail, Share2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ background: '#0A0A0B', borderTop: '1px solid rgba(255,255,255,0.05)', padding: '80px 24px 40px' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 64, marginBottom: 80 }}>
          
          {/* Brand */}
          <div style={{ maxWidth: 360 }}>
            <Link href="/" style={{ display: 'inline-block', marginBottom: 24 }}>
              <img src="/logo_white.png" alt="Birdseye Logo" style={{ height: 48, width: 'auto' }} />
            </Link>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 15, lineHeight: 1.7, marginBottom: 32 }}>
              Giving poultry farms the eyes they never had. Intelligent monitoring for healthier flocks and optimized production margins.
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              {[
                { icon: <Share2 size={16} />, id: 'footer-twitter', label: 'X' },
                { icon: <span style={{fontSize:14,fontWeight:800}}>in</span>, id: 'footer-linkedin', label: 'LinkedIn' },
                { icon: <Mail size={16} />, id: 'footer-email', label: 'Email' },
              ].map((s, i) => (
                <a key={i} href="#" id={s.id} aria-label={s.label} style={{
                  width: 40, height: 40, borderRadius: 12,
                  background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'rgba(255,255,255,0.6)', textDecoration: 'none',
                  transition: 'all 0.2s ease',
                }}
                onMouseOver={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; }}
                onMouseOut={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 style={{ fontSize: 13, fontWeight: 900, color: '#fff', marginBottom: 24, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Product</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {['Features', 'Hardware', 'Pricing', 'Dashboard Demo'].map(l => (
                <a key={l} href="#" style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, textDecoration: 'none', fontWeight: 500 }}>{l}</a>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: 13, fontWeight: 900, color: '#fff', marginBottom: 24, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Company</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {['About Us', 'Sustainability', 'Careers', 'Contact'].map(l => (
                <a key={l} href="#" style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, textDecoration: 'none', fontWeight: 500 }}>{l}</a>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: 13, fontWeight: 900, color: '#fff', marginBottom: 24, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Legal</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(l => (
                <a key={l} href="#" style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, textDecoration: 'none', fontWeight: 500 }}>{l}</a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div style={{ paddingTop: 40, borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 14, fontWeight: 500 }}>
            © {new Date().getFullYear()} Birdseye AgTech. All rights reserved.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#10B981', boxShadow: '0 0 10px #10B981' }} />
            <span style={{ fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Systems Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Problem', href: '#problem' },
    { label: 'Solution', href: '#solution' },
    { label: 'Tech Stack', href: '#tech' },
    { label: 'Pricing', href: '#pricing' },
  ];

  return (
    <nav
      id="navbar"
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 100,
        padding: scrolled ? '12px 0' : '20px 0',
        background: scrolled ? 'rgba(15,15,17,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : 'none',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center' }}>
        
        {/* Logo - Left aligned */}
        <div style={{ flex: '0 0 200px' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
            <img src="/logo_white.png" alt="Birdseye Logo" style={{ height: 36, width: 'auto', objectFit: 'contain' }} />
            <span style={{ fontSize: 20, fontWeight: 900, color: '#fff', letterSpacing: '-0.02em', textTransform: 'uppercase' }}>Birdseye</span>
          </Link>
        </div>

        {/* Desktop links - PERFECTLY CENTERED */}
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', gap: 32 }} className="hidden-mobile">
          {links.map(l => (
            <a key={l.label} href={l.href} className="nav-link" style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14, fontWeight: 600, letterSpacing: '0.02em' }}>{l.label}</a>
          ))}
        </div>

        {/* CTA - Right aligned */}
        <div style={{ flex: '0 0 240px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 12 }} className="hidden-mobile">
          <Link href="/login" className="nav-link" style={{ padding: '8px 12px', fontSize: 14, fontWeight: 600, color: '#fff' }}>Log In</Link>
          <Link href="/dashboard" className="btn-primary" style={{ padding: '10px 24px', fontSize: 14, height: 'auto', borderRadius: 100 }}>Dashboard</Link>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', marginLeft: 'auto' }}
          className="show-mobile"
          id="nav-hamburger"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{
          padding: '24px',
          background: '#0F0F11',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
        }}>
          {links.map(l => (
            <a key={l.label} href={l.href} className="nav-link"
              onClick={() => setOpen(false)}
              style={{ display: 'block', padding: '16px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: 16, color: '#fff' }}>
              {l.label}
            </a>
          ))}
          <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
            <Link href="/login" className="btn-secondary" style={{ flex: 1, justifyContent: 'center', fontSize: 14 }}>Log In</Link>
            <Link href="/dashboard" className="btn-primary" style={{ flex: 1, justifyContent: 'center', fontSize: 14, borderRadius: 12 }}>Dashboard</Link>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile   { display: block !important; }
        }
        @media (min-width: 769px) {
          .show-mobile   { display: none !important; }
          .hidden-mobile { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}

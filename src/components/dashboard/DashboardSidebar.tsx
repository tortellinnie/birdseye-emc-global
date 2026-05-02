'use client';
import Link from 'next/link';
import { LayoutDashboard, Camera, History, Settings, User, LogOut, Bell } from 'lucide-react';

const NAV_ITEMS = [
  { icon: <LayoutDashboard size={18} />, label: 'Overview', href: '/dashboard', id: 'nav-overview' },
  { icon: <Camera size={18} />, label: 'Cameras', href: '/dashboard#cameras', id: 'nav-cameras' },
  { icon: <History size={18} />, label: 'History', href: '/dashboard#history', id: 'nav-history' },
  { icon: <Bell size={18} />, label: 'Alerts', href: '/dashboard#alerts', id: 'nav-alerts' },
  { icon: <Settings size={18} />, label: 'Settings', href: '/dashboard#settings', id: 'nav-settings' },
  { icon: <User size={18} />, label: 'Profile', href: '/dashboard#profile', id: 'nav-profile' },
];

export default function DashboardSidebar({ active = 'Overview', onNavigate }: { active?: string, onNavigate?: (tab: string) => void }) {
  return (
    <aside className="sidebar" style={{ background: '#8B0000', borderRight: '1px solid rgba(255,255,255,0.1)' }}>
      {/* Logo */}
      <div style={{ padding: '32px 24px' }}>
        <Link href="/" style={{ display: 'flex', justifyContent: 'center', textDecoration: 'none' }}>
          <img src="/logo.png" alt="Birdseye" style={{ height: 180, width: 'auto', objectFit: 'contain' }} />
        </Link>
      </div>


      {/* Nav */}
      <nav style={{ flex: 1, padding: '16px 0', overflowY: 'auto' }}>
        {NAV_ITEMS.map(item => (
          <a key={item.label} href={item.href} id={item.id}
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate(item.label);
              }
            }}
            className={`sidebar-link ${active === item.label ? 'active' : ''}`}
            style={{
              color: active === item.label ? '#8B0000' : 'rgba(255,255,255,0.7)',
              background: active === item.label ? '#fff' : 'transparent',
              fontWeight: active === item.label ? 800 : 600,
              padding: '14px 16px',
              margin: '4px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              borderRadius: 12,
              textDecoration: 'none',
              fontSize: 14,
              transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
              boxShadow: active === item.label ? '0 8px 20px rgba(0,0,0,0.2)' : 'none'
            }}>
            {item.icon}
            {item.label}
          </a>
        ))}
      </nav>

      {/* Bottom user */}
      <div style={{ padding: '24px 20px', borderTop: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <div style={{ width: 40, height: 40, background: 'rgba(255,255,255,0.1)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 800, color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }}>JD</div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>John Doe</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', fontWeight: 500 }}>Farm Manager</div>
          </div>
        </div>
        <Link href="/" className="sidebar-link" id="nav-logout" style={{ padding: '10px 16px', color: 'rgba(255,255,255,0.6)', margin: 0, background: 'rgba(255,255,255,0.05)', borderRadius: 10, display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, textDecoration: 'none' }}>
          <LogOut size={16} /> Sign Out
        </Link>
      </div>
    </aside>
  );
}

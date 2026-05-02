'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Lock, Mail, AlertCircle } from 'lucide-react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
      router.push('/dashboard');
    } catch (err: unknown) {
      const firebaseError = err as { code?: string; message?: string };
      const msg = firebaseError.code || firebaseError.message || 'Authentication failed';
      setError(
        msg === 'auth/invalid-credential' ? 'Invalid email or password.' :
        msg === 'auth/email-already-in-use' ? 'Email is already registered.' :
        msg === 'auth/weak-password' ? 'Password must be at least 6 characters.' :
        msg === 'auth/network-request-failed' ? 'No connection. Running in demo mode.' :
        'Authentication failed. Try demo: demo@birdseye.ph / demo1234'
      );
    } finally {
      setLoading(false);
    }
  };

  const demoLogin = () => {
    setEmail('demo@birdseye.ph');
    setPassword('demo1234');
    router.push('/dashboard');
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0A0A0B',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background Glow */}
      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 800, height: 600, background: 'radial-gradient(ellipse, rgba(139,0,0,0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: 420, position: 'relative' }}>
        {/* New Transparent Logo (White Version) */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <Link href="/" style={{ display: 'inline-block' }}>
            <img src="/logo_white.png" alt="Birdseye" style={{ height: 64, width: 'auto' }} />
          </Link>
        </div>

        {/* Card with Tight Spacing */}
        <div style={{
          background: '#FFFFFF',
          borderRadius: 24,
          padding: '32px 32px 24px',
          boxShadow: '0 40px 100px rgba(0,0,0,0.5)',
        }}>
          {/* Tabs */}
          <div style={{ display: 'flex', background: '#F5F5F5', borderRadius: 12, padding: 4, marginBottom: 24 }}>
            {(['login', 'signup'] as const).map(m => (
              <button key={m} onClick={() => { setMode(m); setError(''); }}
                id={`auth-tab-${m}`}
                style={{
                  flex: 1, padding: '10px', border: 'none', borderRadius: 9,
                  background: mode === m ? '#FFFFFF' : 'transparent',
                  color: mode === m ? '#1A1A1A' : '#666666',
                  fontWeight: 700, fontSize: 13, cursor: 'pointer',
                  transition: 'all 0.2s',
                  boxShadow: mode === m ? '0 2px 8px rgba(0,0,0,0.1)' : 'none',
                }}>
                {m === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            ))}
          </div>

          <div style={{ marginBottom: 24 }}>
            <h1 style={{ fontSize: 24, fontWeight: 900, marginBottom: 4, color: '#1A1A1A', letterSpacing: '-0.02em' }}>
              {mode === 'login' ? 'Welcome back' : 'Join Birdseye'}
            </h1>
            <p style={{ fontSize: 14, color: '#666666', margin: 0 }}>
              {mode === 'login' ? 'Sign in to your farm dashboard.' : 'Create your farm manager account.'}
            </p>
          </div>

          {/* Error */}
          {error && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', background: 'rgba(255,59,48,0.08)', border: '1px solid rgba(255,59,48,0.2)', borderRadius: 10, marginBottom: 20 }}>
              <AlertCircle size={16} color="#FF3B30" />
              <span style={{ fontSize: 13, color: '#FF3B30', fontWeight: 500 }}>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 16 }}>
              <div style={{ position: 'relative' }}>
                <Mail size={16} color="#999" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="form-input"
                  style={{ paddingLeft: 42, background: '#F9F9F9', border: '1px solid #EEE' }}
                  required
                />
              </div>
            </div>

            <div style={{ marginBottom: 20 }}>
              <div style={{ position: 'relative' }}>
                <Lock size={16} color="#999" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                <input
                  id="login-password"
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Password"
                  className="form-input"
                  style={{ paddingLeft: 42, paddingRight: 42, background: '#F9F9F9', border: '1px solid #EEE' }}
                  required
                />
                <button type="button" onClick={() => setShowPass(!showPass)} style={{
                  position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer', color: '#999', padding: 0,
                }}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn-primary" id="auth-submit"
              style={{ width: '100%', justifyContent: 'center', height: 52, fontSize: 15, fontWeight: 800, borderRadius: 14, boxShadow: '0 10px 20px rgba(139,0,0,0.2)' }}
              disabled={loading}>
              {loading ? 'Processing...' : (mode === 'login' ? 'Sign In' : 'Create Account')}
            </button>
          </form>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '16px 0' }}>
            <div style={{ flex: 1, height: 1, background: '#EEEEEE' }} />
            <span style={{ fontSize: 12, color: '#AAA', fontWeight: 600 }}>or</span>
            <div style={{ flex: 1, height: 1, background: '#EEEEEE' }} />
          </div>

          <button onClick={demoLogin} className="btn-secondary" id="demo-login"
            style={{ width: '100%', justifyContent: 'center', height: 52, background: '#fff', border: '1px solid #DDD', color: '#1A1A1A', fontWeight: 800, borderRadius: 14 }}>
            Try Demo Dashboard
          </button>
        </div>

        <p style={{ textAlign: 'center', marginTop: 24, fontSize: 14 }}>
          <Link href="/" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontWeight: 600 }}>← Back to homepage</Link>
        </p>
      </div>
    </div>
  );
}

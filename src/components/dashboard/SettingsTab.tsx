'use client';
import { useState } from 'react';
import { User, Home, Users, Bell, Save, Plus, Trash2 } from 'lucide-react';

export default function SettingsTab() {
  const [userName, setUserName] = useState('John Doe');
  const [farmName, setFarmName] = useState('Sunrise Poultry Co.');
  const [farmers, setFarmers] = useState([
    { id: 1, name: 'Mike Ross', role: 'Farm Hand' },
    { id: 2, name: 'Harvey Specter', role: 'Senior Supervisor' },
  ]);

  const addFarmer = () => {
    const name = prompt('Enter farmer name:');
    if (name) setFarmers([...farmers, { id: Date.now(), name, role: 'Farm Hand' }]);
  };

  const removeFarmer = (id: number) => setFarmers(farmers.filter(f => f.id !== id));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 40, width: '100%', color: '#1A1A1A', paddingBottom: 60 }}>
      
      {/* Profile Section */}
      <section>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(139,0,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <User size={22} color="#8B0000" />
          </div>
          <h2 style={{ fontSize: 22, fontWeight: 900, color: '#1A1A1A', letterSpacing: '-0.02em' }}>Profile Settings</h2>
        </div>
        <div className="dash-card" style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 24, background: '#FFFFFF', borderRadius: 24 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 800, color: '#999', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Your Name</label>
              <input 
                type="text" 
                value={userName} 
                onChange={(e) => setUserName(e.target.value)}
                style={{ width: '100%', padding: '14px 18px', borderRadius: 14, border: '1px solid #EEEEEE', background: '#F9F9F9', color: '#1A1A1A', fontSize: 15, fontWeight: 600, outline: 'none' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 800, color: '#999', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Email Address</label>
              <input 
                type="email" 
                defaultValue="manager@sunrisepoultry.com"
                style={{ width: '100%', padding: '14px 18px', borderRadius: 14, border: '1px solid #EEEEEE', background: '#F9F9F9', color: '#1A1A1A', fontSize: 15, fontWeight: 600, outline: 'none' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Farm Section */}
      <section>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(139,0,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Home size={22} color="#8B0000" />
          </div>
          <h2 style={{ fontSize: 22, fontWeight: 900, color: '#1A1A1A', letterSpacing: '-0.02em' }}>Farm Configuration</h2>
        </div>
        <div className="dash-card" style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 24, background: '#FFFFFF', borderRadius: 24 }}>
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 800, color: '#999', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Farm Name</label>
            <input 
              type="text" 
              value={farmName} 
              onChange={(e) => setFarmName(e.target.value)}
              style={{ width: '100%', padding: '14px 18px', borderRadius: 14, border: '1px solid #EEEEEE', background: '#F9F9F9', color: '#1A1A1A', fontSize: 15, fontWeight: 600, outline: 'none' }}
            />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 800, color: '#999', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Location</label>
              <input 
                type="text" 
                defaultValue="Georgia, USA"
                style={{ width: '100%', padding: '14px 18px', borderRadius: 14, border: '1px solid #EEEEEE', background: '#F9F9F9', color: '#1A1A1A', fontSize: 15, fontWeight: 600, outline: 'none' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 800, color: '#999', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Houses</label>
              <input 
                type="number" 
                defaultValue="12"
                style={{ width: '100%', padding: '14px 18px', borderRadius: 14, border: '1px solid #EEEEEE', background: '#F9F9F9', color: '#1A1A1A', fontSize: 15, fontWeight: 600, outline: 'none' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(139,0,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Users size={22} color="#8B0000" />
            </div>
            <h2 style={{ fontSize: 22, fontWeight: 900, color: '#1A1A1A', letterSpacing: '-0.02em' }}>Team Management</h2>
          </div>
          <button onClick={addFarmer} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 24px', background: '#8B0000', color: '#fff', border: 'none', borderRadius: 14, fontWeight: 800, cursor: 'pointer', boxShadow: '0 8px 20px rgba(139,0,0,0.2)' }}>
            <Plus size={18} /> Enroll Farmer
          </button>
        </div>
        <div className="dash-card" style={{ overflow: 'hidden', background: '#FFFFFF', borderRadius: 24 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#F9F9F9', borderBottom: '1px solid #EEEEEE' }}>
                <th style={{ textAlign: 'left', padding: '18px 32px', fontSize: 12, fontWeight: 800, color: '#999', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Name</th>
                <th style={{ textAlign: 'left', padding: '18px 32px', fontSize: 12, fontWeight: 800, color: '#999', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Role</th>
                <th style={{ textAlign: 'right', padding: '18px 32px', fontSize: 12, fontWeight: 800, color: '#999', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {farmers.map(f => (
                <tr key={f.id} style={{ borderBottom: '1px solid #EEEEEE' }}>
                  <td style={{ padding: '20px 32px', fontSize: 15, fontWeight: 700, color: '#1A1A1A' }}>{f.name}</td>
                  <td style={{ padding: '20px 32px', fontSize: 14, color: '#666', fontWeight: 600 }}>{f.role}</td>
                  <td style={{ padding: '20px 32px', textAlign: 'right' }}>
                    <button onClick={() => removeFarmer(f.id)} style={{ padding: 8, background: 'none', border: 'none', color: '#FF0000', cursor: 'pointer', transition: 'all 0.2s' }}>
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Preferences Section */}
      <section>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(139,0,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Bell size={22} color="#8B0000" />
          </div>
          <h2 style={{ fontSize: 22, fontWeight: 900, color: '#1A1A1A', letterSpacing: '-0.02em' }}>Preferences</h2>
        </div>
        <div className="dash-card" style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 24, background: '#FFFFFF', borderRadius: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 800, color: '#1A1A1A', marginBottom: 4 }}>Email Notifications</div>
              <div style={{ fontSize: 14, color: '#666', fontWeight: 500 }}>Receive critical alerts and weekly reports via email.</div>
            </div>
            <input type="checkbox" defaultChecked style={{ width: 22, height: 22, accentColor: '#8B0000' }} />
          </div>
          <div style={{ borderTop: '1px solid #EEEEEE', paddingTop: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 800, color: '#1A1A1A', marginBottom: 4 }}>Temperature Unit</div>
              <div style={{ fontSize: 14, color: '#666', fontWeight: 500 }}>Choose your preferred unit for heat monitoring.</div>
            </div>
            <select style={{ padding: '10px 16px', borderRadius: 10, border: '1px solid #EEEEEE', background: '#F9F9F9', fontWeight: 700, color: '#1A1A1A', outline: 'none' }}>
              <option>Celsius (°C)</option>
              <option>Fahrenheit (°F)</option>
            </select>
          </div>
        </div>
      </section>

      <button style={{ 
        padding: '18px', background: '#8B0000', color: '#FFFFFF', border: 'none', borderRadius: 16, 
        fontSize: 16, fontWeight: 900, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12,
        boxShadow: '0 12px 30px rgba(139, 0, 0, 0.3)', transition: 'all 0.3s'
      }}>
        <Save size={20} /> Save All Settings
      </button>
    </div>
  );
}

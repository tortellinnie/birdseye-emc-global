'use client';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const HARDWARE_PLANS = [
  {
    name: 'Basic',
    price: '₱7,999',
    period: 'one-time',
    includes: ['1 Mobile App License', '1 Camera Device', '1 Ammonia Sensor', 'Basic Setup Support', 'Community Access'],
    featured: false,
  },
  {
    name: 'Premium',
    price: '₱29,499',
    period: 'one-time',
    includes: ['1 Mobile App License', '4 Camera Devices', '4 Ammonia Sensors', 'Multi-zone Coverage', 'Priority Setup Support', 'Dedicated Manager'],
    featured: true,
    badge: 'BEST VALUE',
  },
];

const SUBSCRIPTION_PLANS = [
  {
    name: 'Free',
    price: '₱0',
    period: 'forever',
    features: ['16GB Cloud Storage', 'Basic Dashboard', 'Manual Alerts Only', 'Ad-supported Interface'],
    featured: false,
  },
  {
    name: 'Plus',
    priceMonthly: '₱299',
    priceYearly: '₱2,899',
    period: '/month',
    features: ['256GB Cloud Storage', 'Basic Inventory Tally', 'Automated Push Alerts', 'Historical Analytics', 'Email Support'],
    featured: false,
  },
  {
    name: 'Platinum',
    priceMonthly: '₱499',
    priceYearly: '₱4,499',
    period: '/month',
    features: ['1TB Cloud Storage', 'Advanced Flock Inventory', 'Health Predictions', 'Priority Alerts', 'Compliance Reports', '24/7 Support'],
    featured: true,
    badge: 'RECOMMENDED',
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      position: 'relative',
      padding: '120px 24px',
      overflow: 'hidden',
      background: '#000'
    }}>
      {/* Cinematic Background (Aerial Broad View) */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'url("/hero_bg.png")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'brightness(0.2) grayscale(0.3)',
      }} />

      {/* Fades */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '20vh', background: 'linear-gradient(to bottom, #000, transparent)', zIndex: 1 }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '20vh', background: 'linear-gradient(to top, #000, transparent)', zIndex: 1 }} />

      <div style={{ maxWidth: 1400, margin: '0 auto', position: 'relative', zIndex: 10, width: '100%' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 80 }}>
          <div className="section-label" style={{ color: '#fff', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)' }}>PRICING</div>
          <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900, color: '#fff', marginBottom: 24, letterSpacing: '-0.03em' }}>
            Invest In Your <span style={{ color: '#FF0000' }}>Success</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 18, maxWidth: 600, margin: '0 auto', lineHeight: 1.7 }}>
            Transparent pricing for farms of all sizes. Scale your technology as you scale your flock.
          </p>
        </div>

        {/* Layout with 2 segments */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 80 }}>
          
          {/* Hardware */}
          <div>
            <h3 style={{ fontSize: 14, fontWeight: 900, color: '#FF0000', textAlign: 'center', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 40 }}>Hardware Packages</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: 32, maxWidth: 900, margin: '0 auto' }}>
              {HARDWARE_PLANS.map((plan, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className={`pricing-card ${plan.featured ? 'featured' : ''}`}
                  style={{ 
                    background: 'rgba(255,255,255,0.03)', 
                    backdropFilter: 'blur(30px)', 
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%' // Ensure grid item has full height
                  }}
                >
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    {plan.featured && <div className="pricing-badge">{plan.badge}</div>}
                    <div style={{ marginBottom: 12, fontSize: 18, fontWeight: 800, color: '#fff' }}>{plan.name}</div>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 4 }}>
                      <span style={{ fontSize: 48, fontWeight: 900, color: '#fff' }}>{plan.price}</span>
                    </div>
                    <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', marginBottom: 32, fontWeight: 700 }}>{plan.period}</div>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 40 }}>
                      {plan.includes.map((item, j) => (
                        <li key={j} style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 15, color: 'rgba(255,255,255,0.7)' }}>
                          <Check size={18} color="#FF0000" /> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button className={plan.featured ? 'btn-primary' : 'btn-secondary'} style={{ width: '100%', padding: '16px', fontSize: 15 }}>
                    Get {plan.name} Package
                  </button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Subscriptions */}
          <div>
            <h3 style={{ fontSize: 14, fontWeight: 900, color: '#FF0000', textAlign: 'center', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 40 }}>Dashboard Subscriptions</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 32 }}>
              {SUBSCRIPTION_PLANS.map((plan, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`pricing-card ${plan.featured ? 'featured' : ''}`}
                  style={{ 
                    background: 'rgba(255,255,255,0.03)', 
                    backdropFilter: 'blur(30px)', 
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%' // Ensure grid item has full height
                  }}
                >
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    {plan.featured && <div className="pricing-badge">{plan.badge}</div>}
                    <div style={{ marginBottom: 12, fontSize: 18, fontWeight: 800, color: '#fff' }}>{plan.name}</div>
                    {plan.name === 'Free' ? (
                      <div style={{ marginBottom: 4 }}>
                        <span style={{ fontSize: 48, fontWeight: 900, color: '#fff' }}>Free</span>
                      </div>
                    ) : (
                      <div>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 4 }}>
                          <span style={{ fontSize: 48, fontWeight: 900, color: '#fff' }}>{plan.priceMonthly}</span>
                          <span style={{ fontSize: 16, color: 'rgba(255,255,255,0.5)', fontWeight: 700 }}>/mo</span>
                        </div>
                        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>or {plan.priceYearly}/year</div>
                      </div>
                    )}
                    <div style={{ height: 1, background: 'rgba(255,255,255,0.1)', margin: '32px 0' }} />
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 40 }}>
                      {plan.features.map((feat, j) => (
                        <li key={j} style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 15, color: 'rgba(255,255,255,0.7)' }}>
                          <Check size={18} color="#FF0000" /> {feat}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button className={plan.featured ? 'btn-primary' : 'btn-secondary'} style={{ width: '100%', padding: '16px', fontSize: 15 }}>
                    {plan.name === 'Free' ? 'Start for Free' : `Choose ${plan.name}`}
                  </button>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

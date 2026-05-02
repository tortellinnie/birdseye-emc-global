'use client';

const TEAM = [
  {
    initials: 'SK',
    name: 'Shann Karl Felipe',
    role: 'Chief Executive Officer',
    description: 'Drives strategic vision, investor relations, and cross-functional team alignment.',
  },
  {
    initials: 'AC',
    name: 'Althea Cheng',
    role: 'Chief Marketing Officer',
    description: 'Leads marketing campaigns, product identity, and user experience design.',
  },
  {
    initials: 'EC',
    name: 'Eimerl Collantes',
    role: 'Chief Operating Officer',
    description: 'Oversees hardware deployment, quality control, and field operations.',
  },
  {
    initials: 'MS',
    name: 'Matthew Santos',
    role: 'Chief Technology Officer',
    description: 'Architects the tech stack, from computer vision models to cloud infrastructure.',
  },
];

export default function TeamSection() {
  return (
    <section id="team" style={{ padding: '100px 24px', background: 'var(--bg-secondary)', position: 'relative' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="section-label">THE TEAM</div>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.5rem)', fontWeight: 800, marginBottom: 16 }}>
            Built by Passionate Innovators
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 16, maxWidth: 520, margin: '0 auto', lineHeight: 1.6 }}>
            A multidisciplinary team at the intersection of agriculture, AI research, and product design.
          </p>
        </div>

        {/* Team grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24 }}>
          {TEAM.map((member, i) => (
            <div key={i} className="team-card">
              {/* Avatar */}
              <div className="team-avatar">
                {member.initials}
              </div>

              {/* Name & role */}
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4, color: 'var(--text-primary)' }}>{member.name}</h3>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--brand-primary)', textTransform: 'uppercase', marginBottom: 16 }}>
                {member.role}
              </div>

              {/* Description */}
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {member.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

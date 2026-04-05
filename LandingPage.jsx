import React from 'react';

export function LandingPage({ onLogin, onSignup }) {
  return (
    <div style={s.root}>
      <div style={s.overlay} />
      <div style={s.content}>
        <div style={s.badge}>✦ Employee Management System</div>
        <h1 style={s.title}>
          Manage Your<br />
          <span style={s.accent}>Workforce</span><br />
          Smarter
        </h1>
        <p style={s.sub}>
          A modern, intuitive platform to track, manage, and grow<br />
          your team — all in one place.
        </p>
        <div style={s.actions}>
          <button style={s.btnPrimary} onClick={onLogin}>Sign In</button>
          <button style={s.btnSecondary} onClick={onSignup}>Create Account</button>
        </div>
        <div style={s.stats}>
          {[['CRUD', 'Operations'], ['Role', 'Based Access'], ['Real-time', 'Search'], ['Department', 'Analytics']].map(([a, b]) => (
            <div key={a} style={s.stat}>
              <div style={s.statVal}>{a}</div>
              <div style={s.statLabel}>{b}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={s.graphic}>
        <div style={s.card}>
          <div style={s.cardHeader}>
            <div style={s.dot('green')} /><div style={s.dot('yellow')} /><div style={s.dot('red')} />
          </div>
          {[
            { name: 'Arjun Sharma', role: 'Tech Lead', dept: 'Engineering', status: 'Active' },
            { name: 'Priya Patel', role: 'HR Manager', dept: 'Human Resources', status: 'Active' },
            { name: 'Sneha Reddy', role: 'UX Designer', dept: 'Design', status: 'Active' },
          ].map((e, i) => (
            <div key={i} style={s.empRow}>
              <div style={{ ...s.avatar, background: ['#6366f1','#10b981','#f59e0b'][i] }}>
                {e.name.split(' ').map(n=>n[0]).join('')}
              </div>
              <div style={{ flex: 1 }}>
                <div style={s.empName}>{e.name}</div>
                <div style={s.empRole}>{e.role} · {e.dept}</div>
              </div>
              <div style={{ ...s.statusBadge, background: '#dcfce7', color: '#16a34a' }}>{e.status}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const s = {
  root: {
    minHeight: '100vh', display: 'flex', alignItems: 'center',
    background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)',
    position: 'relative', overflow: 'hidden', padding: '40px 6vw',
  },
  overlay: {
    position: 'absolute', inset: 0,
    backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(99,102,241,0.15) 0%, transparent 60%), radial-gradient(circle at 80% 20%, rgba(16,185,129,0.10) 0%, transparent 50%)',
    pointerEvents: 'none',
  },
  content: { flex: 1, zIndex: 1, maxWidth: 580 },
  badge: {
    display: 'inline-flex', alignItems: 'center', gap: 8,
    padding: '8px 16px', borderRadius: 99, border: '1px solid rgba(99,102,241,0.4)',
    color: '#a5b4fc', fontSize: 13, fontWeight: 500, marginBottom: 32,
    background: 'rgba(99,102,241,0.1)',
  },
  title: { fontSize: 'clamp(42px, 6vw, 72px)', fontWeight: 700, color: '#f8fafc', lineHeight: 1.1, marginBottom: 24 },
  accent: { color: '#818cf8' },
  sub: { fontSize: 16, color: '#94a3b8', lineHeight: 1.7, marginBottom: 40 },
  actions: { display: 'flex', gap: 16, marginBottom: 56, flexWrap: 'wrap' },
  btnPrimary: {
    padding: '14px 32px', borderRadius: 12, border: 'none',
    background: '#6366f1', color: '#fff', fontSize: 15, fontWeight: 600,
    cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s',
    boxShadow: '0 4px 20px rgba(99,102,241,0.4)',
  },
  btnSecondary: {
    padding: '14px 32px', borderRadius: 12,
    border: '1.5px solid rgba(255,255,255,0.2)', background: 'transparent',
    color: '#f8fafc', fontSize: 15, fontWeight: 600, cursor: 'pointer',
  },
  stats: { display: 'flex', gap: 32, flexWrap: 'wrap' },
  stat: {},
  statVal: { fontSize: 16, fontWeight: 700, color: '#818cf8' },
  statLabel: { fontSize: 12, color: '#64748b', marginTop: 2 },
  graphic: { flex: 1, display: 'flex', justifyContent: 'center', zIndex: 1, minWidth: 300 },
  card: {
    background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255,255,255,0.1)', borderRadius: 20,
    padding: 24, width: '100%', maxWidth: 360,
    boxShadow: '0 24px 80px rgba(0,0,0,0.4)',
  },
  cardHeader: { display: 'flex', gap: 6, marginBottom: 20 },
  dot: (c) => ({ width: 12, height: 12, borderRadius: '50%', background: c === 'green' ? '#10b981' : c === 'yellow' ? '#f59e0b' : '#ef4444' }),
  empRow: { display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.06)' },
  avatar: { width: 40, height: 40, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 13, flexShrink: 0 },
  empName: { fontSize: 14, fontWeight: 600, color: '#f1f5f9' },
  empRole: { fontSize: 12, color: '#64748b', marginTop: 2 },
  statusBadge: { padding: '4px 10px', borderRadius: 99, fontSize: 11, fontWeight: 600 },
};

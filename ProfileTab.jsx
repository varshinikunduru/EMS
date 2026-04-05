import React, { useState } from 'react';

export function ProfileTab({ user, onLogout }) {
  const [notif, setNotif] = useState({ email: true, desktop: false, weekly: true });
  const [saved, setSaved] = useState(false);

  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const initial = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'AD';

  return (
    <div style={{ padding: '28px 0', maxWidth: 680 }}>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: '#0f172a', marginBottom: 24 }}>My Profile</h2>

      <div style={card}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 24 }}>
          <div style={avatar}>{initial}</div>
          <div>
            <div style={{ fontSize: 20, fontWeight: 700, color: '#1e293b' }}>{user?.name || 'Administrator'}</div>
            <div style={{ fontSize: 14, color: '#64748b', marginTop: 4 }}>{user?.email}</div>
            <div style={roleBadge}>{user?.role || 'Admin'}</div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {[['Full Name', user?.name || '-'], ['Email', user?.email || '-'], ['Role', user?.role || 'Admin'], ['Last Login', 'Just now']].map(([l, v]) => (
            <div key={l} style={infoRow}>
              <div style={infoLabel}>{l}</div>
              <div style={infoVal}>{v}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ ...card, marginTop: 16 }}>
        <h3 style={sectionTitle}>Notification Preferences</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 16 }}>
          {[
            ['email', 'Email Notifications', 'Receive alerts via email'],
            ['desktop', 'Desktop Notifications', 'Browser push notifications'],
            ['weekly', 'Weekly Reports', 'Summary sent every Monday'],
          ].map(([key, label, sub]) => (
            <div key={key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#1e293b' }}>{label}</div>
                <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>{sub}</div>
              </div>
              <div onClick={() => setNotif(n => ({ ...n, [key]: !n[key] }))} style={{ ...toggle, background: notif[key] ? '#6366f1' : '#e2e8f0' }}>
                <div style={{ ...toggleThumb, transform: notif[key] ? 'translateX(20px)' : 'translateX(2px)' }} />
              </div>
            </div>
          ))}
        </div>
        <button onClick={save} style={saveBtn}>
          {saved ? '✓ Saved!' : 'Save Preferences'}
        </button>
      </div>

      <div style={{ ...card, marginTop: 16 }}>
        <h3 style={{ ...sectionTitle, color: '#dc2626' }}>Danger Zone</h3>
        <p style={{ fontSize: 13, color: '#64748b', marginTop: 8, marginBottom: 16 }}>
          Signing out will end your current session. All unsaved changes will be lost.
        </p>
        <button onClick={onLogout} style={logoutBtn}>Sign Out of EMS</button>
      </div>
    </div>
  );
}

const card = { background: '#fff', borderRadius: 16, padding: '24px', boxShadow: '0 1px 6px rgba(0,0,0,0.06)', border: '1px solid #f1f5f9' };
const avatar = { width: 72, height: 72, borderRadius: 18, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 26, fontWeight: 700 };
const roleBadge = { display: 'inline-block', marginTop: 8, padding: '4px 12px', borderRadius: 99, background: '#eef2ff', color: '#4338ca', fontSize: 12, fontWeight: 600 };
const infoRow = { background: '#f8fafc', borderRadius: 10, padding: '12px 14px' };
const infoLabel = { fontSize: 11, fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 };
const infoVal = { fontSize: 14, fontWeight: 600, color: '#1e293b' };
const sectionTitle = { fontSize: 16, fontWeight: 700, color: '#1e293b' };
const toggle = { width: 44, height: 24, borderRadius: 99, cursor: 'pointer', position: 'relative', transition: 'background 0.2s', flexShrink: 0 };
const toggleThumb = { width: 20, height: 20, borderRadius: '50%', background: '#fff', position: 'absolute', top: 2, transition: 'transform 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' };
const saveBtn = { marginTop: 20, padding: '10px 24px', borderRadius: 10, border: 'none', background: '#6366f1', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer' };
const logoutBtn = { padding: '10px 24px', borderRadius: 10, border: '1.5px solid #fecaca', background: '#fff', color: '#dc2626', fontSize: 14, fontWeight: 600, cursor: 'pointer' };

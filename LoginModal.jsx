import React, { useState } from 'react';
import { Field } from './Field';

export function LoginModal({ onLogin, onClose, onSwitchSignup }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setError('');
    if (!form.email || !form.password) return setError('Please fill all fields');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // Accept any credentials with valid email format
      if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        onLogin({ email: form.email, name: form.email.split('@')[0].replace(/\./g, ' '), role: 'Admin' });
      } else {
        setError('Enter a valid email address');
      }
    }, 800);
  };

  return (
    <div style={overlay}>
      <div style={modal}>
        <button onClick={onClose} style={closeBtn}>×</button>
        <div style={s.icon}>🔐</div>
        <h2 style={s.title}>Welcome Back</h2>
        <p style={s.sub}>Sign in to your EMS account</p>
        <form onSubmit={submit} style={s.form}>
          <Field label="Email" required error={''}>
            <input name="email" type="email" value={form.email} onChange={handle} placeholder="admin@ems.com" style={inputStyle} />
          </Field>
          <Field label="Password" required>
            <input name="password" type="password" value={form.password} onChange={handle} placeholder="••••••••" style={inputStyle} />
          </Field>
          {error && <div style={s.error}>{error}</div>}
          <button type="submit" style={s.btn} disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <p style={s.link}>Don't have an account? <span onClick={onSwitchSignup} style={s.linkSpan}>Sign up</span></p>
        <p style={{ fontSize: 12, color: '#94a3b8', textAlign: 'center', marginTop: 12 }}>Demo: any valid email + any password</p>
      </div>
    </div>
  );
}

const overlay = {
  position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.7)', backdropFilter: 'blur(8px)',
  display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 20,
};
const modal = {
  background: '#fff', borderRadius: 20, padding: '40px 36px', width: '100%', maxWidth: 420,
  boxShadow: '0 24px 80px rgba(0,0,0,0.25)', position: 'relative',
};
const closeBtn = {
  position: 'absolute', top: 16, right: 16, background: 'none', border: 'none',
  fontSize: 24, color: '#94a3b8', cursor: 'pointer', lineHeight: 1,
};
const inputStyle = {
  width: '100%', padding: '11px 14px', borderRadius: 10, border: '1.5px solid #e2e8f0',
  fontSize: 14, outline: 'none', fontFamily: "'Sora', sans-serif",
};
const s = {
  icon: { fontSize: 36, textAlign: 'center', marginBottom: 12 },
  title: { fontSize: 24, fontWeight: 700, color: '#0f172a', textAlign: 'center', marginBottom: 6 },
  sub: { fontSize: 14, color: '#64748b', textAlign: 'center', marginBottom: 28 },
  form: { display: 'flex', flexDirection: 'column', gap: 16 },
  error: { background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '10px 14px', borderRadius: 8, fontSize: 13 },
  btn: {
    padding: '13px', borderRadius: 12, border: 'none', background: '#6366f1', color: '#fff',
    fontSize: 15, fontWeight: 600, cursor: 'pointer', marginTop: 4,
  },
  link: { fontSize: 13, color: '#64748b', textAlign: 'center', marginTop: 20 },
  linkSpan: { color: '#6366f1', fontWeight: 600, cursor: 'pointer' },
};

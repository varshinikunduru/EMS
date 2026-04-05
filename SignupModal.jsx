import React, { useState } from 'react';
import { Field } from './Field';

export function SignupModal({ onSignup, onClose, onSwitchLogin }) {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', role: 'Admin' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const errs = {};
    if (!form.name || form.name.trim().length < 2) errs.name = 'Name must be at least 2 characters';
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email';
    if (!form.password || form.password.length < 6) errs.password = 'Password must be at least 6 characters';
    if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match';
    return errs;
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) return setErrors(errs);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSignup({ name: form.name, email: form.email, role: form.role });
    }, 800);
  };

  return (
    <div style={overlay}>
      <div style={modal}>
        <button onClick={onClose} style={closeBtn}>×</button>
        <div style={{ fontSize: 36, textAlign: 'center', marginBottom: 12 }}>🚀</div>
        <h2 style={s.title}>Create Account</h2>
        <p style={s.sub}>Join EMS as an administrator</p>
        <form onSubmit={submit} style={s.form}>
          <Field label="Full Name" required error={errors.name}>
            <input name="name" value={form.name} onChange={handle} placeholder="Your full name" style={inp(errors.name)} />
          </Field>
          <Field label="Email" required error={errors.email}>
            <input name="email" type="email" value={form.email} onChange={handle} placeholder="you@ems.com" style={inp(errors.email)} />
          </Field>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <Field label="Password" required error={errors.password}>
              <input name="password" type="password" value={form.password} onChange={handle} placeholder="••••••" style={inp(errors.password)} />
            </Field>
            <Field label="Confirm" required error={errors.confirmPassword}>
              <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handle} placeholder="••••••" style={inp(errors.confirmPassword)} />
            </Field>
          </div>
          <Field label="Role">
            <select name="role" value={form.role} onChange={handle} style={inp()}>
              <option>Admin</option>
              <option>Manager</option>
              <option>HR</option>
            </select>
          </Field>
          <button type="submit" style={s.btn} disabled={loading}>
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>
        <p style={s.link}>Already have an account? <span onClick={onSwitchLogin} style={s.linkSpan}>Sign in</span></p>
      </div>
    </div>
  );
}

const inp = (err) => ({
  width: '100%', padding: '11px 14px', borderRadius: 10,
  border: `1.5px solid ${err ? '#ef4444' : '#e2e8f0'}`,
  fontSize: 14, outline: 'none', fontFamily: "'Sora', sans-serif",
});
const overlay = {
  position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.7)', backdropFilter: 'blur(8px)',
  display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 20,
  overflowY: 'auto',
};
const modal = {
  background: '#fff', borderRadius: 20, padding: '40px 36px', width: '100%', maxWidth: 460,
  boxShadow: '0 24px 80px rgba(0,0,0,0.25)', position: 'relative', margin: 'auto',
};
const closeBtn = {
  position: 'absolute', top: 16, right: 16, background: 'none', border: 'none',
  fontSize: 24, color: '#94a3b8', cursor: 'pointer',
};
const s = {
  title: { fontSize: 24, fontWeight: 700, color: '#0f172a', textAlign: 'center', marginBottom: 6 },
  sub: { fontSize: 14, color: '#64748b', textAlign: 'center', marginBottom: 28 },
  form: { display: 'flex', flexDirection: 'column', gap: 16 },
  btn: {
    padding: '13px', borderRadius: 12, border: 'none', background: '#6366f1', color: '#fff',
    fontSize: 15, fontWeight: 600, cursor: 'pointer', marginTop: 4,
  },
  link: { fontSize: 13, color: '#64748b', textAlign: 'center', marginTop: 20 },
  linkSpan: { color: '#6366f1', fontWeight: 600, cursor: 'pointer' },
};

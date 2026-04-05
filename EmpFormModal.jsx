import React, { useState, useEffect } from 'react';
import { Field } from './Field';
import { DEPARTMENTS, DESIGNATIONS, STATUS_OPTIONS, validateEmployee, generateId } from '../utils';

export function EmpFormModal({ onClose, onSave, editData }) {
  const blank = { name:'', email:'', phone:'', department:'', designation:'', salary:'', dateOfJoining:'', status:'Active', skills:'', address:'' };
  const [form, setForm] = useState(editData ? { ...editData, skills: (editData.skills||[]).join(', '), salary: String(editData.salary||'') } : blank);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handle = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value, ...(name === 'department' ? { designation: '' } : {}) }));
    if (errors[name]) setErrors(e => ({ ...e, [name]: '' }));
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = validateEmployee(form);
    if (Object.keys(errs).length) return setErrors(errs);
    setLoading(true);
    setTimeout(() => {
      const skillsArr = form.skills ? form.skills.split(',').map(s => s.trim()).filter(Boolean) : [];
      const avatarLetters = form.name.split(' ').map(n => n[0]).join('').toUpperCase();
      onSave({
        ...form,
        id: editData?.id || generateId(),
        salary: Number(form.salary),
        skills: skillsArr,
        avatar: avatarLetters,
      });
      setLoading(false);
    }, 600);
  };

  const depts = DEPARTMENTS.map(d => ({ value: d, label: d }));
  const desigs = form.department ? (DESIGNATIONS[form.department] || []).map(d => ({ value: d, label: d })) : [];

  return (
    <div style={overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={modal}>
        <div style={header}>
          <div>
            <h2 style={title}>{editData ? '✏️ Edit Employee' : '➕ Add Employee'}</h2>
            <p style={subtitle}>{editData ? 'Update employee information' : 'Fill in the details to add a new employee'}</p>
          </div>
          <button onClick={onClose} style={closeBtn}>×</button>
        </div>
        <form onSubmit={submit} style={formGrid}>
          <div style={section}>
            <div style={sLabel}>Personal Information</div>
            <div style={grid2}>
              <Field label="Full Name" required error={errors.name}>
                <input name="name" value={form.name} onChange={handle} placeholder="e.g. Arjun Sharma" style={inp(errors.name)} />
              </Field>
              <Field label="Email" required error={errors.email}>
                <input name="email" type="email" value={form.email} onChange={handle} placeholder="employee@ems.com" style={inp(errors.email)} />
              </Field>
              <Field label="Phone" required error={errors.phone}>
                <input name="phone" value={form.phone} onChange={handle} placeholder="9876543210" style={inp(errors.phone)} maxLength={10} />
              </Field>
              <Field label="Address" error={errors.address}>
                <input name="address" value={form.address} onChange={handle} placeholder="City, State" style={inp()} />
              </Field>
            </div>
          </div>
          <div style={section}>
            <div style={sLabel}>Job Information</div>
            <div style={grid2}>
              <Field label="Department" required error={errors.department}>
                <select name="department" value={form.department} onChange={handle} style={inp(errors.department)}>
                  <option value="">Select Department</option>
                  {depts.map(d => <option key={d.value} value={d.value}>{d.label}</option>)}
                </select>
              </Field>
              <Field label="Designation" required error={errors.designation}>
                <select name="designation" value={form.designation} onChange={handle} style={inp(errors.designation)} disabled={!form.department}>
                  <option value="">Select Designation</option>
                  {desigs.map(d => <option key={d.value} value={d.value}>{d.label}</option>)}
                </select>
              </Field>
              <Field label="Salary (₹)" required error={errors.salary}>
                <input name="salary" value={form.salary} onChange={handle} placeholder="e.g. 75000" style={inp(errors.salary)} />
              </Field>
              <Field label="Date of Joining" required error={errors.dateOfJoining}>
                <input name="dateOfJoining" type="date" value={form.dateOfJoining} onChange={handle} style={inp(errors.dateOfJoining)} max={new Date().toISOString().slice(0,10)} />
              </Field>
              <Field label="Status" required error={errors.status}>
                <select name="status" value={form.status} onChange={handle} style={inp(errors.status)}>
                  {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </Field>
              <Field label="Skills (comma separated)">
                <input name="skills" value={form.skills} onChange={handle} placeholder="e.g. React, Node.js" style={inp()} />
              </Field>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', padding: '16px 24px', borderTop: '1px solid #f1f5f9' }}>
            <button type="button" onClick={onClose} style={cancelBtn}>Cancel</button>
            <button type="submit" style={saveBtn} disabled={loading}>
              {loading ? 'Saving...' : (editData ? 'Update Employee' : 'Add Employee')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const inp = (err) => ({
  width: '100%', padding: '10px 14px', borderRadius: 10,
  border: `1.5px solid ${err ? '#ef4444' : '#e2e8f0'}`,
  fontSize: 14, outline: 'none', fontFamily: "'Sora', sans-serif", background: '#fff',
});
const overlay = { position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 500, padding: 20, overflowY: 'auto' };
const modal = { background: '#fff', borderRadius: 20, width: '100%', maxWidth: 720, boxShadow: '0 24px 80px rgba(0,0,0,0.25)', overflow: 'hidden', margin: 'auto', maxHeight: '90vh', display: 'flex', flexDirection: 'column' };
const header = { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '24px 24px 0' };
const title = { fontSize: 22, fontWeight: 700, color: '#0f172a' };
const subtitle = { fontSize: 13, color: '#64748b', marginTop: 4 };
const closeBtn = { background: 'none', border: 'none', fontSize: 26, color: '#94a3b8', cursor: 'pointer', lineHeight: 1 };
const formGrid = { display: 'flex', flexDirection: 'column', gap: 0, overflowY: 'auto', flex: 1 };
const section = { padding: '20px 24px' };
const sLabel = { fontSize: 11, fontWeight: 700, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 };
const grid2 = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px 20px' };
const cancelBtn = { padding: '10px 24px', borderRadius: 10, border: '1.5px solid #e2e8f0', background: '#fff', color: '#64748b', fontSize: 14, fontWeight: 500, cursor: 'pointer' };
const saveBtn = { padding: '10px 28px', borderRadius: 10, border: 'none', background: '#6366f1', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer' };

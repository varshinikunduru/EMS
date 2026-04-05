import React from 'react';
import { formatDate, formatSalary } from '../utils';

const STATUS_COLORS = {
  Active: { bg: '#dcfce7', color: '#16a34a' },
  'On Leave': { bg: '#fef3c7', color: '#d97706' },
  Resigned: { bg: '#fee2e2', color: '#dc2626' },
  Probation: { bg: '#ede9fe', color: '#7c3aed' },
};

export function ViewEmpModal({ employee: e, onClose, onEdit, onDelete }) {
  if (!e) return null;
  const statusStyle = STATUS_COLORS[e.status] || {};
  const colors = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#ec4899'];
  const avatarBg = colors[e.name?.charCodeAt(0) % colors.length];

  return (
    <div style={overlay} onClick={ev => ev.target === ev.currentTarget && onClose()}>
      <div style={modal}>
        <button onClick={onClose} style={closeBtn}>×</button>
        <div style={heroSection(avatarBg)}>
          <div style={avatarStyle}>{e.avatar || e.name?.slice(0,2).toUpperCase()}</div>
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, color: '#fff', marginBottom: 4 }}>{e.name}</h2>
            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 14 }}>{e.designation} · {e.department}</p>
            <div style={{ ...statusBadge, ...statusStyle, marginTop: 10 }}>{e.status}</div>
          </div>
        </div>
        <div style={body}>
          <div style={grid}>
            {[
              ['🪪', 'Employee ID', e.id],
              ['📧', 'Email', e.email],
              ['📞', 'Phone', e.phone],
              ['📅', 'Date of Joining', formatDate(e.dateOfJoining)],
              ['💰', 'Salary', formatSalary(e.salary)],
              ['📍', 'Address', e.address || '-'],
            ].map(([icon, label, val]) => (
              <div key={label} style={infoCard}>
                <div style={infoLabel}>{icon} {label}</div>
                <div style={infoVal}>{val}</div>
              </div>
            ))}
          </div>
          {e.skills?.length > 0 && (
            <div style={{ marginTop: 20 }}>
              <div style={sLabel}>Skills</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
                {e.skills.map(sk => (
                  <span key={sk} style={skillChip}>{sk}</span>
                ))}
              </div>
            </div>
          )}
          <div style={actions}>
            <button onClick={() => { onClose(); onEdit(e); }} style={editBtn}>✏️ Edit</button>
            <button onClick={() => { if (window.confirm(`Delete ${e.name}?`)) { onDelete(e.id); onClose(); } }} style={deleteBtn}>🗑️ Delete</button>
          </div>
        </div>
      </div>
    </div>
  );
}

const overlay = { position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 500, padding: 20 };
const modal = { background: '#fff', borderRadius: 20, width: '100%', maxWidth: 560, boxShadow: '0 24px 80px rgba(0,0,0,0.25)', overflow: 'hidden', position: 'relative' };
const closeBtn = { position: 'absolute', top: 14, right: 14, background: 'rgba(255,255,255,0.2)', border: 'none', fontSize: 20, color: '#fff', cursor: 'pointer', borderRadius: 8, width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1, lineHeight: 1 };
const heroSection = (bg) => ({ background: `linear-gradient(135deg, ${bg}, ${bg}cc)`, padding: '32px 28px', display: 'flex', gap: 20, alignItems: 'center' });
const avatarStyle = { width: 70, height: 70, borderRadius: 16, background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 700, color: '#fff', border: '2px solid rgba(255,255,255,0.3)', flexShrink: 0 };
const statusBadge = { display: 'inline-block', padding: '4px 12px', borderRadius: 99, fontSize: 12, fontWeight: 600 };
const body = { padding: '24px 28px 28px' };
const grid = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 };
const infoCard = { background: '#f8fafc', borderRadius: 10, padding: '12px 14px' };
const infoLabel = { fontSize: 11, color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 };
const infoVal = { fontSize: 14, fontWeight: 600, color: '#1e293b' };
const sLabel = { fontSize: 11, fontWeight: 700, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.08em' };
const skillChip = { background: '#eef2ff', color: '#4338ca', borderRadius: 99, padding: '5px 14px', fontSize: 13, fontWeight: 500 };
const actions = { display: 'flex', gap: 12, marginTop: 24, justifyContent: 'flex-end' };
const editBtn = { padding: '10px 22px', borderRadius: 10, border: 'none', background: '#eef2ff', color: '#4338ca', fontSize: 14, fontWeight: 600, cursor: 'pointer' };
const deleteBtn = { padding: '10px 22px', borderRadius: 10, border: 'none', background: '#fef2f2', color: '#dc2626', fontSize: 14, fontWeight: 600, cursor: 'pointer' };

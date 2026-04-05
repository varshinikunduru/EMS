import React from 'react';
import { formatSalary, formatDate } from '../utils';

const STATUS_COLORS = {
  Active: { bg: '#dcfce7', color: '#16a34a' },
  'On Leave': { bg: '#fef3c7', color: '#d97706' },
  Resigned: { bg: '#fee2e2', color: '#dc2626' },
  Probation: { bg: '#ede9fe', color: '#7c3aed' },
};

export function OverviewTab({ employees, onAddEmployee }) {
  const total = employees.length;
  const active = employees.filter(e => e.status === 'Active').length;
  const depts = [...new Set(employees.map(e => e.department))].length;
  const avgSalary = total ? Math.round(employees.reduce((a, e) => a + Number(e.salary), 0) / total) : 0;

  const deptCounts = employees.reduce((acc, e) => {
    acc[e.department] = (acc[e.department] || 0) + 1;
    return acc;
  }, {});
  const topDepts = Object.entries(deptCounts).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const maxCount = topDepts[0]?.[1] || 1;

  const recent = [...employees].sort((a, b) => new Date(b.dateOfJoining) - new Date(a.dateOfJoining)).slice(0, 5);

  const statCards = [
    { label: 'Total Employees', value: total, icon: '👥', color: '#6366f1', bg: '#eef2ff' },
    { label: 'Active', value: active, icon: '✅', color: '#10b981', bg: '#dcfce7' },
    { label: 'Departments', value: depts, icon: '🏢', color: '#f59e0b', bg: '#fef3c7' },
    { label: 'Avg. Salary', value: formatSalary(avgSalary), icon: '💰', color: '#3b82f6', bg: '#dbeafe' },
  ];

  return (
    <div style={{ padding: '28px 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: '#0f172a' }}>Dashboard Overview</h2>
          <p style={{ fontSize: 14, color: '#64748b', marginTop: 4 }}>Your workforce at a glance</p>
        </div>
        <button onClick={onAddEmployee} style={addBtn}>+ Add Employee</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 28 }}>
        {statCards.map(c => (
          <div key={c.label} style={{ ...card, background: '#fff' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: c.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>{c.icon}</div>
            </div>
            <div style={{ marginTop: 16, fontSize: 28, fontWeight: 700, color: c.color }}>{c.value}</div>
            <div style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>{c.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div style={card}>
          <h3 style={cardTitle}>Department Breakdown</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 16 }}>
            {topDepts.map(([dept, count]) => (
              <div key={dept}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
                  <span style={{ fontWeight: 500, color: '#374151' }}>{dept}</span>
                  <span style={{ color: '#6366f1', fontWeight: 600 }}>{count}</span>
                </div>
                <div style={{ height: 6, background: '#f1f5f9', borderRadius: 99, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${(count / maxCount) * 100}%`, background: '#6366f1', borderRadius: 99, transition: 'width 0.6s ease' }} />
                </div>
              </div>
            ))}
            {topDepts.length === 0 && <p style={{ color: '#94a3b8', fontSize: 14 }}>No data yet</p>}
          </div>
        </div>

        <div style={card}>
          <h3 style={cardTitle}>Recent Joinings</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 }}>
            {recent.map(e => {
              const colors = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#3b82f6'];
              const bg = colors[e.name?.charCodeAt(0) % colors.length];
              const sc = STATUS_COLORS[e.status] || {};
              return (
                <div key={e.id} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 12, flexShrink: 0 }}>{e.avatar}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#1e293b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{e.name}</div>
                    <div style={{ fontSize: 12, color: '#64748b' }}>{e.designation}</div>
                  </div>
                  <div style={{ ...statusBadge, ...sc }}>{e.status}</div>
                </div>
              );
            })}
            {recent.length === 0 && <p style={{ color: '#94a3b8', fontSize: 14 }}>No employees yet</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

const card = { background: '#fff', borderRadius: 16, padding: '20px 22px', boxShadow: '0 1px 6px rgba(0,0,0,0.06)', border: '1px solid #f1f5f9' };
const cardTitle = { fontSize: 15, fontWeight: 700, color: '#0f172a' };
const addBtn = { padding: '10px 22px', borderRadius: 10, border: 'none', background: '#6366f1', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer' };
const statusBadge = { padding: '3px 10px', borderRadius: 99, fontSize: 11, fontWeight: 600, whiteSpace: 'nowrap' };

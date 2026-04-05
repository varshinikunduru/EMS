import React from 'react';
import { formatSalary, DEPARTMENTS } from '../utils';

const DEPT_ICONS = {
  Engineering: '⚙️', 'Human Resources': '👥', Finance: '💼', Marketing: '📢',
  Operations: '🔧', Sales: '📊', Design: '🎨', Legal: '⚖️', Product: '🚀', Support: '🎧',
};

const DEPT_COLORS = [
  '#6366f1', '#10b981', '#f59e0b', '#3b82f6', '#ec4899',
  '#14b8a6', '#ef4444', '#8b5cf6', '#06b6d4', '#f97316',
];

export function DepartmentsTab({ employees }) {
  const deptStats = DEPARTMENTS.map((dept, i) => {
    const members = employees.filter(e => e.department === dept);
    const active = members.filter(e => e.status === 'Active').length;
    const avgSalary = members.length ? Math.round(members.reduce((a, e) => a + Number(e.salary), 0) / members.length) : 0;
    const roles = [...new Set(members.map(e => e.designation))].length;
    return { dept, count: members.length, active, avgSalary, roles, color: DEPT_COLORS[i % DEPT_COLORS.length], icon: DEPT_ICONS[dept] || '🏢', members };
  }).filter(d => d.count > 0);

  const empty = DEPARTMENTS.filter(d => !deptStats.find(s => s.dept === d));

  return (
    <div style={{ padding: '28px 0' }}>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: '#0f172a' }}>Department Overview</h2>
        <p style={{ fontSize: 14, color: '#64748b', marginTop: 4 }}>{deptStats.length} active departments across your organization</p>
      </div>

      {deptStats.length === 0 && (
        <div style={{ textAlign: 'center', padding: 60, color: '#94a3b8', background: '#fff', borderRadius: 16 }}>
          No departments populated yet. Add employees to see department analytics.
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 16 }}>
        {deptStats.map(d => (
          <div key={d.dept} style={deptCard}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, background: d.color + '22', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>{d.icon}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16, color: '#1e293b' }}>{d.dept}</div>
                <div style={{ fontSize: 13, color: '#64748b', marginTop: 2 }}>{d.count} employee{d.count !== 1 ? 's' : ''}</div>
              </div>
              <div style={{ marginLeft: 'auto' }}>
                <div style={{ ...progressCircle, '--pct': `${(d.active / (d.count || 1)) * 100}%`, borderColor: d.color }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: d.color }}>{d.count ? Math.round((d.active / d.count) * 100) : 0}%</span>
                </div>
                <div style={{ fontSize: 10, color: '#94a3b8', textAlign: 'center', marginTop: 4 }}>Active</div>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {[['Total', d.count], ['Active', d.active], ['Roles', d.roles], ['Avg Salary', formatSalary(d.avgSalary)]].map(([label, val]) => (
                <div key={label} style={statCell}>
                  <div style={{ fontSize: 18, fontWeight: 700, color: d.color }}>{val}</div>
                  <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 2 }}>{label}</div>
                </div>
              ))}
            </div>
            {d.members.length > 0 && (
              <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: -8 }}>
                {d.members.slice(0, 5).map((m, i) => (
                  <div key={m.id} style={{ width: 30, height: 30, borderRadius: '50%', background: d.color, border: '2px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 10, fontWeight: 700, marginLeft: i > 0 ? -8 : 0, zIndex: 5 - i }}>{m.avatar?.slice(0,2)}</div>
                ))}
                {d.members.length > 5 && <div style={{ fontSize: 12, color: '#64748b', marginLeft: 8 }}>+{d.members.length - 5} more</div>}
              </div>
            )}
          </div>
        ))}
      </div>

      {empty.length > 0 && (
        <div style={{ marginTop: 28 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: '#94a3b8', marginBottom: 12 }}>Unpopulated Departments</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {empty.map(d => (
              <div key={d} style={{ padding: '8px 16px', borderRadius: 10, background: '#f8fafc', border: '1px dashed #e2e8f0', fontSize: 13, color: '#94a3b8' }}>
                {DEPT_ICONS[d] || '🏢'} {d}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

const deptCard = { background: '#fff', borderRadius: 16, padding: '20px 22px', boxShadow: '0 1px 6px rgba(0,0,0,0.06)', border: '1px solid #f1f5f9' };
const statCell = { background: '#f8fafc', borderRadius: 10, padding: '12px 14px' };
const progressCircle = { width: 44, height: 44, borderRadius: '50%', border: '3px solid', display: 'flex', alignItems: 'center', justifyContent: 'center' };

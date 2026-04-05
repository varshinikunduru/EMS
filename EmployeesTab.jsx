import React, { useState, useMemo } from 'react';
import { formatSalary, formatDate, DEPARTMENTS } from '../utils';

const STATUS_COLORS = {
  Active: { bg: '#dcfce7', color: '#16a34a' },
  'On Leave': { bg: '#fef3c7', color: '#d97706' },
  Resigned: { bg: '#fee2e2', color: '#dc2626' },
  Probation: { bg: '#ede9fe', color: '#7c3aed' },
};

const AVATAR_COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#ec4899', '#14b8a6'];

export function EmployeesTab({ employees, onAdd, onView, onEdit, onDelete }) {
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [viewMode, setViewMode] = useState('table'); // 'table' | 'card'
  const [sortBy, setSortBy] = useState('name');
  const [sortDir, setSortDir] = useState('asc');

  const filtered = useMemo(() => {
    let data = [...employees];
    if (search) {
      const q = search.toLowerCase();
      data = data.filter(e => e.name?.toLowerCase().includes(q) || e.email?.toLowerCase().includes(q) || e.id?.toLowerCase().includes(q) || e.department?.toLowerCase().includes(q) || e.designation?.toLowerCase().includes(q));
    }
    if (deptFilter) data = data.filter(e => e.department === deptFilter);
    if (statusFilter) data = data.filter(e => e.status === statusFilter);
    data.sort((a, b) => {
      let va = a[sortBy], vb = b[sortBy];
      if (sortBy === 'salary') { va = Number(va); vb = Number(vb); }
      if (va < vb) return sortDir === 'asc' ? -1 : 1;
      if (va > vb) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return data;
  }, [employees, search, deptFilter, statusFilter, sortBy, sortDir]);

  const toggleSort = (col) => {
    if (sortBy === col) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortBy(col); setSortDir('asc'); }
  };

  const sortIcon = (col) => sortBy === col ? (sortDir === 'asc' ? ' ↑' : ' ↓') : '';

  const getColor = (name) => AVATAR_COLORS[name?.charCodeAt(0) % AVATAR_COLORS.length];

  return (
    <div style={{ padding: '28px 0' }}>
      {/* Toolbar */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={searchBox}>
          <span style={{ color: '#94a3b8', fontSize: 16 }}>🔍</span>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, email, ID, department..." style={searchInp} />
          {search && <button onClick={() => setSearch('')} style={clearBtn}>×</button>}
        </div>
        <select value={deptFilter} onChange={e => setDeptFilter(e.target.value)} style={filterSel}>
          <option value="">All Departments</option>
          {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} style={filterSel}>
          <option value="">All Statuses</option>
          {['Active', 'On Leave', 'Resigned', 'Probation'].map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <div style={{ flex: 1 }} />
        <div style={viewToggle}>
          {['table', 'card'].map(v => (
            <button key={v} onClick={() => setViewMode(v)} style={{ ...toggleBtn, ...(viewMode === v ? toggleBtnActive : {}) }}>
              {v === 'table' ? '☰ Table' : '⊞ Cards'}
            </button>
          ))}
        </div>
        <button onClick={onAdd} style={addBtn}>+ Add Employee</button>
      </div>

      <div style={{ fontSize: 13, color: '#64748b', marginBottom: 16 }}>
        Showing <strong>{filtered.length}</strong> of <strong>{employees.length}</strong> employees
      </div>

      {viewMode === 'table' ? (
        <div style={tableWrap}>
          <table style={table}>
            <thead>
              <tr style={theadRow}>
                {[['name','Name'],['id','ID'],['department','Department'],['designation','Designation'],['salary','Salary'],['status','Status'],['dateOfJoining','Joined']].map(([col, label]) => (
                  <th key={col} onClick={() => toggleSort(col)} style={th}>{label}{sortIcon(col)}</th>
                ))}
                <th style={th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={8} style={{ textAlign: 'center', padding: 40, color: '#94a3b8', fontSize: 15 }}>No employees found. Try adjusting filters.</td></tr>
              ) : filtered.map((e, i) => {
                const sc = STATUS_COLORS[e.status] || {};
                return (
                  <tr key={e.id} style={{ ...tbodyRow, background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                    <td style={td}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ ...miniAvatar, background: getColor(e.name) }}>{e.avatar}</div>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 14, color: '#1e293b' }}>{e.name}</div>
                          <div style={{ fontSize: 12, color: '#94a3b8' }}>{e.email}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ ...td, fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: '#6366f1' }}>{e.id}</td>
                    <td style={td}>{e.department}</td>
                    <td style={td}>{e.designation}</td>
                    <td style={td}>{formatSalary(e.salary)}</td>
                    <td style={td}><span style={{ ...statusBadge, ...sc }}>{e.status}</span></td>
                    <td style={td}>{formatDate(e.dateOfJoining)}</td>
                    <td style={td}>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button onClick={() => onView(e)} style={actionBtn('#eef2ff','#4338ca')} title="View">👁</button>
                        <button onClick={() => onEdit(e)} style={actionBtn('#f0fdf4','#16a34a')} title="Edit">✏️</button>
                        <button onClick={() => { if(window.confirm(`Delete ${e.name}?`)) onDelete(e.id); }} style={actionBtn('#fef2f2','#dc2626')} title="Delete">🗑</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div style={cardGrid}>
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 60, color: '#94a3b8', fontSize: 15, gridColumn: '1/-1' }}>No employees found.</div>
          ) : filtered.map(e => {
            const sc = STATUS_COLORS[e.status] || {};
            const bg = getColor(e.name);
            return (
              <div key={e.id} style={empCard} onClick={() => onView(e)}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                  <div style={{ ...cardAvatar, background: bg }}>{e.avatar}</div>
                  <span style={{ ...statusBadge, ...sc }}>{e.status}</span>
                </div>
                <div style={{ fontWeight: 700, fontSize: 16, color: '#1e293b', marginBottom: 4 }}>{e.name}</div>
                <div style={{ fontSize: 13, color: '#64748b', marginBottom: 12 }}>{e.designation} · {e.department}</div>
                <div style={{ fontSize: 13, color: '#475569' }}>💰 {formatSalary(e.salary)}</div>
                <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 4 }}>📅 {formatDate(e.dateOfJoining)}</div>
                {e.skills?.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
                    {e.skills.slice(0,3).map(sk => <span key={sk} style={skillTag}>{sk}</span>)}
                  </div>
                )}
                <div style={{ display: 'flex', gap: 8, marginTop: 16, borderTop: '1px solid #f1f5f9', paddingTop: 14 }} onClick={ev => ev.stopPropagation()}>
                  <button onClick={() => onEdit(e)} style={{ ...cardActionBtn, background: '#f0fdf4', color: '#16a34a' }}>✏️ Edit</button>
                  <button onClick={() => { if(window.confirm(`Delete ${e.name}?`)) onDelete(e.id); }} style={{ ...cardActionBtn, background: '#fef2f2', color: '#dc2626' }}>🗑 Delete</button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

const searchBox = { display: 'flex', alignItems: 'center', gap: 8, background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: 10, padding: '8px 14px', flex: 1, minWidth: 260 };
const searchInp = { border: 'none', outline: 'none', fontSize: 14, color: '#1e293b', flex: 1, fontFamily: "'Sora', sans-serif", background: 'transparent' };
const clearBtn = { background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: 16, padding: '0 4px' };
const filterSel = { padding: '9px 14px', borderRadius: 10, border: '1.5px solid #e2e8f0', fontSize: 13, color: '#475569', background: '#fff', outline: 'none', cursor: 'pointer', fontFamily: "'Sora', sans-serif" };
const viewToggle = { display: 'flex', background: '#f1f5f9', borderRadius: 10, padding: 3, gap: 3 };
const toggleBtn = { padding: '7px 14px', borderRadius: 8, border: 'none', background: 'transparent', fontSize: 13, color: '#64748b', cursor: 'pointer', fontFamily: "'Sora', sans-serif" };
const toggleBtnActive = { background: '#fff', color: '#0f172a', fontWeight: 600, boxShadow: '0 1px 4px rgba(0,0,0,0.1)' };
const addBtn = { padding: '10px 22px', borderRadius: 10, border: 'none', background: '#6366f1', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer' };
const tableWrap = { overflowX: 'auto', borderRadius: 16, border: '1px solid #f1f5f9', boxShadow: '0 1px 6px rgba(0,0,0,0.05)' };
const table = { width: '100%', borderCollapse: 'collapse', background: '#fff' };
const theadRow = { background: '#f8fafc' };
const th = { padding: '13px 14px', textAlign: 'left', fontSize: 12, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid #f1f5f9', cursor: 'pointer', userSelect: 'none', whiteSpace: 'nowrap' };
const tbodyRow = { borderBottom: '1px solid #f8fafc', transition: 'background 0.15s' };
const td = { padding: '14px', fontSize: 14, color: '#374151', verticalAlign: 'middle', whiteSpace: 'nowrap' };
const statusBadge = { padding: '4px 12px', borderRadius: 99, fontSize: 12, fontWeight: 600, display: 'inline-block' };
const miniAvatar = { width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 12, flexShrink: 0 };
const actionBtn = (bg, col) => ({ background: bg, color: col, border: 'none', borderRadius: 8, padding: '6px 10px', cursor: 'pointer', fontSize: 14 });
const cardGrid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 };
const empCard = { background: '#fff', borderRadius: 16, padding: 20, cursor: 'pointer', border: '1px solid #f1f5f9', boxShadow: '0 1px 6px rgba(0,0,0,0.05)', transition: 'transform 0.2s, box-shadow 0.2s' };
const cardAvatar = { width: 52, height: 52, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 18 };
const skillTag = { background: '#eef2ff', color: '#4338ca', borderRadius: 99, padding: '3px 10px', fontSize: 11, fontWeight: 500 };
const cardActionBtn = { flex: 1, padding: '8px', borderRadius: 8, border: 'none', fontSize: 13, fontWeight: 500, cursor: 'pointer' };

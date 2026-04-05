import React, { useState } from 'react';
import { OverviewTab } from './OverviewTab';
import { EmployeesTab } from './EmployeesTab';
import { DepartmentsTab } from './DepartmentsTab';
import { ProfileTab } from './ProfileTab';
import { EmpFormModal } from './EmpFormModal';
import { ViewEmpModal } from './ViewEmpModal';

const NAV = [
  { id: 'overview', icon: '📊', label: 'Overview' },
  { id: 'employees', icon: '👥', label: 'Employees' },
  { id: 'departments', icon: '🏢', label: 'Departments' },
  { id: 'profile', icon: '👤', label: 'Profile' },
];

export function Dashboard({ user, employees, setEmployees, onLogout, addToast }) {
  const [tab, setTab] = useState('overview');
  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState(null);
  const [viewEmp, setViewEmp] = useState(null);
  const [collapsed, setCollapsed] = useState(false);

  const handleSave = (emp) => {
    setEmployees(prev => {
      const exists = prev.find(e => e.id === emp.id);
      if (exists) {
        addToast(`${emp.name} updated successfully`, 'success');
        return prev.map(e => e.id === emp.id ? emp : e);
      }
      addToast(`${emp.name} added successfully`, 'success');
      return [emp, ...prev];
    });
    setShowForm(false);
    setEditData(null);
  };

  const handleDelete = (id) => {
    const emp = employees.find(e => e.id === id);
    setEmployees(prev => prev.filter(e => e.id !== id));
    addToast(`${emp?.name || 'Employee'} deleted`, 'info');
  };

  const openAdd = () => { setEditData(null); setShowForm(true); };
  const openEdit = (emp) => { setEditData(emp); setShowForm(true); setTab('employees'); };

  return (
    <div style={root}>
      {/* Sidebar */}
      <aside style={{ ...sidebar, width: collapsed ? 72 : 240 }}>
        <div style={logoArea}>
          {!collapsed && (
            <div>
              <div style={logoText}>EMS</div>
              <div style={logoSub}>Employee Portal</div>
            </div>
          )}
          <button onClick={() => setCollapsed(c => !c)} style={collapseBtn} title={collapsed ? 'Expand' : 'Collapse'}>
            {collapsed ? '▶' : '◀'}
          </button>
        </div>

        {!collapsed && (
          <div style={userChip}>
            <div style={userAvatar}>{user?.name?.split(' ').map(n=>n[0]).join('').slice(0,2).toUpperCase() || 'AD'}</div>
            <div style={{ minWidth: 0 }}>
              <div style={userName}>{user?.name?.split(' ')[0] || 'Admin'}</div>
              <div style={userRole}>{user?.role || 'Administrator'}</div>
            </div>
          </div>
        )}

        <nav style={nav}>
          {NAV.map(item => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              style={{ ...navBtn, ...(tab === item.id ? navBtnActive : {}) }}
              title={collapsed ? item.label : ''}
            >
              <span style={{ fontSize: 18 }}>{item.icon}</span>
              {!collapsed && <span style={{ fontSize: 14, fontWeight: tab === item.id ? 600 : 400 }}>{item.label}</span>}
              {!collapsed && tab === item.id && <div style={activeIndicator} />}
            </button>
          ))}
        </nav>

        <div style={sidebarFooter}>
          {!collapsed && (
            <div style={empCount}>
              <div style={{ fontSize: 20, fontWeight: 700, color: '#818cf8' }}>{employees.length}</div>
              <div style={{ fontSize: 11, color: '#64748b' }}>Total Employees</div>
            </div>
          )}
          <button onClick={onLogout} style={{ ...navBtn, color: '#ef4444', marginTop: 8 }} title="Logout">
            <span>🚪</span>
            {!collapsed && <span style={{ fontSize: 14 }}>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main style={main}>
        {/* Topbar */}
        <header style={topbar}>
          <div>
            <h1 style={pageTitle}>{NAV.find(n => n.id === tab)?.label}</h1>
            <p style={pageSub}>
              {tab === 'overview' && 'Your workforce summary'}
              {tab === 'employees' && `${employees.length} employee records`}
              {tab === 'departments' && 'Department analytics'}
              {tab === 'profile' && 'Account settings'}
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={dateChip}>{new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</div>
            {(tab === 'overview' || tab === 'employees') && (
              <button onClick={openAdd} style={addBtn}>+ Add Employee</button>
            )}
          </div>
        </header>

        <div style={content}>
          {tab === 'overview' && <OverviewTab employees={employees} onAddEmployee={openAdd} />}
          {tab === 'employees' && (
            <EmployeesTab
              employees={employees}
              onAdd={openAdd}
              onView={setViewEmp}
              onEdit={openEdit}
              onDelete={handleDelete}
            />
          )}
          {tab === 'departments' && <DepartmentsTab employees={employees} />}
          {tab === 'profile' && <ProfileTab user={user} onLogout={onLogout} />}
        </div>
      </main>

      {showForm && (
        <EmpFormModal
          onClose={() => { setShowForm(false); setEditData(null); }}
          onSave={handleSave}
          editData={editData}
        />
      )}
      {viewEmp && (
        <ViewEmpModal
          employee={viewEmp}
          onClose={() => setViewEmp(null)}
          onEdit={openEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}

const root = { display: 'flex', height: '100vh', overflow: 'hidden', background: '#f8fafc' };

const sidebar = {
  background: '#0f172a',
  display: 'flex', flexDirection: 'column',
  transition: 'width 0.25s ease',
  overflow: 'hidden',
  flexShrink: 0,
  borderRight: '1px solid rgba(255,255,255,0.06)',
};

const logoArea = {
  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  padding: '20px 16px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)',
};
const logoText = { fontSize: 22, fontWeight: 800, color: '#818cf8', letterSpacing: '-0.5px' };
const logoSub = { fontSize: 10, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 2 };
const collapseBtn = { background: 'rgba(255,255,255,0.06)', border: 'none', color: '#64748b', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, flexShrink: 0 };

const userChip = { display: 'flex', alignItems: 'center', gap: 10, padding: '14px 16px', margin: '12px 10px', background: 'rgba(255,255,255,0.04)', borderRadius: 12, overflow: 'hidden' };
const userAvatar = { width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 13, flexShrink: 0 };
const userName = { fontSize: 13, fontWeight: 600, color: '#e2e8f0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' };
const userRole = { fontSize: 11, color: '#475569', marginTop: 1 };

const nav = { display: 'flex', flexDirection: 'column', gap: 4, padding: '12px 10px', flex: 1 };
const navBtn = { display: 'flex', alignItems: 'center', gap: 12, padding: '11px 14px', borderRadius: 12, border: 'none', background: 'transparent', color: '#64748b', cursor: 'pointer', width: '100%', textAlign: 'left', position: 'relative', transition: 'background 0.15s, color 0.15s', fontFamily: "'Sora', sans-serif", whiteSpace: 'nowrap' };
const navBtnActive = { background: 'rgba(99,102,241,0.15)', color: '#818cf8' };
const activeIndicator = { position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', width: 6, height: 6, borderRadius: '50%', background: '#6366f1' };

const sidebarFooter = { padding: '12px 10px 20px', borderTop: '1px solid rgba(255,255,255,0.06)' };
const empCount = { textAlign: 'center', padding: '12px', background: 'rgba(99,102,241,0.08)', borderRadius: 12, marginBottom: 4 };

const main = { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' };
const topbar = { background: '#fff', borderBottom: '1px solid #f1f5f9', padding: '18px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', flexShrink: 0 };
const pageTitle = { fontSize: 20, fontWeight: 700, color: '#0f172a' };
const pageSub = { fontSize: 13, color: '#94a3b8', marginTop: 2 };
const dateChip = { padding: '8px 14px', borderRadius: 10, background: '#f8fafc', border: '1px solid #e2e8f0', fontSize: 13, color: '#64748b' };
const addBtn = { padding: '10px 22px', borderRadius: 10, border: 'none', background: '#6366f1', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer' };
const content = { flex: 1, overflowY: 'auto', padding: '0 32px 32px' };

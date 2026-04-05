import React, { useEffect } from 'react';

const styles = {
  container: {
    position: 'fixed', bottom: 24, right: 24, zIndex: 9999,
    display: 'flex', flexDirection: 'column', gap: 10,
  },
  toast: {
    display: 'flex', alignItems: 'center', gap: 12,
    padding: '14px 20px', borderRadius: 12, minWidth: 280, maxWidth: 380,
    boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
    fontFamily: "'Sora', sans-serif", fontSize: 14, fontWeight: 500,
    animation: 'slideIn 0.3s ease',
    backdropFilter: 'blur(12px)',
  },
};

const TYPES = {
  success: { bg: '#10b981', icon: '✓' },
  error: { bg: '#ef4444', icon: '✕' },
  info: { bg: '#6366f1', icon: 'ℹ' },
  warning: { bg: '#f59e0b', icon: '⚠' },
};

export function Toast({ toasts, removeToast }) {
  return (
    <>
      <style>{`
        @keyframes slideIn { from { transform: translateX(120%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
      `}</style>
      <div style={styles.container}>
        {toasts.map(t => {
          const cfg = TYPES[t.type] || TYPES.info;
          return (
            <div key={t.id} style={{ ...styles.toast, background: cfg.bg, color: '#fff' }}>
              <span style={{ fontSize: 18, fontWeight: 700 }}>{cfg.icon}</span>
              <span style={{ flex: 1 }}>{t.message}</span>
              <button onClick={() => removeToast(t.id)} style={{ background: 'none', border: 'none', color: '#fff', fontSize: 16, opacity: 0.7, cursor: 'pointer' }}>×</button>
            </div>
          );
        })}
      </div>
    </>
  );
}

export function useToast() {
  const [toasts, setToasts] = React.useState([]);
  const addToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500);
  };
  const removeToast = (id) => setToasts(prev => prev.filter(t => t.id !== id));
  return { toasts, addToast, removeToast };
}

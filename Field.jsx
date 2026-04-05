import React from 'react';

const s = {
  group: { display: 'flex', flexDirection: 'column', gap: 6 },
  label: { fontSize: 12, fontWeight: 600, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.06em' },
  input: {
    padding: '10px 14px', borderRadius: 10, border: '1.5px solid #e2e8f0',
    fontSize: 14, color: '#0f172a', background: '#fff', outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s', width: '100%',
  },
  inputFocus: { borderColor: '#6366f1', boxShadow: '0 0 0 3px rgba(99,102,241,0.12)' },
  error: { fontSize: 12, color: '#ef4444', marginTop: 2 },
  required: { color: '#ef4444', marginLeft: 2 },
};

export function Field({ label, required, error, type = 'text', children, ...props }) {
  const [focused, setFocused] = React.useState(false);
  const inputStyle = { ...s.input, ...(focused ? s.inputFocus : {}), ...(error ? { borderColor: '#ef4444' } : {}) };

  return (
    <div style={s.group}>
      {label && (
        <label style={s.label}>
          {label}{required && <span style={s.required}>*</span>}
        </label>
      )}
      {children ? children : (
        type === 'select' ? (
          <select
            style={inputStyle}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            {...props}
          >
            {props.options?.map(opt => (
              <option key={opt.value ?? opt} value={opt.value ?? opt}>{opt.label ?? opt}</option>
            ))}
          </select>
        ) : (
          <input
            type={type}
            style={inputStyle}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            {...props}
          />
        )
      )}
      {error && <span style={s.error}>{error}</span>}
    </div>
  );
}

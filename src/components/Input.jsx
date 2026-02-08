import React from 'react';


export const Input = ({ label, error, success, helperText, id, ...props }) => {
 
  const inputId = id || props.name;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '100%' }}>
      
      <label 
        htmlFor={inputId} 
        style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-main)' }}
      >
        {label}
      </label>
      
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        <input
          id={inputId}
          {...props}
          style={{
            width: '100%',
            height: '3rem',
            padding: '0 1rem',
            paddingRight: '2.5rem',
            borderRadius: '0.5rem',
            border: error ? '1px solid var(--error)' : success ? '1px solid var(--success)' : '1px solid var(--border)',
            backgroundColor: 'var(--bg-surface)',
            color: 'var(--text-main)',
            fontSize: '1rem',
            outline: 'none'
          }}
        />
        
        {/* Başarı İkonu */}
        {success && (
          <span className="material-symbols-outlined" style={{
            position: 'absolute', right: '1rem', color: 'var(--success)', pointerEvents: 'none'
          }}>
            check_circle
          </span>
        )}
      </div>

      {error && <span style={{ fontSize: '0.75rem', color: 'var(--error)' }}>{error}</span>}
      {!error && success && helperText && (
        <span style={{ fontSize: '0.75rem', color: 'var(--success)' }}>{helperText}</span>
      )}
    </div>
  );
};
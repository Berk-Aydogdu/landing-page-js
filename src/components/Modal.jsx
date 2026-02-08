import { useEffect } from 'react';
import { createPortal } from 'react-dom';

export const Modal = ({ isOpen, onClose, children }) => {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  if (!isOpen) return null;

  return createPortal(
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center'
    }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0 }} />
      <div style={{
        position: 'relative', backgroundColor: 'var(--bg-surface)',
        padding: '2rem', borderRadius: '1rem', width: '90%', maxWidth: '400px',
        textAlign: 'center', boxShadow: '0 20px 25px rgba(0,0,0,0.1)'
      }}>
        {children}
      </div>
    </div>,
    document.body
  );
};
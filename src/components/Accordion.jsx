import { useState } from 'react';

export const Accordion = ({ items }) => {
  const [openId, setOpenId] = useState(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} style={{
            border: '1px solid var(--border)', borderRadius: '0.75rem',
            backgroundColor: 'var(--bg-surface)', overflow: 'hidden'
          }}>
            <button
              onClick={() => setOpenId(isOpen ? null : item.id)}
              style={{
                width: '100%', padding: '1.25rem', display: 'flex', justifyContent: 'space-between',
                background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-main)',
                fontWeight: '600', fontSize: '1rem'
              }}
            >
              {item.title}
              <span className="material-symbols-outlined" style={{
                transform: isOpen ? 'rotate(180deg)' : 'rotate(0)', transition: '0.3s'
              }}>expand_more</span>
            </button>
            {isOpen && (
              <div style={{ padding: '0 1.25rem 1.25rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
import '../styles/main.scss';

export const Card = ({ children, className = '', isInteractive = false }) => {
  return (
    <div 
      className={`card ${className}`}
      style={{
        backgroundColor: 'var(--bg-surface)',
        border: '1px solid var(--border)',
        borderRadius: '1rem',
        padding: '1.5rem',
        transition: 'transform 0.2s, box-shadow 0.2s',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        cursor: isInteractive ? 'pointer' : 'default',
        transform: isInteractive ? 'translateY(0)' : 'none',
      }}
      data-interactive={isInteractive}
    >
      {children}
    </div>
  );
};
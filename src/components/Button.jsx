
import '../styles/main.scss'; 

export const Button = ({ children, variant = 'primary', fullWidth, ...props }) => {
  return (
    <button 
      className={`btn btn--${variant} ${fullWidth ? 'btn--full' : ''}`} 
      style={{
        padding: '0.75rem 1.5rem',
        borderRadius: '0.5rem',
        fontWeight: '600',
        cursor: 'pointer',
        width: fullWidth ? '100%' : 'auto',
        border: variant === 'outline' ? '1px solid var(--border)' : 'none',
        backgroundColor: variant === 'primary' ? 'var(--primary)' : 'transparent',
        color: variant === 'primary' ? 'white' : 'var(--text-main)',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem'
      }}
      {...props}
    >
      {children}
    </button>
  );
};
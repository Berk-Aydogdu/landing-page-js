import { useTheme } from '../hooks/useTheme';

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button 
      onClick={toggleTheme}
      style={{
        background: 'transparent', border: 'none', cursor: 'pointer',
        color: 'var(--text-muted)', display: 'flex', alignItems: 'center'
      }}
    >
      <span className="material-symbols-outlined">
        {theme === 'light' ? 'light_mode' : 'dark_mode'}
      </span>
    </button>
  );
};
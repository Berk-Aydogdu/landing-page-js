import { ThemeToggle } from '../components/ThemeToggle';

export const Navbar = () => (
  <nav style={{
    position: 'fixed', top: 0, left: 0, right: 0, height: '4.5rem', zIndex: 50,
    backgroundColor: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(12px)',
    borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center'
  }}>
    
    <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '100%' }}>
      <div style={{ fontWeight: '800', fontSize: '1.5rem', color: 'var(--primary)', letterSpacing: '-0.03em', display:'flex', alignItems:'center', gap:'0.5rem' }}>
        <span className="material-symbols-outlined" style={{fontSize: '2rem'}}>deployed_code</span>
        TechUI
      </div>
      <ThemeToggle />
    </div>
  </nav>
);
import { Button } from '../components/Button';

export const Hero = () => {
  return (
    <section style={{ position: 'relative', padding: '8rem 0 6rem', overflow: 'hidden' }}>
      <div className="bg-grid-pattern" style={{ position: 'absolute', inset: 0, zIndex: -1 }}></div>
      
      
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        
        
        <div style={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          width: '100%', maxWidth: '600px', height: '600px', background: 'var(--primary)',
          opacity: 0.1, filter: 'blur(100px)', borderRadius: '50%', zIndex: -1, pointerEvents: 'none'
        }}></div>

        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
          padding: '0.35rem 1rem', borderRadius: '99px',
          background: 'rgba(19, 127, 236, 0.1)', border: '1px solid rgba(19, 127, 236, 0.2)',
          color: 'var(--primary)', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase',
          marginBottom: '1.5rem'
        }}>
          <span style={{ width: '8px', height: '8px', background: 'var(--primary)', borderRadius: '50%' }}></span>
          v2.0 is live
        </div>

        <h1 style={{ 
          fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', 
          fontWeight: '900', lineHeight: '1.1', marginBottom: '1.5rem', letterSpacing: '-0.03em' 
        }}>
          Build Better with <br />
          <span style={{ 
            background: 'linear-gradient(to right, var(--primary), #60a5fa)', 
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' 
          }}>
            Our UI Library
          </span>
        </h1>

        <p style={{ 
          fontSize: '1.125rem', color: 'var(--text-muted)', maxWidth: '600px', 
          margin: '0 auto 2.5rem', lineHeight: '1.6' 
        }}>
          The ultimate toolkit for developers. Create stunning apps faster with our accessible, 
          themeable, and dark-mode ready component library.
        </p>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Button variant="primary">Get Started <span className="material-symbols-outlined">arrow_forward</span></Button>
          <Button variant="outline"><span className="material-symbols-outlined">description</span> Documentation</Button>
        </div>
      </div>
    </section>
  );
};
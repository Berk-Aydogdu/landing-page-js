import { Card } from '../components/Card';
import './Features.scss'; 

const featuresData = [
  { icon: 'view_in_ar', title: 'Modular', desc: 'Pre-built elements designed for scalability.' },
  { icon: 'devices', title: 'Responsive', desc: 'Fluid layouts adapting to any screen size.' },
  { icon: 'dark_mode', title: 'Theming', desc: 'Built-in dark mode and color customization.' }
];

export const Features = () => {
  return (
    <section className="features">
      <div className="container">
        <div className="features__header">
          <span style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '0.875rem', letterSpacing: '0.05em' }}>OVERVIEW</span>
          <h2 style={{ fontSize: '2.25rem', fontWeight: '800', margin: '0.5rem 0' }}>Why choose this library?</h2>
        </div>

        <div className="features__grid">
          {featuresData.map((f, i) => (
            <Card key={i} isInteractive>
              <div className="features__icon-box">
                <span className="material-symbols-outlined">{f.icon}</span>
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.75rem' }}>{f.title}</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>{f.desc}</p>
            </Card>
          ))}
        </div>

        <div className="features__demo-img">
          <img src="https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=1600&q=80" alt="Demo" loading="lazy" />
          <div className="overlay">
            <div style={{ color: 'white' }}>
              <h3 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Ready for Production</h3>
              <p style={{ opacity: 0.9 }}>Everything you need to ship your next project.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
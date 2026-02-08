import { Button } from '../components/Button';
import './Pricing.scss'; 

const plans = [
  { name: 'Starter', price: '$0', features: ['3 Projects', 'Community Support'] },
  { name: 'Professional', price: '$29', isPopular: true, features: ['Unlimited Projects', 'Priority Support'] },
  { name: 'Enterprise', price: 'Custom', features: ['SSO Integration', 'Dedicated Manager'] }
];

export const Pricing = () => {
  return (
    <section className="pricing">
      <div className="container">
        <div className="pricing__header">
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem' }}>Simple Pricing</h2>
          <p style={{ color: 'var(--text-muted)' }}>Choose the plan that fits your needs.</p>
        </div>
        
        <div className="pricing__cards">
          {plans.map((plan, idx) => (
            <div key={idx} className={`pricing__card ${plan.isPopular ? 'pricing__card--popular' : ''}`}>
              {plan.isPopular && <span className="popular-badge">POPULAR</span>}
              
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>{plan.name}</h3>
              <div style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '1.5rem' }}>{plan.price}</div>
              
              <ul style={{ listStyle: 'none', marginBottom: '2rem', flex: 1, display:'flex', flexDirection:'column', gap:'0.75rem' }}>
                {plan.features.map((f, i) => (
                  <li key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <span className="material-symbols-outlined" style={{ color: 'var(--primary)' }}>check_circle</span>
                    {f}
                  </li>
                ))}
              </ul>
              
              <Button fullWidth variant={plan.isPopular ? 'primary' : 'outline'}>Choose Plan</Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
import { Accordion } from '../components/Accordion';

const faqItems = [
  { id: '1', title: 'How do I install the library?', content: 'You can install via npm: npm install @techui/core' },
  { id: '2', title: 'Is there a free trial?', content: 'Yes, the Starter tier is completely free forever.' },
  { id: '3', title: 'Can I switch plans later?', content: 'Absolutely, you can upgrade or downgrade anytime.' }
];

export const FAQ = () => {
  return (
    <section style={{ padding: '4rem 0', backgroundColor: 'var(--bg-page)' }}>
      <div className="container" style={{ maxWidth: '800px' }}> 
        <h2 style={{ textAlign: 'center', fontSize: '2rem', fontWeight: '800', marginBottom: '2rem' }}>
          Frequently Asked Questions
        </h2>
        <Accordion items={faqItems} />
      </div>
    </section>
  );
};
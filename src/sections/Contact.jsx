import { useForm } from '../hooks/useForm';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';

export const Contact = () => {
  const { values, errors, isSubmitting, isSuccess, setIsSuccess, handleChange, handleSubmit } = useForm();

  return (
    <section id="contact" style={{ padding: '6rem 0', backgroundColor: 'var(--bg-surface)' }}>
      <div className="container" style={{ maxWidth: '600px' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem' }}>Get in Touch</h2>
          <p style={{ color: 'var(--text-muted)' }}>We'd love to hear from you. Fill out the form below.</p>
        </div>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Email Alanı */}
          <div>
            <label 
              htmlFor="email" 
              style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize:'0.9rem' }}
            >
              Email Address
            </label>
            <input 
              id="email" 
              name="email" 
              type="email" 
              value={values.email} 
              onChange={handleChange} 
              placeholder="alex@example.com"
              style={{
                width: '100%', padding: '0.875rem', borderRadius: '0.5rem',
                border: errors.email ? '1px solid var(--error)' : '1px solid var(--border)',
                backgroundColor: 'var(--bg-page)', color: 'var(--text-main)', fontSize:'1rem'
              }}
            />
            {errors.email && <span style={{ color: 'var(--error)', fontSize: '0.8rem', marginTop:'0.25rem', display:'block' }}>{errors.email}</span>}
          </div>

          {/* Message Alanı */}
          <div>
            <label 
              htmlFor="message" 
              style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize:'0.9rem' }}
            >
              Your Message
            </label>
            <textarea 
              id="message" 
              name="message" 
              rows="5" 
              value={values.message} 
              onChange={handleChange} 
              placeholder="How can we help?"
              style={{
                width: '100%', padding: '0.875rem', borderRadius: '0.5rem',
                border: errors.message ? '1px solid var(--error)' : '1px solid var(--border)',
                backgroundColor: 'var(--bg-page)', color: 'var(--text-main)', fontSize:'1rem', fontFamily:'inherit'
              }}
            />
            {errors.message && <span style={{ color: 'var(--error)', fontSize: '0.8rem', marginTop:'0.25rem', display:'block' }}>{errors.message}</span>}
          </div>

          <Button type="submit" fullWidth disabled={isSubmitting} variant="primary">
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </Button>
        </form>

        <Modal isOpen={isSuccess} onClose={() => setIsSuccess(false)}>
          <span className="material-symbols-outlined" style={{ fontSize: '4rem', color: 'var(--success)', marginBottom: '1rem' }}>check_circle</span>
          <h3 style={{fontSize:'1.5rem', fontWeight:'bold'}}>Message Sent!</h3>
          <p style={{ color: 'var(--text-muted)', margin: '1rem 0' }}>We will get back to you shortly.</p>
          <Button fullWidth variant="outline" onClick={() => setIsSuccess(false)}>Close</Button>
        </Modal>
      </div>
    </section>
  );
};
import { Navbar } from './layout/Navbar';
import { Hero } from './sections/Hero';
import { Features } from './sections/Features';
import { Pricing } from './sections/Pricing';
import { FAQ } from './sections/FAQ';
import { Contact } from './sections/Contact';
import { Footer } from './layout/Footer';
import './styles/main.scss';

function App() {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: '4rem' }}>
        <Hero />
        <Features />
        <Pricing />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
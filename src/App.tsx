import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { WhatsAppButton } from './components/WhatsAppButton';
import { About } from './sections/About';
import { Brands } from './sections/Brands';
import { Contact } from './sections/Contact';
import { FAQ } from './sections/FAQ';
import { Hero } from './sections/Hero';
import { Process } from './sections/Process';
import { Projects } from './sections/Projects';
import { Promotions } from './sections/Promotions';
import { Services } from './sections/Services';
import { Team } from './sections/Team';
import { Testimonials } from './sections/Testimonials';
import { WhyChooseUs } from './sections/WhyChooseUs';

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a href="#main" className="btn-primary sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50">Skip to content</a>
        <Navbar />
        <main id="main" tabIndex={-1}>
          <Hero />
          <Brands />
          <About />
          <Services />
          <WhyChooseUs />
          <Process />
          <Projects />
          <Team />
          <Testimonials />
          <Promotions />
          <FAQ />
          <Contact />
        </main>
        <Footer />
        <WhatsAppButton />
      </MotionConfig>
    </LazyMotion>
  );
}

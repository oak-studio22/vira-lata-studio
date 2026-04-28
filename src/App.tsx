import { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { IntroStatement } from './components/IntroStatement';
import { About } from './components/About';
import { ProcessTimeline } from './components/ProcessTimeline';
import { Services } from './components/Services';
import { StackingCards } from './components/StackingCards';
import { Team } from './components/Team';
import { Cases } from './components/Cases';
import { Stats } from './components/Stats';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { useLenis } from './hooks/useLenis';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);

  useLenis();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-dark min-h-screen relative overflow-x-hidden">
      {/* Animated Background Aurora Orbs */}
      <div className="bg-aurora aurora-1" />
      <div className="bg-aurora aurora-2" />
      <div className="bg-aurora aurora-3" />

      <CustomCursor />
      <Navbar isScrolled={isScrolled} />
      
      <main ref={mainRef} className="overflow-x-hidden">
        <Hero />
        <IntroStatement />
        <About />
        <ProcessTimeline />
        <Services />
        <StackingCards />
        <Team />
        <Cases />
        <Stats />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface NavbarProps {
  isScrolled: boolean;
}

export function Navbar({ isScrolled }: NavbarProps) {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.fromTo(navRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: 'power4.out', delay: 0.5 }
    );
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-6 pointer-events-none"
    >
      <div className={`nav-pill flex items-center gap-8 pointer-events-auto ${isScrolled ? 'scrolled' : ''}`}>
        <a href="#home" className="flex items-center gap-2 group">
          <span className="text-white font-bold tracking-tighter text-lg transition-colors group-hover:text-[#009c3b]">
            VIRA LATA
          </span>
          <div className="w-1 h-1 rounded-full bg-[#009c3b] group-hover:bg-[#ffdf00] transition-colors" />
        </a>

        <div className="hidden md:flex items-center gap-6">
          {[
            { name: 'Início', href: '#home' },
            { name: 'Serviços', href: '#services' },
            { name: 'Projetos', href: '#projects' },
            { name: 'Contato', href: '#contact' },
          ].map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-[11px] uppercase tracking-[0.2em] text-white/40 hover:text-white transition-colors"
            >
              {item.name}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="bg-white/10 hover:bg-[#009c3b] text-white text-[10px] uppercase tracking-widest px-5 py-2.5 rounded-full transition-all duration-500 border border-white/5 hover:border-[#009c3b] hover:shadow-[0_0_20px_rgba(0,156,59,0.3)]"
        >
          Contato
        </a>
      </div>
    </nav>
  );
}
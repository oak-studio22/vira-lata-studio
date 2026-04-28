import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';

const steps = [
  { title: 'Descoberta', description: 'Imersão total no ecossistema do seu negócio.', color: '#00FF41' },
  { title: 'Estratégia', description: 'Mapeamento de dados e inteligência competitiva.', color: '#FFD700' },
  { title: 'Criação', description: 'Onde o instinto vira pixel e o pixel vira impacto.', color: '#0EA5E9' },
  { title: 'Revisão', description: 'Refinamento meticuloso sob alta fidelidade.', color: '#00FF41' },
  { title: 'Lançamento', description: 'Deploy global. O momento da verdade.', color: '#FFD700' },
  { title: 'Otimização', description: 'Ciclo contínuo de evolução baseada em performance.', color: '#0EA5E9' },
];

export function ProcessTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const cardWidth = typeof window !== 'undefined' 
    ? (window.innerWidth < 768 ? window.innerWidth * 0.85 : window.innerWidth < 1024 ? window.innerWidth * 0.4 : window.innerWidth * 0.3) 
    : 300;

  useEffect(() => {
    if (trackRef.current) {
      const offset = activeIndex * (cardWidth + 48);
      gsap.to(trackRef.current, {
        x: -offset,
        duration: 0.8,
        ease: 'power3.out',
      });
    }
  }, [activeIndex, cardWidth]);

  const nextCard = () => {
    setActiveIndex(prev => Math.min(prev + 1, steps.length - 1));
  };

  const prevCard = () => {
    setActiveIndex(prev => Math.max(prev - 1, 0));
  };

  return (
    <section ref={sectionRef} className="relative bg-white overflow-hidden py-32">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] pointer-events-none opacity-20" />

      {/* Header */}
      <div className="container-wide mb-20 px-6">
        <div className="flex flex-col items-center text-center">
          <p className="text-[#0EA5E9] text-sm font-bold uppercase tracking-[0.3em] mb-6">Workflow</p>
          <h2 className="text-[#1a1a1a] text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight mb-8 leading-tight">
            NOSSO <span className="text-[#FFD700] font-bold">fluxo</span> <br />
            <span className="text-[#0EA5E9]">FUTURE-PROOF</span>
          </h2>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="absolute top-[45%] left-4 z-20 hidden md:block">
        <button 
          onClick={prevCard}
          disabled={activeIndex === 0}
          className="w-12 h-12 rounded-full bg-white border-2 border-black/10 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      </div>
      <div className="absolute top-[45%] right-4 z-20 hidden md:block">
        <button 
          onClick={nextCard}
          disabled={activeIndex === steps.length - 1}
          className="w-12 h-12 rounded-full bg-white border-2 border-black/10 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Cards Carousel */}
      <div className="relative">
        <div ref={trackRef} className="flex gap-12 px-12 pb-20">
          {steps.map((step, i) => (
            <div key={i} className="flex-shrink-0 w-[85vw] md:w-[40vw] lg:w-[30vw] aspect-[4/5] relative rounded-[40px] p-12 flex flex-col justify-start border border-black/10 bg-white overflow-hidden group hover:border-black/30 transition-all duration-700">
              {/* Video background for specific cards */}
              {(i === 0 || i === 2 || i === 4) && (
                <div className="absolute inset-0 opacity-60 group-hover:opacity-80 transition-opacity duration-1000">
                  <video autoPlay loop muted playsInline className="w-full h-full object-cover">
                    <source src={i === 0 ? "/animaçao-1.mp4" : "/animaçao-2.mp4"} type="video/mp4" />
                  </video>
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent" />
                </div>
              )}

              {/* Card content */}
              <div className="relative z-10 pt-8">
                <div className="text-6xl font-black mb-6 opacity-30 group-hover:opacity-50 transition-opacity duration-700" style={{ color: step.color }}>
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3 className="text-4xl md:text-5xl mb-6 font-bold" style={{ color: '#1a1a1a' }}>
                  {step.title}
                </h3>
                <p className="text-black/50 text-lg leading-relaxed group-hover:text-black/70 transition-colors duration-500">
                  {step.description}
                </p>
              </div>

              {/* Progress indicator */}
              <div className="absolute top-10 right-10">
                <div className="w-12 h-12 rounded-full border border-black/20 flex items-center justify-center group-hover:border-black/40 transition-colors">
                  <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: step.color }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
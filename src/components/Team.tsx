import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const team = [
  { name: 'Lucas Andrade', role: 'Diretor Criativo', initials: 'LA', color: '#009c3b' },
  { name: 'Mariana Costa', role: 'Head de Design', initials: 'MC', color: '#ffdf00' },
  { name: 'Pedro Oliveira', role: 'Dev Senior', initials: 'PO', color: '#4a90d9' },
  { name: 'Ana Beatriz', role: 'Estrategista', initials: 'AB', color: '#009c3b' },
  { name: 'Thiago Reis', role: 'Audiovisual', initials: 'TR', color: '#ffdf00' },
  { name: 'Juliana Lima', role: 'Copywriter', initials: 'JL', color: '#4a90d9' },
];

export function Team() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const scrollToCard = (index: number) => {
    if (isAnimating || !trackRef.current) return;
    setIsAnimating(true);
    
    const track = trackRef.current;
    const cardWidth = track.children[0]?.clientWidth || 400;
    const gap = 64;
    const targetX = -(index * (cardWidth + gap));
    
    gsap.to(track, {
      x: targetX,
      duration: 0.8,
      ease: 'power3.out',
      onComplete: () => {
        setCurrentIndex(index);
        setIsAnimating(false);
      }
    });
  };

  const nextCard = () => {
    if (currentIndex < team.length - 1) {
      scrollToCard(currentIndex + 1);
    }
  };

  const prevCard = () => {
    if (currentIndex > 0) {
      scrollToCard(currentIndex - 1);
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.team-card-premium') as HTMLElement[];

      // Header Splitting Effect
      gsap.fromTo('.team-reveal span',
        { y: '100%', rotate: 10 },
        { 
          y: '0%', 
          rotate: 0, 
          stagger: 0.1, 
          duration: 1.2, 
          ease: 'power4.out',
          scrollTrigger: { trigger: '.team-reveal', start: 'top 85%' }
        }
      );

      // Initial card animation
      cards.forEach((card, i) => {
        gsap.fromTo(card,
          { scale: 0.9, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            delay: i * 0.1,
            ease: 'power3.out'
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Touch handling
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].clientX;
    handleSwipe();
  };

  const handleSwipe = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        nextCard();
      } else {
        prevCard();
      }
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextCard();
      if (e.key === 'ArrowLeft') prevCard();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]);

  return (
    <section ref={containerRef} className="relative min-h-screen overflow-hidden py-32 bg-white"
    >
      {/* Colored Ambient Orbs */}
      <div className="absolute top-[5%] left-[2%] w-[35%] h-[80%] bg-[#FFD700]/40 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-[5%] right-[2%] w-[35%] h-[80%] bg-[#00FF41]/40 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-[50%] left-[50%] w-[30%] h-[60%] bg-[#0EA5E9]/30 rounded-full blur-[120px] pointer-events-none" />

      {/* Dynamic Grid Background */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '100px 100px' }} />

      {/* Navigation Buttons */}
      <div className="absolute top-1/2 left-4 md:left-8 z-50 -translate-y-1/2">
        <button 
          onClick={prevCard}
          disabled={currentIndex === 0}
          className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-black/10 bg-white/80 backdrop-blur-sm flex items-center justify-center text-black/40 hover:text-black hover:border-black/30 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
      </div>
      
      <div className="absolute top-1/2 right-4 md:right-8 z-50 -translate-y-1/2">
        <button 
          onClick={nextCard}
          disabled={currentIndex === team.length - 1}
          className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-black/10 bg-white/80 backdrop-blur-sm flex items-center justify-center text-black/40 hover:text-black hover:border-black/30 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>

      {/* Progress Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2">
        {team.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollToCard(i)}
            className={`h-1 rounded-full transition-all duration-300 ${
              i === currentIndex 
                ? 'w-8 bg-[#1a1a1a]' 
                : 'w-2 bg-black/20 hover:bg-black/40'
            }`}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 mb-24 relative z-10">
        <div className="team-reveal">
          <p className="text-[#00FF41] text-sm font-bold uppercase tracking-[0.3em] mb-6 overflow-hidden">
            <span className="block">Nossa Equipe</span>
          </p>
          <h2 className="text-[#1a1a1a] text-7xl md:text-9xl font-bold tracking-tight leading-none" style={{ fontSize: 'clamp(3rem, 10vw, 8.5rem)' }}>
            <span className="block overflow-hidden">Mentes</span>
            <span className="block overflow-hidden t-serif text-[#FFD700]">criativas</span>
          </h2>
        </div>
      </div>

      <div 
        className="relative w-full flex items-center"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div ref={trackRef} className="flex gap-16 px-[10vw] flex-nowrap will-change-transform">
          {team.map((member, i) => (
            <div key={i} className="team-card-premium shrink-0 w-[320px] md:w-[400px]">
              <div className="relative group">
                {/* Image Area */}
                <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-white border border-black/10 transition-all duration-700 group-hover:border-black/20">
                  {/* Abstract Background Design */}
                  <div className="absolute inset-0 opacity-30 group-hover:opacity-50 transition-opacity duration-700"
                    style={{ background: `radial-gradient(circle at 50% 50%, ${member.color} 0%, transparent 70%)` }} />
                   
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[#1a1a1a] text-[12rem] font-bold select-none transition-all duration-700 group-hover:opacity-20 group-hover:scale-110" style={{ fontFamily: 'Oswald, sans-serif' }}>
                      {member.initials}
                    </span>
                  </div>

                  {/* Corner Label */}
                  <div className="absolute top-8 left-8">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-black/20 group-hover:text-black/50 transition-colors">
                      VL—{String(i + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Glass Info Plate */}
                  <div className="absolute inset-x-8 bottom-8 p-8 rounded-3xl bg-white/90 backdrop-blur-xl border border-black/10 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#00FF41] mb-1" style={{ color: member.color }}>
                      {member.role}
                    </p>
                    <h3 className="text-[#1a1a1a] text-2xl font-bold" style={{ fontFamily: 'Oswald, sans-serif', textTransform: 'uppercase' }}>
                      {member.name}
                    </h3>
                  </div>
                </div>

                {/* Floating Role Label behind card */}
                <div className="absolute -top-4 -right-4 text-4xl text-black/5 pointer-events-none group-hover:text-black/10 transition-colors duration-700 font-bold" style={{ fontFamily: 'Oswald, sans-serif' }}>
                  {member.role.split(' ')[0]}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative bottom border */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#FFD700]/10 to-transparent" />
    </section>
  );
}
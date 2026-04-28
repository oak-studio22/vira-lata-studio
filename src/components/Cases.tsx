import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const cases = [
  {
    tag: 'E-commerce',
    title: 'Crescimento de 300% em Vendas',
    challenge: 'Marca bonita, mas invisível no digital.',
    solution: 'Site novo, campanha de Google Ads, gestão de redes sociais.',
    result: '300% de crescimento em 6 meses.',
    color: 'rgba(0, 255, 65, 0.5)',
    colorSolid: '#00FF41',
  },
  {
    tag: 'Consultoria B2B',
    title: '25 Novos Clientes Qualificados',
    challenge: 'Falta de leads qualificados.',
    solution: 'Landing page + funil de email marketing + conteúdo estratégico.',
    result: '25 clientes novos e pipeline cheio por 6 meses.',
    color: 'rgba(255, 215, 0, 0.5)',
    colorSolid: '#FFD700',
  },
  {
    tag: 'Lançamento',
    title: 'Meta Atingida em 2 Semanas',
    challenge: 'Novo produto, falta de visibilidade.',
    solution: 'Vídeo viral + campanha integrada + relações públicas digitais.',
    result: 'Meta de vendas atingida em 14 dias.',
    color: 'rgba(14, 165, 233, 0.5)',
    colorSolid: '#0EA5E9',
  },
];

function CarouselInfo({ data, colorSolid }: { data: typeof cases[0]; colorSolid: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const info = [
    { key: 'challenge', label: 'O Desafio', value: data.challenge },
    { key: 'solution', label: 'A Solução', value: data.solution },
    { key: 'result', label: 'O Resultado', value: data.result, highlight: true },
  ];

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentIndex) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setTimeout(() => setIsAnimating(false), 400);
  };

  const nextSlide = () => {
    if (currentIndex < info.length - 1) {
      goToSlide(currentIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      goToSlide(currentIndex - 1);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
  };

  const currentInfo = info[currentIndex];

  return (
    <div 
      className="mt-auto"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Navigation Arrows and Blocks - Same Size */}
      <div className="flex items-center justify-between mb-4">
        {/* Small Block Indicators - Equal Size */}
        <div className="flex gap-2 flex-1">
          {info.map((item, i) => (
            <button
              key={item.key}
              onClick={() => goToSlide(i)}
              className="flex-1 h-10 rounded-lg transition-all duration-300 flex items-center justify-center"
              style={{ 
                backgroundColor: i === currentIndex ? colorSolid : 'rgba(0,0,0,0.08)',
                border: i === currentIndex ? 'none' : '1px solid rgba(0,0,0,0.1)'
              }}
            >
              <span 
                className="text-[10px] font-bold uppercase tracking-wider"
                style={{ color: i === currentIndex ? '#000' : 'rgba(0,0,0,0.4)' }}
              >
                {i === 0 ? 'DES' : i === 1 ? 'SOL' : 'RES'}
              </span>
            </button>
          ))}
        </div>

        {/* Arrow Buttons */}
        <div className="flex gap-2 ml-2">
          <button
            onClick={prevSlide}
            disabled={currentIndex === 0}
            className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center text-black/30 hover:text-black hover:border-black/30 transition-all disabled:opacity-20 disabled:cursor-not-allowed"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            onClick={nextSlide}
            disabled={currentIndex === info.length - 1}
            className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center text-black/30 hover:text-black hover:border-black/30 transition-all disabled:opacity-20 disabled:cursor-not-allowed"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Animated Content Block */}
      <div className="relative overflow-hidden rounded-2xl bg-black/5 p-6 md:p-8 border border-black/10">
        <div 
          key={currentIndex}
          className="transition-all duration-300 ease-out"
        >
          <span 
            className="text-xs md:text-sm uppercase tracking-widest block mb-2"
            style={{ color: colorSolid }}
          >
            {currentInfo.label}
          </span>
          <p 
            className="text-lg md:text-xl font-medium leading-relaxed"
            style={{ color: '#000' }}
          >
            {currentInfo.value}
          </p>
        </div>
        
        {/* Decorative corner */}
        <div 
          className="absolute bottom-0 right-0 w-12 h-12 opacity-20"
          style={{ 
            background: `linear-gradient(135deg, transparent 50%, ${colorSolid} 50%)`
          }}
        />
      </div>

      {/* Progress Bar */}
      <div className="flex gap-1 mt-4">
        {info.map((_, i) => (
          <div 
            key={i}
            className="h-1 flex-1 rounded-full overflow-hidden"
            style={{ backgroundColor: 'rgba(0,0,0,0.1)' }}
          >
            <div 
              className="h-full transition-all duration-500"
              style={{ 
                width: i === currentIndex ? '100%' : i < currentIndex ? '100%' : '0%',
                backgroundColor: colorSolid
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Cases() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.cases-header > *',
        { y: 60, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          stagger: 0.15, 
          duration: 1.2, 
          ease: 'power4.out',
          scrollTrigger: { trigger: '.cases-header', start: 'top 85%' } 
        }
      );

      const cards = gsap.utils.toArray('.case-card-v2') as HTMLElement[];
      cards.forEach((card) => {
        gsap.fromTo(card,
          { y: 100, opacity: 0, rotateX: -10 },
          { 
            y: 0, 
            opacity: 1, 
            rotateX: 0, 
            duration: 1, 
            ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 90%', toggleActions: 'play none none reverse' } 
          }
        );
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative py-40 overflow-hidden bg-white"
    >
      {/* Colored Ambient Orbs */}
      <div className="absolute top-[5%] left-[2%] w-[35%] h-[80%] bg-[#FFD700]/40 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-[5%] right-[2%] w-[35%] h-[80%] bg-[#00FF41]/40 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-[50%] left-[50%] w-[30%] h-[60%] bg-[#0EA5E9]/30 rounded-full blur-[120px] pointer-events-none" />

      <div className="container-wide px-6">
        <div className="cases-header mb-32 max-w-4xl">
          <p className="text-[#00FF41] text-sm font-bold uppercase tracking-[0.3em] mb-8">Performance & Resultados</p>
          <h2 className="text-[#1a1a1a] text-7xl md:text-9xl font-bold tracking-tight leading-none mb-12">
            HISTÓRIAS DE <br />
            <span className="text-[#FFD700] font-bold">sucesso</span>
          </h2>
          <p className="text-black/60 text-xl md:text-2xl font-medium leading-relaxed">
            Não entregamos apenas código ou pixels. Entregamos <span className="text-black">crescimento mensurável</span> e impacto real no mercado digital.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cases.map((c, i) => (
            <div
              key={i}
              className={`case-card-v2 group relative aspect-[16/10] p-8 md:p-10 rounded-[40px] border border-black/10 overflow-hidden transition-all duration-700 bg-white hover:border-black/20 shadow-2xl
                ${i === 2 ? 'md:aspect-[16/5] md:col-span-2' : ''}`}
            >
              {/* Colored Gradient Accent */}
              <div 
                className="absolute top-0 right-0 w-3/5 h-full opacity-[0.4] group-hover:opacity-[0.6] transition-opacity duration-700 pointer-events-none"
                style={{ background: `linear-gradient(90deg, transparent, ${c.color})` }}
              />

              <div className="relative z-10 h-full flex flex-col">
                <div className="flex justify-between items-start mb-8">
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] py-1.5 px-4 rounded-full bg-black/5 border border-black/10" style={{ color: c.colorSolid }}>
                    {c.tag}
                  </span>
                </div>

                <h3 className="text-3xl md:text-4xl font-medium text-[#1a1a1a] mb-8 leading-tight max-w-xl group-hover:translate-x-2 transition-transform duration-500">
                  {c.title}
                </h3>

                {/* Carousel Info */}
                <CarouselInfo data={c} colorSolid={c.colorSolid} />
              </div>

              {/* Decorative element */}
              <div className="absolute bottom-12 right-12 w-16 h-16 opacity-10 group-hover:opacity-30 transition-all duration-700">
                <div className="absolute inset-0 border border-black/20 rotate-45" />
                <div className="absolute inset-2 border border-black/10" style={{ borderColor: c.colorSolid }} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-1 h-1 rounded-full" style={{ backgroundColor: c.colorSolid }} />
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
import { useRef, useEffect } from 'react';
import gsap from 'gsap';

const servicesData = [
  {
    id: '02',
    title: 'Criação de Conteúdo Dinâmico',
    description: 'Transformamos narrativas em experiências visuais de alto impacto.',
    color: 'rgba(255, 215, 0, 0.58)',
    colorSolid: '#FFD700',
    side: 'left'
  },
  {
    id: '03',
    title: 'Interfaces de Alta Conversão',
    description: 'Design focado em resultados métricos e engajamento real.',
    color: 'rgba(14, 165, 233, 0.58)',
    colorSolid: '#0EA5E9',
    side: 'right'
  },
  {
    id: '04',
    title: 'Identidade Digital Futura',
    description: 'Posicionamos sua marca na vanguarda do mercado digital.',
    color: 'rgba(0, 255, 65, 0.58)',
    colorSolid: '#00FF41',
    side: 'left'
  },
  {
    id: '05',
    title: 'Ecossistema 360 Graus',
    description: 'Soluções completas da estratégia ao deploy final.',
    color: 'rgba(34, 211, 238, 0.58)',
    colorSolid: '#22D3EE',
    side: 'right'
  }
];

export function Services() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.service-square') as HTMLElement[];
      
      cards.forEach((card) => {
        const isLeft = card.classList.contains('side-left');
        
        gsap.fromTo(card,
          { x: isLeft ? -80 : 80, opacity: 0, rotateY: isLeft ? 10 : -10 },
          {
            x: 0,
            opacity: 1,
            rotateY: 0,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              end: 'top 20%',
              scrub: 1
            }
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="bg-white py-40 overflow-hidden relative">
      {/* Ambient colored shadows - left side (yellow) and right side (blue) */}
      <div className="absolute top-[5%] left-[2%] w-[35%] h-[80%] bg-[#FFD700]/40 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-[5%] right-[2%] w-[35%] h-[80%] bg-[#0EA5E9]/40 rounded-full blur-[150px] pointer-events-none" />
      
      {/* Top decorative line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#0EA5E9]/20 to-transparent" />
      
      {/* Section Header */}
      <div className="container-wide mb-32 px-6">
        <div className="max-w-5xl">
          <p className="text-[#0EA5E9] text-sm font-bold uppercase tracking-[0.3em] mb-8">
            Soluções Digitais
          </p>
          <h2 className="text-[#1a1a1a] text-7xl md:text-9xl font-bold tracking-tight leading-none mb-12">
            CRIAÇÃO DE <br />
            <span className="text-[#FFD700] font-bold">sonhos</span>
          </h2>
          <p className="text-white/80 text-xl md:text-2xl font-medium max-w-2xl">
            Abaixo da superfície, construímos a arquitetura do seu sucesso digital com precisão cirúrgica.
          </p>
        </div>
      </div>

      {/* Services Cards */}
      <div className="container-wide px-6">
        <div className="flex flex-col gap-40 md:gap-56 max-w-6xl mx-auto">
          {servicesData.map((service) => (
            <div 
              key={service.id} 
              className={`service-square flex w-full ${service.side === 'left' ? 'justify-start' : 'justify-end'} side-${service.side}`}
              style={{ perspective: '1000px' }}
            >
              <div className="relative aspect-[16/10] w-full md:w-[600px] lg:w-[700px] p-10 md:p-16 rounded-[48px] flex flex-col justify-center border border-black/10 bg-white overflow-hidden group hover:border-black/20 transition-all duration-700 shadow-2xl">
                {/* Colored gradient accent */}
                <div 
                  className="absolute top-0 right-0 w-3/5 h-full opacity-[0.25] group-hover:opacity-[0.53] transition-opacity duration-700"
                  style={{ background: `linear-gradient(90deg, transparent, ${service.color})` }}
                />
                
                {/* Card Content */}
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-8">
                    <span className="text-[10px] font-bold tracking-[0.4em]" style={{ color: service.colorSolid }}>
                      PRTCOL_{service.id}
                    </span>
                    <div className="w-8 h-[1.5px]" style={{ backgroundColor: service.colorSolid }} />
                  </div>
                  
                  <h3 className="text-[#1a1a1a] text-4xl md:text-6xl font-bold mb-10 leading-tight">
                    {service.title}
                  </h3>
                  
                  <p className="text-black/60 text-lg md:text-xl leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Decorative element */}
                <div className="absolute bottom-12 right-12 w-16 h-16 opacity-10 group-hover:opacity-30 transition-all duration-700">
                  <div className="absolute inset-0 border border-white rotate-45" />
                  <div className="absolute inset-2 border border-white" style={{ borderColor: service.color }} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-1 h-1 rounded-full" style={{ backgroundColor: service.color }} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
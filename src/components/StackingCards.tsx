import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const expertiseData = [
  {
    id: 1,
    title: 'Desenvolvimento Web',
    description: 'Nossa abordagem ao desenvolvimento foca na união entre performance técnica e experiência do usuário. Utilizamos as tecnologias mais robustas do ecossistema React e Next.js para entregar aplicações rápidas, seguras e totalmente otimizadas para motores de busca.',
    items: ['Performance', 'Segurança', 'Escalabilidade'],
    color: 'rgba(0, 255, 65, 0.5)',
    colorSolid: '#00FF41',
  },
  {
    id: 2,
    title: 'Design UX/UI',
    description: 'Acreditamos que o design vai além da estética. Criamos interfaces que guiam o usuário de forma intuitiva, reduzindo fricções e potencializando conversões. Cada elemento visual é projetado com propósito, fundamentado em pesquisa e testes de usabilidade.',
    items: ['Intuição', 'Propósito', 'Conversão'],
    color: 'rgba(255, 215, 0, 0.5)',
    colorSolid: '#FFD700',
  },
  {
    id: 3,
    title: 'Motion Design',
    description: 'O movimento é a alma da interface moderna. Utilizamos animações fluidas e micro-interações para dar vida aos projetos, criando uma conexão emocional com o usuário e tornando a navegação uma experiência cinematográfica memorável.',
    items: ['Fluidez', 'Engajamento', 'Ritmo'],
    color: 'rgba(14, 165, 233, 0.5)',
    colorSolid: '#0EA5E9',
  },
  {
    id: 4,
    title: 'Branding',
    description: 'Construímos identidades que perduram. Nossa estratégia de branding busca a essência da marca para traduzi-la em uma linguagem visual coerente e impactante, garantindo que sua empresa se destaque e seja reconhecida em qualquer canal.',
    items: ['Essência', 'Reconhecimento', 'Impacto'],
    color: 'rgba(0, 255, 65, 0.5)',
    colorSolid: '#00FF41',
  },
];

export function StackingCards() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.expertise-card') as HTMLElement[];
      
      cards.forEach((card) => {
        gsap.fromTo(card,
          { x: -80, opacity: 0, rotateY: 5 },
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-white py-40 overflow-hidden relative"
    >
      <div className="absolute top-[5%] left-[2%] w-[35%] h-[80%] bg-[#FFD700]/30 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-[5%] right-[2%] w-[35%] h-[80%] bg-[#00FF41]/30 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-[50%] left-[50%] w-[30%] h-[60%] bg-[#0EA5E9]/25 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#00FF41]/20 to-transparent" />

      <div className="container-wide px-6">
        <div className="mb-32 px-6">
          <div className="max-w-5xl">
            <p className="text-[#00FF41] text-sm font-bold uppercase tracking-[0.3em] mb-8">
              Expertise & Domínio
            </p>
            <h2 className="text-[#1a1a1a] text-7xl md:text-9xl font-bold tracking-tight leading-none mb-12">
              NOSSA <br />
              <span className="text-[#FFD700] font-bold">capacidade</span>
            </h2>
            <p className="text-black/60 text-xl md:text-2xl font-medium max-w-2xl">
              Unimos tecnologia de ponta com um olhar artístico aguçado para entregar soluções que definem novos padrões.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-20 md:gap-32 max-w-6xl mx-auto">
          {expertiseData.map((item) => (
            <div 
              key={item.id} 
              className="expertise-card flex w-full justify-start"
              style={{ perspective: '1000px' }}
            >
              <div className="relative aspect-[16/10] w-full md:w-[600px] lg:w-[700px] p-10 md:p-16 rounded-[48px] flex flex-col justify-center border border-black/10 bg-white overflow-hidden group hover:border-black/20 transition-all duration-700 shadow-2xl">
                <div 
                  className="absolute top-0 right-0 w-3/5 h-full opacity-[0.4] group-hover:opacity-[0.6] transition-opacity duration-700"
                  style={{ background: `linear-gradient(90deg, transparent, ${item.color})` }}
                />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-8">
                    <span className="text-[10px] font-bold tracking-[0.4em]" style={{ color: item.colorSolid }}>
                      EXPRT_{String(item.id).padStart(2, '0')}
                    </span>
                    <div className="w-8 h-[1.5px]" style={{ backgroundColor: item.colorSolid }} />
                  </div>
                  
                  <h3 className="text-[#1a1a1a] text-4xl md:text-5xl font-medium mb-8 leading-tight">
                    {item.title}
                  </h3>
                  
                  <div className="flex flex-wrap gap-4 mb-8">
                    {item.items.map((tag) => (
                      <span 
                        key={tag} 
                        className="text-[10px] uppercase tracking-widest px-4 py-2 rounded-full border border-black/10 text-black/50 group-hover:border-black/30 group-hover:text-black/70 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <p className="text-black/60 text-lg md:text-xl leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>

                <div className="absolute bottom-12 right-12 w-16 h-16 opacity-10 group-hover:opacity-30 transition-all duration-700">
                  <div className="absolute inset-0 border border-white rotate-45" />
                  <div className="absolute inset-2 border border-white" style={{ borderColor: item.colorSolid }} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-1 h-1 rounded-full" style={{ backgroundColor: item.colorSolid }} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#FFD700]/10 to-transparent" />
    </section>
  );
}
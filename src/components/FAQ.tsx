import { useRef, useEffect, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  { q: 'Quanto custa criar um site?', a: 'Depende da complexidade. Um site institucional, um e-commerce e uma landing page possuem faixas diferentes. Fazemos orçamento personalizado após entender seu projeto.' },
  { q: 'Quanto tempo leva?', a: 'Um site institucional leva 4-8 semanas. Um vídeo, 3-6 semanas. Uma campanha completa depende do escopo. Sempre negociamos prazos realistas.' },
  { q: 'Vocês fazem SEO?', a: 'Sim. SEO é integrado em tudo que fazemos — desde a arquitetura do site até a estratégia de conteúdo. Trabalhamos para que sua marca apareça quando as pessoas procuram.' },
  { q: 'E gestão de redes sociais?', a: 'Fazemos. Desde criação de conteúdo até gestão completa, campanhas e análise de dados. Temos pacotes para diferentes níveis de dedicação.' },
  { q: 'Como funciona o pagamento?', a: 'Normalmente é 50% para começar e 50% na entrega. Para projetos maiores, parcelamos em etapas. Sempre acordamos as condições no contrato.' },
  { q: 'Vocês trabalham com meu orçamento?', a: 'Trabalhamos sim. Temos soluções para todo tipo de orçamento. Vamos conversar sobre suas possibilidades e encontrar a melhor solução.' },
];

const colorPalette = [
  { solid: '#00FF41', rgba: 'rgba(0,255,65,', gradient: 'from-[#00FF41] via-[#00CC33] to-[#009926]' },
  { solid: '#0EA5E9', rgba: 'rgba(14,165,233,', gradient: 'from-[#0EA5E9] via-[#0B82D4] to-[#0861A8]' },
  { solid: '#FFD700', rgba: 'rgba(255,215,0,', gradient: 'from-[#FFD700] via-[#E6C200] to-[#B39700]' },
  { solid: '#00FF41', rgba: 'rgba(0,255,65,', gradient: 'from-[#00FF41] via-[#00CC33] to-[#009926]' },
  { solid: '#0EA5E9', rgba: 'rgba(14,165,233,', gradient: 'from-[#0EA5E9] via-[#0B82D4] to-[#0861A8]' },
  { solid: '#FFD700', rgba: 'rgba(255,215,0,', gradient: 'from-[#FFD700] via-[#E6C200] to-[#B39700]' },
];

export function FAQ() {
  const ref = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = useCallback((i: number) => {
    setOpenIndex((prev) => (prev === i ? null : i));
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.faq-header > *',
        { y: 60, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          stagger: 0.2,
          duration: 1.2, 
          ease: 'power4.out',
          scrollTrigger: { trigger: '.faq-header', start: 'top 85%' } 
        }
      );

      const items = gsap.utils.toArray('.faq-v2-entry') as HTMLElement[];
      items.forEach((item, i) => {
        gsap.fromTo(item,
          { y: 30, opacity: 0 },
          { 
            y: 0, 
            opacity: 1, 
            duration: 0.8, 
            delay: i * 0.1, 
            ease: 'power3.out',
            scrollTrigger: { trigger: item, start: 'top 95%' } 
          }
        );

        const glow = item.querySelector('.faq-glow') as HTMLElement;
        
        item.addEventListener('mouseenter', () => {
          gsap.to(glow, { opacity: 1, duration: 0.3, ease: 'power2.out' });
          gsap.to(item, { 
            scale: 1.01, 
            duration: 0.4, 
            ease: 'power2.out' 
          });
        });

        item.addEventListener('mouseleave', () => {
          gsap.to(glow, { opacity: 0, duration: 0.3, ease: 'power2.out' });
          gsap.to(item, { 
            scale: 1, 
            duration: 0.4, 
            ease: 'power2.out' 
          });
        });
      });

      const orbs = gsap.utils.toArray('.color-orb') as HTMLElement[];
      orbs.forEach((orb) => {
        gsap.to(orb, {
          x: 'random(-50, 50)',
          y: 'random(-30, 30)',
          duration: 'random(3, 5)',
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut'
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative py-40 overflow-hidden bg-white"
    >
      {/* Animated Color Orbs */}
      <div className="color-orb absolute top-[5%] left-[2%] w-[35%] h-[80%] bg-gradient-to-br from-[#FFD700]/50 via-[#00FF41]/30 to-[#0EA5E9]/40 rounded-full blur-[150px] pointer-events-none" />
      <div className="color-orb absolute top-[5%] right-[2%] w-[35%] h-[80%] bg-gradient-to-br from-[#0EA5E9]/50 via-[#FFD700]/30 to-[#00FF41]/40 rounded-full blur-[150px] pointer-events-none" />
      <div className="color-orb absolute top-[50%] left-[50%] w-[30%] h-[60%] bg-gradient-to-br from-[#00FF41]/40 via-[#0EA5E9]/30 to-[#FFD700]/40 rounded-full blur-[120px] pointer-events-none" />

      <div className="container-wide max-w-4xl px-6">
        <div className="faq-card relative rounded-[48px] p-10 md:p-14 lg:p-16 border border-black/10 bg-white shadow-2xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br opacity-10" 
            style={{ background: 'linear-gradient(135deg, rgba(0,255,65,0.2), rgba(14,165,233,0.2), rgba(255,215,0,0.2))' }}
          />

          <div className="faq-header mb-10 relative z-10">
            <p className="text-[#00FF41] text-sm font-bold uppercase tracking-[0.3em] mb-6">FAQ</p>
            <h2 className="text-[#1a1a1a] text-5xl md:text-7xl font-bold tracking-tight mb-6">
              DÚVIDAS <span className="text-[#FFD700] font-bold">frequentes</span>
            </h2>
            <p className="text-black/60 text-lg">
              Transparência é a base de toda parceria sólida. Aqui estão as respostas para as perguntas mais comuns.
            </p>
          </div>

          <div className="space-y-4 relative z-10">
            {faqs.map((faq, i) => {
              const colors = colorPalette[i];
              return (
              <div
                key={i}
                className="faq-v2-entry group relative rounded-3xl border border-black/10 bg-black/5 overflow-hidden transition-all duration-500 hover:border-black/20"
                style={{ boxShadow: '0 0 0 rgba(0,0,0,0)' }}
              >
                <div 
                  className="faq-glow absolute inset-0 opacity-0 transition-opacity duration-300 pointer-events-none"
                  style={{ 
                    background: `linear-gradient(135deg, ${colors.rgba}0.15) 0%, ${colors.rgba}0.05) 50%, transparent 100%)` 
                  }}
                />

                <div 
                  className="absolute bottom-0 left-0 h-1 w-0 transition-all duration-700 ease-out group-hover:w-full"
                  style={{ backgroundColor: colors.solid }}
                />

                <button
                  onClick={() => toggle(i)}
                  className="w-full flex items-center justify-between p-6 md:p-8 text-left relative z-10"
                >
                  <div className="flex items-center gap-6">
                    <span 
                      className="text-black/20 text-xl md:text-2xl font-bold transition-colors duration-300"
                      style={{ 
                        fontFamily: 'Oswald, sans-serif',
                        color: openIndex === i ? colors.solid : 'rgba(0,0,0,0.2)'
                      }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[#1a1a1a] md:text-lg font-medium transition-colors duration-300"
                      style={{ color: openIndex === i ? colors.solid : '#1a1a1a' }}
                    >
                      {faq.q}
                    </span>
                  </div>
                  <div 
                    className="w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-500"
                    style={{ 
                      backgroundColor: openIndex === i ? colors.solid : 'transparent',
                      borderColor: openIndex === i ? colors.solid : 'rgba(0,0,0,0.2)',
                      transform: openIndex === i ? 'rotate(45deg)' : 'rotate(0deg)'
                    }}
                  >
                    <svg 
                      className="w-4 h-4 transition-colors duration-300" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                      style={{ color: openIndex === i ? '#000' : 'rgba(0,0,0,0.4)' }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </div>
                </button>
                
                <div 
                  className={`overflow-hidden transition-all duration-700 ease-in-out ${openIndex === i ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <div className="px-6 md:px-8 pb-8 ml-14 md:ml-16 relative z-10">
                    <div 
                      className="w-1 h-full absolute left-0 top-0 rounded-full"
                      style={{ backgroundColor: colors.solid }}
                    />
                    <p 
                      className="text-black/60 text-base md:text-lg leading-relaxed max-w-2xl pl-6 transition-colors duration-300"
                      style={{ color: openIndex === i ? colors.solid : 'rgba(0,0,0,0.6)' }}
                    >
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
              );
            })}
          </div>

          <div 
            className="absolute -bottom-20 -right-20 w-60 h-60 rounded-full blur-[100px] pointer-events-none opacity-30"
            style={{ background: 'linear-gradient(135deg, #00FF41, #0EA5E9, #FFD700)' }}
          />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#FFD700]/10 to-transparent" />
    </section>
  );
}
import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const colorPalette = [
  { solid: '#00FF41', rgba: 'rgba(0,255,65,', gradient: 'from-[#00FF41] via-[#00CC33] to-[#009926]' },
  { solid: '#FFD700', rgba: 'rgba(255,215,0,', gradient: 'from-[#FFD700] via-[#E6C200] to-[#B39700]' },
  { solid: '#0EA5E9', rgba: 'rgba(14,165,233,', gradient: 'from-[#0EA5E9] via-[#0B82D4] to-[#0861A8]' },
  { solid: '#00FF41', rgba: 'rgba(0,255,65,', gradient: 'from-[#00FF41] via-[#00CC33] to-[#009926]' },
  { solid: '#FFD700', rgba: 'rgba(255,215,0,', gradient: 'from-[#FFD700] via-[#E6C200] to-[#B39700]' },
];

const services = ['Web Design', 'Branding', 'Ads', 'Social Media', 'Outro'];

export function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const [activeService, setActiveService] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.ct-reveal > *',
        { y: 80, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          stagger: 0.15,
          duration: 1.2, 
          ease: 'power4.out',
          scrollTrigger: { trigger: '.ct-reveal', start: 'top 85%' } 
        }
      );

      gsap.fromTo('.ct-field-v2',
        { y: 30, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 0.8, 
          stagger: 0.08, 
          ease: 'power3.out',
          scrollTrigger: { trigger: '.ct-form-v2', start: 'top 85%' } 
        }
      );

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

      const contactItems = gsap.utils.toArray('.contact-item') as HTMLElement[];
      contactItems.forEach((item) => {
        const icon = item.querySelector('.contact-icon') as HTMLElement;
        
        item.addEventListener('mouseenter', () => {
          gsap.to(icon, { scale: 1.1, duration: 0.3, ease: 'power2.out' });
        });
        
        item.addEventListener('mouseleave', () => {
          gsap.to(icon, { scale: 1, duration: 0.3, ease: 'power2.out' });
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={ref} className="relative py-32 overflow-hidden bg-white"
    >
      {/* Animated Color Orbs */}
      <div className="color-orb absolute top-[5%] left-[2%] w-[35%] h-[80%] bg-gradient-to-br from-[#FFD700]/50 via-[#00FF41]/30 to-[#0EA5E9]/40 rounded-full blur-[150px] pointer-events-none" />
      <div className="color-orb absolute top-[5%] right-[2%] w-[35%] h-[80%] bg-gradient-to-br from-[#0EA5E9]/50 via-[#FFD700]/30 to-[#00FF41]/40 rounded-full blur-[150px] pointer-events-none" />
      <div className="color-orb absolute top-[50%] left-[50%] w-[30%] h-[60%] bg-gradient-to-br from-[#00FF41]/40 via-[#0EA5E9]/30 to-[#FFD700]/40 rounded-full blur-[120px] pointer-events-none" />

      <div className="container-wide relative z-10 px-6">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-16 ct-reveal">
            <p className="text-[#00FF41] text-sm font-bold uppercase tracking-[0.3em] mb-4">Contato</p>
            <h2 className="text-[#1a1a1a] text-4xl md:text-6xl font-bold tracking-tight mb-4">
              Vamos construir algo <span className="text-[#FFD700]">incrível</span> juntos
            </h2>
            <p className="text-black/50 text-lg max-w-2xl mx-auto">
              Sua marca merece uma estratégia única. Conte-nos sobre seu projeto e vamos criar algo extraordinário.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Contact Info - Left Side */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-black/5 rounded-3xl p-12 border border-black/10">
                <h3 className="text-2xl font-bold text-[#1a1a1a] mb-10">Informações de Contato</h3>
                
                <div className="space-y-10">
                  {[
                    { icon: 'email', label: 'E-mail', value: 'contato@viralata.studio', colorIdx: 0 },
                    { icon: 'location', label: 'Localização', value: 'São Paulo, Brasil', colorIdx: 1 }
                  ].map((item, i) => {
                    const colors = colorPalette[item.colorIdx];
                    return (
                      <div 
                        key={i}
                        className="contact-item flex items-center gap-6 group p-5 rounded-2xl border border-transparent hover:border-black/5 transition-all duration-300"
                      >
                        <div 
                          className="contact-icon w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-lg"
                          style={{ 
                            backgroundColor: `${colors.solid}20`,
                            border: `2px solid ${colors.solid}40`,
                            boxShadow: `0 4px 20px ${colors.solid}25`
                          }}
                        >
                          {item.icon === 'email' ? (
                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke={colors.solid} strokeWidth={1.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                          ) : (
                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke={colors.solid} strokeWidth={1.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                          )}
                        </div>
                        <div>
                          <p className="text-xs uppercase tracking-wider text-black/40 font-bold mb-2">{item.label}</p>
                          <p className="text-black font-semibold text-xl">{item.value}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#00FF41]/15 via-[#FFD700]/15 to-[#0EA5E9]/15 rounded-3xl p-12 border-2 border-black/10">
                <h3 className="text-2xl font-bold text-[#1a1a1a] mb-5">Horário de Atendimento</h3>
                <p className="text-black/60 text-lg mb-4 font-medium">Segunda a sexta-feira</p>
                <p className="text-black/60 text-lg mb-5 font-medium">Das 9h às 18h</p>
                <p className="text-black/50 text-base">Respondemos em até 24 horas</p>
              </div>
            </div>

            {/* Form - Right Side */}
            <div className="lg:col-span-8 bg-white border border-black/10 p-8 md:p-10 rounded-[40px] ct-form-v2 shadow-xl overflow-hidden relative">
              <div 
                className="absolute top-0 right-0 w-2/3 h-full opacity-15 pointer-events-none"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(0,255,65,0.3), rgba(14,165,233,0.2), rgba(255,215,0,0.3))' }}
              />

              <form className="space-y-8 relative z-10" onSubmit={(e) => e.preventDefault()}>
                
                {/* Name & Email Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="ct-field-v2">
                    <label className="text-black/40 text-xs uppercase tracking-wider block mb-2 font-medium">Nome</label>
                    <input
                      type="text"
                      className="w-full bg-black/5 border-0 border-b-2 border-black/10 px-0 py-4 text-black text-base placeholder-black/30 focus:border-[#00FF41] focus:bg-black/5 focus:outline-none transition-all duration-300 rounded-t-lg"
                      placeholder="Seu nome completo"
                    />
                  </div>
                  <div className="ct-field-v2">
                    <label className="text-black/40 text-xs uppercase tracking-wider block mb-2 font-medium">E-mail</label>
                    <input
                      type="email"
                      className="w-full bg-black/5 border-0 border-b-2 border-black/10 px-0 py-4 text-black text-base placeholder-black/30 focus:border-[#FFD700] focus:bg-black/5 focus:outline-none transition-all duration-300 rounded-t-lg"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>

                {/* Services */}
                <div className="ct-field-v2">
                  <label className="text-black/40 text-xs uppercase tracking-wider block mb-4 font-medium">Serviço de Interesse</label>
                  <div className="flex flex-wrap gap-4">
                    {services.map((service, i) => {
                      const colors = colorPalette[i];
                      const isActive = activeService === i;
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => setActiveService(i)}
                          onMouseEnter={() => setActiveService(i)}
                          onMouseLeave={() => setActiveService(null)}
                          className="px-8 py-4 rounded-2xl text-sm uppercase tracking-wider font-semibold transition-all duration-300 shadow-lg"
                          style={{ 
                            backgroundColor: isActive ? colors.solid : `${colors.solid}15`,
                            border: `2px solid ${colors.solid}`,
                            color: isActive ? '#000' : colors.solid,
                            boxShadow: isActive ? `0 4px 20px ${colors.solid}40` : '0 2px 10px rgba(0,0,0,0.1)'
                          }}
                        >
                          {service}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Message */}
                <div className="ct-field-v2">
                  <label className="text-black/40 text-xs uppercase tracking-wider block mb-2 font-medium">Mensagem</label>
                  <textarea
                    rows={4}
                    className="w-full bg-black/5 border-0 border-b-2 border-black/10 px-4 py-4 text-black text-base placeholder-black/30 focus:border-[#0EA5E9] focus:bg-black/5 focus:outline-none transition-all duration-300 rounded-2xl resize-none"
                    placeholder="Conte-nos sobre seu projeto, objetivos e expectativas..."
                  />
                </div>

                {/* Submit Button */}
                <div className="ct-field-v2 pt-4">
                  <button
                    type="submit"
                    className="group relative w-full md:w-auto px-12 py-5 bg-black text-white font-semibold uppercase tracking-wider text-xs rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-black/20"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-3">
                      Enviar Mensagem
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </span>
                    <div 
                      className="absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"
                      style={{ background: 'linear-gradient(90deg, #00FF41, #FFD700, #0EA5E9)' }}
                    />
                  </button>
                </div>
              </form>

              <div 
                className="absolute -bottom-20 -right-20 w-60 h-60 rounded-full blur-[100px] pointer-events-none opacity-20"
                style={{ background: 'linear-gradient(135deg, #00FF41, #0EA5E9, #FFD700)' }}
              />
            </div>

          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#FFD700]/10 to-transparent" />
    </section>
  );
}
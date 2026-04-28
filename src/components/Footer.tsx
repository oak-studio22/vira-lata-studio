import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const year = new Date().getFullYear();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.ft-mega span',
        { y: '110%', rotateX: -60, opacity: 0 },
        { 
          y: '0%', 
          rotateX: 0, 
          opacity: 1, 
          duration: 1.8, 
          ease: 'power4.out',
          scrollTrigger: { trigger: '.ft-mega', start: 'top 95%' }
        }
      );

      gsap.fromTo('.ft-col',
        { y: 60, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          stagger: 0.15, 
          duration: 1.2, 
          ease: 'power3.out',
          scrollTrigger: { trigger: '.ft-grid', start: 'top 90%' }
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
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={ref} className="relative pt-32 pb-12 px-6 overflow-hidden bg-white">
      {/* Animated Color Orbs */}
      <div className="color-orb absolute top-[5%] left-[2%] w-[35%] h-[80%] bg-gradient-to-br from-[#FFD700]/50 via-[#00FF41]/30 to-[#0EA5E9]/40 rounded-full blur-[150px] pointer-events-none" />
      <div className="color-orb absolute top-[5%] right-[2%] w-[35%] h-[80%] bg-gradient-to-br from-[#0EA5E9]/50 via-[#FFD700]/30 to-[#00FF41]/40 rounded-full blur-[150px] pointer-events-none" />
      <div className="color-orb absolute top-[50%] left-[50%] w-[30%] h-[60%] bg-gradient-to-br from-[#00FF41]/40 via-[#0EA5E9]/30 to-[#FFD700]/40 rounded-full blur-[120px] pointer-events-none" />

      <div className="container-wide relative z-10">
        {/* Massive Brand Footer */}
        <div className="ft-mega mb-32 overflow-hidden">
          <h2 className="text-[#1a1a1a] text-[12vw] md:text-[16vw] font-bold leading-[0.8] tracking-tight" style={{ fontFamily: 'Oswald, sans-serif' }}>
            <span className="block">Vira Lata</span>
            <span className="block text-[#FFD700] italic ml-[15vw] -mt-[2vw]" style={{ fontFamily: 'Playfair Display, serif' }}>studio</span>
          </h2>
        </div>

        <div className="ft-grid grid grid-cols-1 md:grid-cols-12 gap-16 mb-32">
          {/* Mission Statement */}
          <div className="ft-col md:col-span-5">
            <p className="text-[#00FF41] text-sm font-bold uppercase tracking-[0.3em] mb-6">Nosso DNA</p>
            <h3 className="text-[#1a1a1a] text-3xl md:text-4xl font-semibold leading-tight mb-6">
              Transformando a essência brasileira em <span className="text-[#FFD700] font-bold">impacto global</span>.
            </h3>
            <p className="text-black/60 text-lg max-w-sm">
              Sua marca não precisa ser grande para ser memorável. Ela precisa ser autêntica.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="ft-col md:col-span-2 md:col-start-7">
            <p className="text-black/40 text-xs uppercase tracking-[0.3em] font-bold mb-6">Estúdio</p>
            <ul className="space-y-5">
              {['Sobre', 'Serviços', 'Projetos', 'Cultura'].map((item) => (
                <li key={item}>
                  <a 
                    href={`#${item.toLowerCase()}`} 
                    className="text-black/60 hover:text-[#00FF41] transition-colors duration-300 text-lg font-medium flex items-center group"
                  >
                    <span className="w-0 group-hover:w-4 h-[2px] bg-[#00FF41] mr-0 group-hover:mr-3 transition-all duration-300" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="ft-col md:col-span-2">
            <p className="text-black/40 text-xs uppercase tracking-[0.3em] font-bold mb-6">Social</p>
            <ul className="space-y-5">
              {[
                { name: 'Instagram', color: '#FFD700' },
                { name: 'LinkedIn', color: '#0EA5E9' },
                { name: 'Behance', color: '#00FF41' },
                { name: 'Vimeo', color: '#FFD700' }
              ].map((item) => (
                <li key={item.name}>
                  <a 
                    href="#" 
                    className="text-black/60 hover:text-black transition-colors duration-300 text-lg font-medium"
                    style={{ color: 'rgba(0,0,0,0.6)' }}
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="ft-col md:col-span-3">
            <p className="text-black/40 text-xs uppercase tracking-[0.3em] font-bold mb-6">Vamos Conversar</p>
            <a 
              href="mailto:oi@viralata.studio" 
              className="text-2xl text-[#1a1a1a] font-semibold hover:text-[#00FF41] transition-colors duration-300 block mb-6"
            >
              oi@viralata.studio
            </a>
            <p className="text-black/40 text-sm uppercase tracking-wider font-medium">
              Digital Everywhere <br />
              São Paulo, Brasil
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-black/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-5">
            <div className="flex gap-2">
              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#00FF41' }} />
              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#FFD700' }} />
              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#0EA5E9' }} />
            </div>
            <p className="text-black/40 text-xs uppercase tracking-[0.2em] font-medium">
              Orgulhosamente Brasileiro — 100% Criativo
            </p>
          </div>
          
          <div className="flex flex-col md:items-end gap-3">
            <p className="text-black/40 text-xs uppercase tracking-[0.2em] font-medium">
              © {year} Vira Lata Studio. Todos os direitos reservados.
            </p>
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group flex items-center gap-3 text-black/40 hover:text-black transition-colors text-xs uppercase tracking-[0.2em] font-medium"
            >
              Voltar ao topo
              <span className="w-10 h-10 rounded-full border border-black/20 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
                ↑
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#FFD700]/10 to-transparent" />
    </footer>
  );
}
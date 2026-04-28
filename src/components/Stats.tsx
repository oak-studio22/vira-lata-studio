import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 25000, suffix: '+', label: 'Empresas transformadas através de estratégias criativas' },
  { value: 87, suffix: '%', label: 'Aumento médio no engajamento digital dos nossos clientes' },
  { value: 12, suffix: '', label: 'Anos criando conteúdo e soluções que funcionam para marcas reais' },
  { value: 50, suffix: '+', label: 'Prêmios em design, vídeo e estratégia conquistados pela equipe' },
];

export function Stats() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray('.stat-box-v2') as HTMLElement[];
      
      items.forEach((item) => {
        const num = item.querySelector('.stat-val');
        const target = parseInt(num?.getAttribute('data-target') || '0');
        const glow = item.querySelector('.stat-glow') as HTMLElement;
        
        // Counter Animation
        gsap.fromTo(num, 
          { innerText: 0 },
          {
            innerText: target,
            duration: 2.5,
            ease: 'power3.out',
            snap: { innerText: 1 },
            scrollTrigger: { trigger: item, start: 'top 90%' },
            onUpdate: function() {
              if (num) {
                const val = Math.ceil(Number(this.targets()[0].innerText));
                num.textContent = val > 1000 ? (val / 1000).toFixed(1) + 'k' : val.toLocaleString();
              }
            }
          }
        );

        // Mouse Glow Tracking
        const onMouseMove = (e: MouseEvent) => {
          const rect = item.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          gsap.to(glow, {
            x: x,
            y: y,
            duration: 0.6,
            ease: 'power2.out'
          });
        };

        item.addEventListener('mousemove', onMouseMove);
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative py-20 overflow-hidden bg-white"
    >
      {/* Colored Ambient Orbs */}
      <div className="absolute top-[5%] left-[2%] w-[35%] h-[80%] bg-[#FFD700]/30 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-[5%] right-[2%] w-[35%] h-[80%] bg-[#00FF41]/30 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="container-wide px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <div key={i} className="stat-box-v2 group relative p-8 rounded-[32px] border border-black/10 bg-white overflow-hidden hover:border-black/20 transition-all duration-300 shadow-lg hover:shadow-xl">
              {/* Dynamic Mouse Glow */}
              <div className="stat-glow absolute top-0 left-0 w-48 h-48 rounded-full blur-[60px] -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ backgroundColor: i === 0 ? '#00FF41' : i === 1 ? '#FFD700' : i === 2 ? '#0EA5E9' : '#00FF41' }}
              />
              
              <div className="relative z-10">
                <div className="flex items-baseline gap-1 mb-6">
                  <span 
                    className="stat-val font-bold text-black text-4xl md:text-6xl tracking-tighter"
                    data-target={s.value}
                  >
                    0
                  </span>
                  <span className="font-bold text-2xl md:text-4xl" style={{ color: i === 0 ? '#00FF41' : i === 1 ? '#FFD700' : i === 2 ? '#0EA5E9' : '#00FF41' }}>
                    {s.suffix}
                  </span>
                </div>
                
                <p className="text-black/60 text-xs md:text-sm uppercase tracking-[0.15em] font-bold max-w-[180px] leading-relaxed">
                  {s.label}
                </p>
              </div>

              {/* Progress Line - Always visible base */}
              <div className="absolute bottom-0 left-0 w-full h-1.5 bg-black/10">
                {/* Colored progress that expands on hover */}
                <div 
                  className="h-full w-0 group-hover:w-full transition-all duration-500 ease-out"
                  style={{ backgroundColor: i === 0 ? '#00FF41' : i === 1 ? '#FFD700' : i === 2 ? '#0EA5E9' : '#00FF41' }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
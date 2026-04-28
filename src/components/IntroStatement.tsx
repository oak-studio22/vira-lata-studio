import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function IntroStatement() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation for the whole section
      gsap.fromTo(cardRef.current,
        { y: 100, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.5,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%'
          }
        }
      );

      // Parallax effect on the video container
      gsap.to(videoContainerRef.current, {
        y: -50,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

return (
    <section ref={containerRef} className="relative min-h-screen flex items-center px-6 md:px-10 lg:px-14 py-24 lg:py-32 overflow-visible">
      <div className="absolute inset-0 bg-gradient-to-br from-[#FFC107] via-[#FFB300] to-[#0EA5E9]" />
      
      {/* Animated color orbs inspired by the video colors */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-[#FFC107]/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 left-1/3 w-48 h-48 bg-[#FFB300]/20 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/4 w-40 h-40 bg-[#0EA5E9]/20 rounded-full blur-xl animate-pulse" style={{ animationDelay: '2s' }} />

      <div className="container-wide w-full relative z-10">
        <div 
          ref={cardRef}
          className="relative bg-white/10 backdrop-blur-md rounded-[32px] p-10 md:p-16 lg:p-20 overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
               
{/* Text Content - Left Side for better flow after Hero */}
            <div className="lg:col-span-7 flex flex-col items-start order-2 lg:order-1">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-8 h-[2px] bg-white" />
                <span className="text-white text-sm uppercase tracking-[0.3em] font-bold">Nossa Visão</span>
              </div>
                   
              <h2 className="text-white text-[10vw] md:text-[7vw] lg:text-[5.5vw] font-bold leading-[0.85] tracking-tight">
                TRANSFORME <br />
                <span className="text-[#FFD700]">sua</span> <br />
                <span className="text-[#FFD700]">PRESENÇA</span>
              </h2>
                 
              <p className="text-white/90 text-lg md:text-xl mt-10 mb-10 max-w-lg font-medium leading-relaxed">
                Fundimos a criatividade brasileira com tecnologia de ponta para criar o amanhã. Não apenas sites, mas legados digitais.
              </p>
               
              <div className="flex">
                <a 
                  href="#services" 
                  className="group flex items-center gap-4 text-white text-sm uppercase tracking-[0.25em] font-bold hover:text-[#FFD700] transition-colors"
                >
                  <span>Explorar</span>
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Video Container - Right Side */}
            <div ref={videoContainerRef} className="lg:col-span-5 flex items-center justify-center order-1 lg:order-2">
              <div className="relative w-full aspect-square md:aspect-[4/5] rounded-[32px] overflow-hidden shadow-2xl">
                {/* Color glow from video */}
                <div className="absolute -inset-4 bg-gradient-to-r from-[#FFC107] via-[#FFB300] to-[#0EA5E9] rounded-[40px] blur-xl opacity-40 animate-pulse" />
                <video 
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  className="relative w-full h-full object-cover rounded-[32px]"
                >
                  <source src="/animaçao-1.mp4" type="video/mp4" />
                </video>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Smooth color transition to About - Blue → Ciano → Green */}
      <div className="absolute -bottom-20 left-0 right-0 h-[100px] z-10 pointer-events-none" style={{ background: 'linear-gradient(180deg, rgba(14,165,233,0.5) 0%, rgba(6,182,212,0.3) 50%, rgba(0,255,65,0.15) 100%)', mixBlendMode: 'screen' }} />
    </section>
  );
}



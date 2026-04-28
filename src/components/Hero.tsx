import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Initial Scale & Fade
      gsap.fromTo(videoRef.current, 
        { scale: 1.5 },
        { scale: 1.1, duration: 2.5, ease: 'expo.out' }
      );

      // 2. Video Expand on Scroll (The Mask Reveal)
      gsap.to(maskRef.current, {
        width: '100%',
        height: '100%',
        borderRadius: '0rem',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
          pin: true,
        },
      });

      // 3. Zoom video while expanding
      gsap.to(videoRef.current, {
        scale: 1,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        }
      });

      // 4. Scroll indicator
      gsap.fromTo('.hero-scroll-btn', 
        { opacity: 0, y: 50 }, 
        { opacity: 1, y: 0, duration: 1, delay: 1, ease: 'power3.out' }
      );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative h-screen w-full bg-[#080808] flex items-center justify-center overflow-hidden">
      {/* Expanding Mask Video */}
      <div 
        ref={maskRef}
        className="relative w-[70vw] h-[60vh] rounded-[4rem] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] z-0 will-change-transform"
      >
        <video 
          ref={videoRef} 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="w-full h-full object-cover will-change-transform"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        {/* Cinematic Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/40 via-transparent to-[#080808]/40" />
      </div>

      {/* Floating UI Elements */}
      <div className="hero-scroll-btn absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-4">
        <span className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-medium">Dive In</span>
        <div className="w-[1px] h-12 bg-white/10 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-green animate-scroll-line" style={{ 
            animation: 'scrollPulse 2.5s infinite ease-in-out'
          }} />
        </div>
      </div>

      {/* Side Labels */}
      <div className="absolute left-10 top-1/2 -translate-y-1/2 vertical-text hidden lg:block opacity-20">
        <span className="t-label text-white">Vira Lata Studio — 2024</span>
      </div>
      <div className="absolute right-10 top-1/2 -translate-y-1/2 vertical-text hidden lg:block opacity-20">
        <span className="t-label text-white">Digital Experience Agency</span>
      </div>
    </section>
  );
}
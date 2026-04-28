export function About() {
  return (
    <section id="about" className="relative py-32 overflow-visible">
      {/* Smooth color transition from IntroStatement - Yellow → Blue → Green */}
      <div className="absolute -top-20 left-0 right-0 h-[100px] z-10 pointer-events-none" style={{ background: 'linear-gradient(180deg, rgba(255,193,7,0.1) 0%, rgba(14,165,233,0.3) 50%, rgba(14,165,233,0.5) 100%)', mixBlendMode: 'screen' }} />
      
      <div className="absolute inset-0 bg-gradient-to-br from-[#0EA5E9] via-[#06B6D4] to-[#00FF41]" />
      
      {/* Animated orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#0EA5E9]/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/3 w-48 h-48 bg-[#06B6D4]/20 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 right-1/4 w-40 h-40 bg-[#00FF41]/20 rounded-full blur-xl animate-pulse" style={{ animationDelay: '2s' }} />
       
      <div className="container-wide relative z-10">
        <div className="relative bg-white/10 backdrop-blur-md rounded-[64px] p-12 md:p-20 lg:p-32 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 lg:gap-32 items-center">
            
            {/* Right Side - Video Frame */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative w-full aspect-square rounded-full overflow-hidden shadow-[0_0_50px_rgba(14,165,233,0.2)] group">
                {/* Color glow */}
                <div className="absolute -inset-4 bg-gradient-to-r from-[#0EA5E9] via-[#06B6D4] to-[#00FF41] rounded-full blur-xl opacity-40" />
                <video 
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  className="relative w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000"
                >
                  <source src="/animaçao-2.mp4" type="video/mp4" />
                </video>
              </div>
            </div>

            {/* Left Side - Narrative Content */}
            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="flex items-center gap-4 mb-10">
                <span className="text-white text-xs font-bold tracking-[0.3em] uppercase">Essência Vira Lata</span>
                <div className="w-8 h-[2px] bg-white" />
              </div>
              
              <h2 className="text-white text-[12vw] md:text-[8vw] lg:text-[6vw] font-bold leading-[0.85] tracking-tight mb-12">
                NASCEMOS <br />
                <span className="text-[#22D3EE]">para</span> <br />
                <span className="text-[#22D3EE]">ROMPER</span>
              </h2>
              
              <p className="text-white/90 text-xl md:text-2xl font-medium leading-relaxed mb-16 max-w-xl">
                O "Vira Lata" não é sobre falta de raça, é sobre a <span className="text-white font-bold">mistura perfeita</span>. Somos a fusão do instinto criativo com a precisão tecnológica.
              </p>
              
              <div className="grid grid-cols-2 gap-12 border-t border-white/20 pt-12">
                <div>
                  <h4 className="text-[#FFD700] text-base font-bold uppercase tracking-widest mb-4">DNA Brasileiro</h4>
                  <p className="text-white/90 text-sm leading-relaxed">Flexibilidade e criatividade que resolvem problemas globais.</p>
                </div>
                <div>
                  <h4 className="text-[#22D3EE] text-base font-bold uppercase tracking-widest mb-4">Visão Future-Proof</h4>
                  <p className="text-white/90 text-sm leading-relaxed">Design e código pensados para escalar e perdurar.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
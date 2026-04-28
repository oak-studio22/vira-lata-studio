import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function CustomCursor() {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isHidden, setIsHidden] = useState(true);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      setIsHidden(false);
      
      // Instant inner dot
      gsap.to(innerRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: 'none'
      });

      // Lagged outer ring
      gsap.to(outerRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.4,
        ease: 'power2.out'
      });
    };

    const onMouseEnter = () => setIsHidden(false);
    const onMouseLeave = () => setIsHidden(true);

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isClickable = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') ||
        target.classList.contains('faq-toggle') ||
        target.classList.contains('group');

      setIsHovering(!!isClickable);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseenter', onMouseEnter);
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={outerRef}
        className="fixed top-0 left-0 w-10 h-10 border border-white/20 rounded-full pointer-events-none z-[9999] transition-transform duration-500 ease-out"
        style={{
          transform: `translate(-50%, -50%) scale(${isHovering ? 1.8 : 1})`,
          opacity: isHidden ? 0 : 1,
          backgroundColor: isHovering ? 'rgba(0, 156, 59, 0.1)' : 'transparent',
          borderColor: isHovering ? '#009c3b' : 'rgba(255, 255, 255, 0.2)',
          backdropFilter: isHovering ? 'blur(4px)' : 'none',
        }}
      />
      <div
        ref={innerRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-[#009c3b] rounded-full pointer-events-none z-[10000]"
        style={{
          transform: 'translate(-50%, -50%)',
          opacity: isHidden ? 0 : 1,
          boxShadow: isHovering ? '0 0 15px #009c3b' : 'none'
        }}
      />
    </>
  );
}
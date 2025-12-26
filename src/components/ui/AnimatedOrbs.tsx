import { useEffect, useRef, memo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AnimatedOrbs = memo(() => {
  const containerRef = useRef<HTMLDivElement>(null);
  const ctx = useRef<gsap.Context | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    ctx.current = gsap.context(() => {
      const orbs = container.querySelectorAll('.floating-orb');

      // Simplified floating animation with GPU acceleration
      orbs.forEach((orb, i) => {
        gsap.set(orb, { willChange: 'transform' });
        
        gsap.to(orb, {
          yPercent: 5 + i * 2,
          xPercent: 2 + i,
          duration: 6 + i,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });
      });

      // Optimized parallax with scrub
      const orbConfigs = [
        { selector: '.orb-1', y: -100, scrub: 2 },
        { selector: '.orb-2', y: -80, x: 50, scrub: 3 },
        { selector: '.orb-3', y: -120, x: -30, scrub: 2.5 },
        { selector: '.orb-4', y: -60, scrub: 1.5 },
      ];

      orbConfigs.forEach(({ selector, y, x, scrub }) => {
        gsap.to(selector, {
          y,
          x: x || 0,
          ease: 'none',
          scrollTrigger: {
            trigger: 'body',
            start: 'top top',
            end: 'bottom bottom',
            scrub,
          },
        });
      });
    }, container);

    return () => {
      ctx.current?.revert();
    };
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Primary cyan orb */}
      <div
        className="floating-orb orb-1 absolute w-[400px] h-[400px] md:w-[600px] md:h-[600px] rounded-full opacity-20 will-change-transform"
        style={{
          background: 'radial-gradient(circle, hsl(190 100% 50%) 0%, transparent 70%)',
          top: '5%',
          right: '-10%',
          filter: 'blur(120px)',
        }}
      />
      
      {/* Purple accent orb */}
      <div
        className="floating-orb orb-2 absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full opacity-15 will-change-transform"
        style={{
          background: 'radial-gradient(circle, hsl(280 100% 60%) 0%, transparent 70%)',
          top: '40%',
          left: '-5%',
          filter: 'blur(100px)',
        }}
      />
      
      {/* Secondary cyan orb */}
      <div
        className="floating-orb orb-3 absolute w-[250px] h-[250px] md:w-[400px] md:h-[400px] rounded-full opacity-15 will-change-transform"
        style={{
          background: 'radial-gradient(circle, hsl(200 100% 55%) 0%, transparent 70%)',
          bottom: '20%',
          right: '10%',
          filter: 'blur(80px)',
        }}
      />
      
      {/* Deep purple orb */}
      <div
        className="floating-orb orb-4 absolute w-[350px] h-[350px] md:w-[550px] md:h-[550px] rounded-full opacity-10 will-change-transform"
        style={{
          background: 'radial-gradient(circle, hsl(260 100% 50%) 0%, transparent 70%)',
          bottom: '-10%',
          left: '30%',
          filter: 'blur(100px)',
        }}
      />
    </div>
  );
});

AnimatedOrbs.displayName = 'AnimatedOrbs';

export default AnimatedOrbs;

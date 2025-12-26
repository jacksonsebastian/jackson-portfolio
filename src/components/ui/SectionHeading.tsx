import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  accent?: string;
  align?: 'left' | 'center';
}

const SectionHeading = ({ title, subtitle, accent, align = 'left' }: SectionHeadingProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !titleRef.current || !lineRef.current) return;

    const words = titleRef.current.querySelectorAll('.word');
    if (words.length === 0) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
        },
      });

      tl.fromTo(
        words,
        { opacity: 0, y: 60, rotateX: -45 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power4.out',
        }
      );

      tl.fromTo(
        lineRef.current,
        { scaleX: 0, opacity: 0 },
        {
          scaleX: 1,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
        },
        '-=0.4'
      );
    }, containerRef);

    return () => ctx.revert();
  }, [title]);

  const titleWords = title.split(' ');

  return (
    <div
      ref={containerRef}
      className={`mb-10 sm:mb-16 md:mb-20 ${align === 'center' ? 'text-center' : ''}`}
    >
      {accent && (
        <span className="inline-flex items-center gap-2 mb-4 sm:mb-6">
          <span className="w-5 sm:w-8 h-px gradient-primary" />
          <span className="text-primary font-medium text-xs sm:text-sm tracking-[0.15em] sm:tracking-[0.2em] uppercase">
            {accent}
          </span>
          <span className="w-5 sm:w-8 h-px gradient-primary" />
        </span>
      )}
      <h2
        ref={titleRef}
        className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-4 sm:mb-6"
        style={{ perspective: '1000px' }}
      >
        {titleWords.map((word, i) => (
          <span key={i} className="word inline-block mr-2 sm:mr-3 md:mr-4">
            {word}
          </span>
        ))}
      </h2>
      {subtitle && (
        <p className={`text-muted-foreground text-sm sm:text-base md:text-lg lg:text-xl max-w-2xl leading-relaxed ${align === 'center' ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
      <div
        ref={lineRef}
        className={`h-0.5 sm:h-1 w-14 sm:w-20 gradient-primary mt-5 sm:mt-8 origin-left rounded-full ${
          align === 'center' ? 'mx-auto' : ''
        }`}
      />
    </div>
  );
};

export default SectionHeading;

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from '@/components/ui/SectionHeading';
import { Gauge, Puzzle, Sparkles, Wrench } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const principles = [
  {
    icon: Gauge,
    title: 'Performance First',
    description: 'Optimized API response times, database query tuning, caching strategies, and frontend bundle optimization for end-to-end speed.',
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    icon: Puzzle,
    title: 'Scalable Architecture',
    description: 'Microservices design, RESTful APIs, clean separation of concerns, and patterns that handle growing traffic and complexity.',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Sparkles,
    title: 'Full-Stack Excellence',
    description: 'From robust backend services and secure authentication to polished UI with smooth animations and responsive layouts.',
    gradient: 'from-orange-500 to-red-500',
  },
  {
    icon: Wrench,
    title: 'Maintainable Code',
    description: 'Clear naming, unit and integration testing, API documentation, and code reviews that future developers will appreciate.',
    gradient: 'from-green-500 to-teal-500',
  },
];

const Approach = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !cardsRef.current) return;

    const cardsChildren = Array.from(cardsRef.current.children);
    if (cardsChildren.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsChildren,
        { opacity: 0, y: 60, rotateY: -20 },
        {
          opacity: 1,
          y: 0,
          rotateY: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="approach" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/10 to-background" />
      
      <div className="container-wide px-4 sm:px-6 relative z-10">
        <SectionHeading
          accent="Philosophy"
          title="Engineering Approach"
          subtitle="The principles that guide how I build products and solve problems."
          align="center"
        />

        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
          style={{ perspective: '1000px' }}
        >
          {principles.map((principle, index) => (
            <div
              key={principle.title}
              className="group glass-card glass-card-hover p-5 sm:p-8 rounded-2xl sm:rounded-3xl text-center"
            >
              {/* Icon */}
              <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br ${principle.gradient} flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                <principle.icon className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
              </div>

              {/* Number */}
              <div className="text-3xl sm:text-5xl font-display font-bold text-muted/10 group-hover:text-primary/20 transition-colors mb-2 sm:mb-4">
                {(index + 1).toString().padStart(2, '0')}
              </div>

              {/* Content */}
              <h3 className="font-display font-bold text-base sm:text-xl mb-2 sm:mb-4 text-foreground group-hover:gradient-text transition-all">
                {principle.title}
              </h3>
              <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Approach;

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from '@/components/ui/SectionHeading';
import { ArrowRight, Database, Globe, Server, Shield, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const SystemThinking = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const diagramRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const connectionRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !diagramRef.current || !stepsRef.current) return;

    const nodes = diagramRef.current.querySelectorAll('.diagram-node');
    const stepsChildren = Array.from(stepsRef.current.children);

    if (nodes.length === 0 || stepsChildren.length === 0) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: diagramRef.current,
          start: 'top 75%',
        },
      });

      tl.fromTo(
        nodes,
        { opacity: 0, scale: 0.5, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 0.6, stagger: 0.15, ease: 'back.out(1.7)' }
      );

      // Animate connection lines
      const paths = connectionRef.current?.querySelectorAll('path');
      paths?.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        tl.to(path, { strokeDashoffset: 0, duration: 0.5, ease: 'power2.out' }, '-=0.3');
      });

      // Animate steps
      gsap.fromTo(
        stepsChildren,
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: stepsRef.current,
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const layers = [
    { icon: Globe, label: 'Client', sub: 'React SPA', color: 'from-cyan-500 to-blue-500' },
    { icon: Zap, label: 'API Gateway', sub: 'REST/GraphQL', color: 'from-green-500 to-teal-500' },
    { icon: Shield, label: 'Auth', sub: 'JWT + RBAC', color: 'from-orange-500 to-red-500' },
    { icon: Server, label: 'Services', sub: 'Business Logic', color: 'from-purple-500 to-pink-500' },
    { icon: Database, label: 'Database', sub: 'PostgreSQL', color: 'from-indigo-500 to-purple-500' },
  ];

  const principles = [
    {
      title: 'Scalable Architecture',
      description: 'Modular design that grows with your product. Clean separation of concerns.',
    },
    {
      title: 'Performance First',
      description: 'Optimized queries, lazy loading, and efficient caching strategies.',
    },
    {
      title: 'Security by Design',
      description: 'Authentication, authorization, and data validation at every layer.',
    },
    {
      title: 'Developer Experience',
      description: 'Clean APIs, comprehensive documentation, and maintainable code.',
    },
  ];

  return (
    <section ref={sectionRef} id="system-thinking" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 mesh-gradient opacity-20" />

      <div className="container-wide px-4 sm:px-6 relative z-10">
        <SectionHeading
          accent="Architecture"
          title="System Design Thinking"
          subtitle="Beyond code: understanding data flow, scalability, and architectural decisions."
          align="center"
        />

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Interactive Diagram */}
          <div ref={diagramRef} className="relative order-2 lg:order-1">
            <div className="glass-card p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl">
              {/* Connection lines SVG */}
              <svg
                ref={connectionRef}
                className="absolute inset-0 w-full h-full pointer-events-none"
                style={{ zIndex: 0 }}
              >
                <defs>
                  <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.5" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="relative z-10 flex flex-col gap-3 sm:gap-4">
                {layers.map((layer, index) => (
                  <div
                    key={layer.label}
                    className="diagram-node group flex items-center gap-3 sm:gap-4 p-3 sm:p-5 rounded-xl sm:rounded-2xl bg-card/80 border border-border/50 hover:border-primary/50 hover:bg-card transition-all duration-300"
                  >
                    <div className={`p-2 sm:p-3 rounded-lg sm:rounded-xl bg-gradient-to-br ${layer.color} opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300`}>
                      <layer.icon className="h-4 w-4 sm:h-6 sm:w-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="font-display font-bold text-sm sm:text-base text-foreground block truncate">
                        {layer.label}
                      </span>
                      <span className="text-xs sm:text-sm text-muted-foreground truncate block">{layer.sub}</span>
                    </div>
                    {index < layers.length - 1 && (
                      <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground rotate-90 group-hover:text-primary transition-colors flex-shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Principles */}
          <div ref={stepsRef} className="space-y-4 sm:space-y-6 order-1 lg:order-2">
            {principles.map((principle, index) => (
              <div
                key={principle.title}
                className="group flex gap-3 sm:gap-5 p-3 sm:p-5 rounded-xl sm:rounded-2xl hover:bg-card/50 transition-all duration-300 cursor-default"
              >
                <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl gradient-primary flex items-center justify-center text-primary-foreground font-display font-bold text-sm sm:text-lg group-hover:scale-110 transition-transform duration-300">
                  {(index + 1).toString().padStart(2, '0')}
                </div>
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-base sm:text-xl mb-1 sm:mb-2 text-foreground group-hover:text-primary transition-colors">
                    {principle.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SystemThinking;

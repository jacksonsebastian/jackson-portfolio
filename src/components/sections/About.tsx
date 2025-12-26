import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from '@/components/ui/SectionHeading';
import { Code2, Layers, Zap, Building } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.about-text',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: textRef.current, start: 'top 85%' },
        }
      );

      gsap.fromTo('.about-card',
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: cardsRef.current, start: 'top 85%' },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const highlights = [
    {
      icon: Code2,
      title: 'Java + Spring Boot',
      description: 'Building robust REST APIs, microservices, and enterprise-grade backend systems.',
    },
    {
      icon: Layers,
      title: 'React.js Expert',
      description: 'Crafting dynamic UIs with hooks, Redux, and modern state management.',
    },
    {
      icon: Zap,
      title: 'Performance Focus',
      description: 'Optimized systems with 40-80% performance gains and clean code.',
    },
    {
      icon: Building,
      title: 'Enterprise Ready',
      description: 'Built IAM platforms, WMS, and scalable full-stack solutions.',
    },
  ];

  return (
    <section ref={sectionRef} id="about" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-card/20 to-transparent" />
      
      <div className="container-wide relative z-10">
        <SectionHeading
          accent="About"
          title="Engineer with Product Mindset"
          subtitle="I build software that solves real problems with scalable architecture and exceptional UX."
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text content */}
          <div ref={textRef} className="space-y-6">
            <p className="about-text text-lg md:text-xl text-muted-foreground leading-relaxed">
              I'm <span className="text-foreground font-semibold">Jackson</span>, a Junior Software Engineer at 
              <span className="text-primary font-medium"> CloudNow Technologies</span>, working on AKKU, an enterprise Identity & Access Management platform.
            </p>
            <p className="about-text text-lg text-muted-foreground leading-relaxed">
              My expertise spans React UIs, Java/Spring Boot backends, and optimized PostgreSQL databases. I focus on writing clean, maintainable code that scales.
            </p>
            <p className="about-text text-lg text-muted-foreground leading-relaxed">
              Previously an <span className="text-foreground font-medium">Associate Software Developer</span> at <span className="text-foreground font-medium">Fuzionest</span>, I built MERN applications including warehouse management and taxi booking platforms, achieving significant performance improvements.
            </p>

            {/* Quick stats */}
            <div className="about-text grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
              {[
                { value: '300+', label: 'DSA Problems' },
                { value: '60%', label: 'Load Time Cut' },
                { value: '10K+', label: 'Users Served' },
                { value: '99.5%', label: 'Uptime' },
              ].map((stat) => (
                <div key={stat.label} className="text-center p-4 rounded-xl bg-card/50 border border-border/30">
                  <div className="font-display text-2xl font-bold text-primary">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Highlight cards */}
          <div ref={cardsRef} className="grid sm:grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className="about-card group p-6 rounded-2xl bg-card/40 border border-border/30 backdrop-blur-sm hover:bg-card/60 hover:border-primary/30 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs text-muted-foreground">0{index + 1}</span>
                </div>
                <h3 className="font-display font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

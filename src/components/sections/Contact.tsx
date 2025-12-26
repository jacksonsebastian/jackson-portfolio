import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { FileText, Github, Linkedin, Mail, Phone, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current || !cardsRef.current || !ctaRef.current) return;

    const contentChildren = Array.from(contentRef.current.children);
    const cardsChildren = Array.from(cardsRef.current.children);

    if (contentChildren.length === 0 || cardsChildren.length === 0) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      });

      tl.fromTo(
        contentChildren,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power4.out' }
      )
        .fromTo(
          cardsChildren,
          { opacity: 0, y: 40, scale: 0.9 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.08, ease: 'back.out(1.7)' },
          '-=0.4'
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          '-=0.3'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const contactLinks = [
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/JacksonSebastian',
      username: 'JacksonSebastian',
      gradient: 'from-gray-600 to-gray-800',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/jacksonsebastian',
      username: 'jacksonsebastian',
      gradient: 'from-blue-600 to-blue-800',
    },
    {
      icon: Mail,
      label: 'Email',
      href: 'mailto:jacksons3bastian@gmail.com',
      username: 'jacksons3bastian@gmail.com',
      gradient: 'from-red-500 to-orange-500',
    },
    {
      icon: Phone,
      label: 'Phone',
      href: 'tel:+919488871425',
      username: '+91 9488871425',
      gradient: 'from-green-500 to-teal-500',
    },
  ];

  return (
    <section ref={sectionRef} id="contact" className="section-padding relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 mesh-gradient opacity-30" />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] sm:w-[600px] sm:h-[600px] md:w-[800px] md:h-[800px] rounded-full opacity-20 blur-2xl sm:blur-3xl"
        style={{ background: 'var(--gradient-primary)' }}
      />

      <div className="container-narrow px-4 sm:px-6 relative z-10">
        <div ref={contentRef} className="text-center mb-10 sm:mb-16">
          <span className="inline-flex items-center gap-2 mb-4 sm:mb-6">
            <span className="w-6 sm:w-8 h-px gradient-primary" />
            <span className="text-primary font-medium text-xs sm:text-sm tracking-[0.15em] sm:tracking-[0.2em] uppercase">
              Get in Touch
            </span>
            <span className="w-6 sm:w-8 h-px gradient-primary" />
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6">
            Let's Build Something
            <br />
            <span className="gradient-text">Together</span>
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base md:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed px-4 sm:px-0">
            Open to SDE-1/SDE-2 opportunities at product-focused companies.
            Let's discuss how I can contribute to your team.
          </p>
        </div>

        {/* Contact cards */}
        <div ref={cardsRef} className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-8 sm:mb-12">
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="group glass-card glass-card-hover p-4 sm:p-6 rounded-xl sm:rounded-2xl text-center"
            >
              <div className={`w-10 h-10 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl bg-gradient-to-br ${link.gradient} flex items-center justify-center mx-auto mb-2 sm:mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                <link.icon className="h-5 w-5 sm:h-7 sm:w-7 text-white" />
              </div>
              <span className="font-display font-bold text-sm sm:text-base text-foreground block mb-0.5 sm:mb-1 group-hover:text-primary transition-colors">
                {link.label}
              </span>
              <span className="text-muted-foreground text-[10px] sm:text-xs truncate block max-w-full">
                {link.username}
              </span>
              <ArrowUpRight className="h-3 w-3 sm:h-4 sm:w-4 mx-auto mt-2 sm:mt-3 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
            </a>
          ))}
        </div>

        {/* Resume CTA */}
        <div ref={ctaRef} className="text-center">
          <Button
            size="lg"
            className="group relative overflow-hidden gradient-primary text-primary-foreground font-semibold px-8 sm:px-12 py-5 sm:py-7 text-base sm:text-lg rounded-xl sm:rounded-2xl glow-accent"
            asChild
          >
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              <span className="relative z-10 flex items-center">
                <FileText className="mr-2 sm:mr-3 h-4 w-4 sm:h-5 sm:w-5 group-hover:rotate-12 transition-transform duration-300" />
                Download Resume
              </span>
              <div className="absolute inset-0 bg-foreground/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Contact;

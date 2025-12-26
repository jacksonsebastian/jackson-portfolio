import { useState, useEffect } from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

const roles = [
  'Software Engineer',
  'Full-Stack Engineer',
  'Frontend Engineer',
  'Backend Engineer',
];

const useTypewriter = (words: string[], typingSpeed = 100, deletingSpeed = 50, pauseTime = 2000) => {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(currentWord.substring(0, text.length + 1));
        if (text === currentWord) {
          setTimeout(() => setIsDeleting(true), pauseTime);
        }
      } else {
        setText(currentWord.substring(0, text.length - 1));
        if (text === '') {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timeout);
  }, [text, wordIndex, isDeleting, words, typingSpeed, deletingSpeed, pauseTime]);

  return text;
};

const Hero = () => {
  const typedRole = useTypewriter(roles, 80, 40, 1800);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-24 sm:pt-0">
      {/* Background orbs - smaller on mobile */}
      <div className="absolute top-[15%] right-[5%] w-[150px] h-[150px] sm:w-[300px] sm:h-[300px] md:w-[400px] md:h-[400px] rounded-full blur-[60px] sm:blur-[80px] md:blur-[100px] opacity-30 sm:opacity-40 pointer-events-none animate-float"
        style={{ background: 'linear-gradient(135deg, hsl(190 100% 50%) 0%, hsl(220 100% 60%) 100%)' }}
      />
      <div className="absolute bottom-[10%] left-[0%] w-[100px] h-[100px] sm:w-[250px] sm:h-[250px] md:w-[350px] md:h-[350px] rounded-full blur-[40px] sm:blur-[60px] md:blur-[80px] opacity-20 sm:opacity-30 pointer-events-none animate-float"
        style={{ background: 'linear-gradient(135deg, hsl(280 100% 60%) 0%, hsl(320 100% 50%) 100%)', animationDelay: '2s' }}
      />

      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
          linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
        backgroundSize: '40px 40px'
      }} />

      <div className="container mx-auto px-6 sm:px-6 md:px-12 lg:px-20 relative z-10 py-12 sm:py-28 md:py-32">
        <div className="max-w-5xl lg:max-w-6xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6 sm:mb-8 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
            </span>
            <span className="text-sm sm:text-sm font-medium text-primary">Available for opportunities</span>
          </div>

          {/* Name */}
          <h1 className="font-display text-[2.75rem] leading-[1.1] sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold sm:leading-[1.1] tracking-tight mb-4 sm:mb-6 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <span className="text-foreground">Hi, I'm Jackson</span>
            <br />
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] bg-clip-text text-transparent animate-[gradient-shift_4s_ease-in-out_infinite]">
              Sebastian
            </span>
          </h1>

          {/* Typewriter Role */}
          <div className="flex items-center mb-6 sm:mb-6 animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center px-4 py-2.5 rounded-xl bg-card/60 border border-border/50 font-semibold text-foreground text-base sm:text-sm md:text-base w-fit min-w-[200px] sm:min-w-[200px] md:min-w-[260px] h-[44px] sm:h-[42px]">
              <span className="min-w-[1ch]">{typedRole || '\u00A0'}</span>
              <span className="inline-block w-[2px] h-[1em] bg-primary ml-1 animate-pulse" />
            </div>
          </div>

          {/* Description */}
          <p className="text-base leading-relaxed sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mb-8 sm:mb-8 animate-fade-up" style={{ animationDelay: '0.4s' }}>
            Passionate about <span className="text-foreground font-medium">Data Structures & Algorithms</span>, 
            building <span className="text-primary font-medium">scalable distributed systems</span>, 
            and crafting <span className="text-foreground font-medium">high-performance applications</span> with clean, maintainable code.
          </p>

          {/* CTAs - Stack on mobile, row on larger screens */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-10 sm:mb-10 animate-fade-up" style={{ animationDelay: '0.5s' }}>
            <Button
              size="lg"
              onClick={scrollToProjects}
              className="group bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold px-6 py-6 sm:py-5 rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-shadow text-base sm:text-base w-full sm:w-auto"
            >
              View My Work
              <ArrowRight className="ml-2 w-4 h-4 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="font-semibold px-6 py-6 sm:py-5 border-border/50 bg-card/30 backdrop-blur-sm hover:bg-card hover:border-primary/50 rounded-xl text-base sm:text-base w-full sm:w-auto"
              asChild
            >
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                <Download className="mr-2 h-4 w-4 sm:h-4 sm:w-4" />
                Download Resume
              </a>
            </Button>
          </div>

          {/* Stats - 2x2 grid on mobile */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 md:gap-10 mb-10 sm:mb-10 animate-fade-up" style={{ animationDelay: '0.6s' }}>
            {[
              { value: '2.5+', label: 'Years Experience' },
              { value: '10+', label: 'Projects Built' },
              { value: '300+', label: 'LeetCode Solved' },
              { value: '4 kyu', label: 'Codewars Rank' },
            ].map((stat, i) => (
              <div key={i} className="text-center sm:text-left p-4 sm:p-0 rounded-xl sm:rounded-none bg-card/30 sm:bg-transparent border border-border/30 sm:border-0">
                <div className="text-2xl sm:text-2xl md:text-3xl font-display font-bold text-foreground">{stat.value}</div>
                <div className="text-xs sm:text-xs md:text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Social links */}
          <div className="flex items-center justify-center sm:justify-start gap-3 sm:gap-3 animate-fade-up" style={{ animationDelay: '0.7s' }}>
            {[
              { icon: Github, href: 'https://github.com/JacksonSebastian', label: 'GitHub' },
              { icon: Linkedin, href: 'https://linkedin.com/in/jacksonsebastian', label: 'LinkedIn' },
              { icon: Mail, href: 'mailto:jacksons3bastian@gmail.com', label: 'Email' },
            ].map(({ icon: Icon, href, label }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-3 sm:p-3 rounded-xl border border-border/50 bg-card/30 hover:bg-card hover:border-primary/50 hover:text-primary transition-all"
              >
                <Icon className="w-5 h-5 sm:w-5 sm:h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator - hide on mobile */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-1 animate-bounce hidden sm:flex">
        <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
        <span className="text-[10px] sm:text-xs uppercase tracking-widest text-muted-foreground">Scroll</span>
      </div>
    </section>
  );
};

export default Hero;

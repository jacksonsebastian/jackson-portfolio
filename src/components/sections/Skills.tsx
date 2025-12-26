import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from '@/components/ui/SectionHeading';
import { 
  SiReact, SiTypescript, SiJavascript, SiTailwindcss, SiNextdotjs,
  SiRedux, SiNodedotjs, SiExpress, SiSpringboot, SiPostgresql, 
  SiMongodb, SiMui, SiBootstrap, SiGit, SiGithub,
  SiPostman, SiSwagger, SiVite, SiGreensock
} from 'react-icons/si';
import { FaJava, FaGoogle, FaDatabase, FaServer } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

interface Skill {
  name: string;
  icon: React.ElementType;
  color: string;
}

interface SkillCategory {
  title: string;
  gradient: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    gradient: 'from-cyan-500 to-blue-500',
    skills: [
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#ffffff' },
      { name: 'Tailwind', icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'Redux', icon: SiRedux, color: '#764ABC' },
    ],
  },
  {
    title: 'Backend',
    gradient: 'from-orange-500 to-red-500',
    skills: [
      { name: 'Java', icon: FaJava, color: '#ED8B00' },
      { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F' },
      { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
      { name: 'Express', icon: SiExpress, color: '#ffffff' },
      { name: 'REST APIs', icon: FaServer, color: '#FF6B6B' },
    ],
  },
  {
    title: 'Database',
    gradient: 'from-green-500 to-emerald-500',
    skills: [
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'SQL', icon: FaDatabase, color: '#00758F' },
    ],
  },
  {
    title: 'Tools & Others',
    gradient: 'from-purple-500 to-pink-500',
    skills: [
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: '#ffffff' },
      { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
    ],
  },
  {
    title: 'UI Libraries',
    gradient: 'from-indigo-500 to-violet-500',
    skills: [
      { name: 'MUI', icon: SiMui, color: '#007FFF' },
      { name: 'Bootstrap', icon: SiBootstrap, color: '#7952B3' },
      { name: 'GSAP', icon: SiGreensock, color: '#88CE02' },
    ],
  },
  {
    title: 'Dev Tools',
    gradient: 'from-amber-500 to-yellow-500',
    skills: [
      { name: 'Vite', icon: SiVite, color: '#646CFF' },
      { name: 'Swagger', icon: SiSwagger, color: '#85EA2D' },
      { name: 'Google Maps', icon: FaGoogle, color: '#4285F4' },
    ],
  },
];

const SkillIcon = ({ skill }: { skill: Skill }) => {
  return (
    <div
      data-skill-item
      className="group/skill relative flex flex-col items-center gap-1.5 sm:gap-2 p-2 sm:p-4 rounded-lg sm:rounded-xl bg-card/30 border border-border/20 backdrop-blur-sm transition-all duration-300 cursor-pointer will-change-transform hover:bg-card/60 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10"
    >
      <div
        className="p-2 sm:p-3 rounded-lg sm:rounded-xl bg-background/50 border border-border/30 transition-transform duration-300 group-hover/skill:scale-110 group-hover/skill:rotate-6"
        style={{ boxShadow: `0 0 20px ${skill.color}20` }}
      >
        <skill.icon
          size={20}
          className="sm:w-7 sm:h-7 transition-all duration-300 group-hover/skill:drop-shadow-lg"
          style={{ color: skill.color }}
        />
      </div>
      <span className="text-[10px] sm:text-xs font-medium text-muted-foreground transition-colors duration-300 group-hover/skill:text-foreground text-center leading-tight">
        {skill.name}
      </span>

      {/* Glow effect on hover */}
      <div
        className="absolute inset-0 rounded-lg sm:rounded-xl opacity-0 transition-opacity duration-300 pointer-events-none group-hover/skill:opacity-100"
        style={{
          background: `radial-gradient(circle at center, ${skill.color}10 0%, transparent 70%)`,
        }}
      />
    </div>
  );
};

const CategoryCard = ({ category, categoryIndex }: { category: SkillCategory; categoryIndex: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const underlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const skillItems = Array.from(el.querySelectorAll<HTMLElement>('[data-skill-item]'));

      gsap.set([titleRef.current, underlineRef.current], { opacity: 0, y: 10 });
      gsap.set(underlineRef.current, { scaleX: 0, transformOrigin: 'left center' });
      gsap.set(skillItems, { opacity: 0, y: 18, scale: 0.85, rotation: -6 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
        },
      });

      tl.fromTo(
        el,
        { opacity: 0, y: 60, rotationX: 10, transformPerspective: 1000 },
        { opacity: 1, y: 0, rotationX: 0, duration: 0.9, ease: 'power3.out', delay: categoryIndex * 0.08 }
      )
        .to(titleRef.current, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, '-=0.55')
        .to(underlineRef.current, { opacity: 1, y: 0, scaleX: 1, duration: 0.5, ease: 'power2.out' }, '-=0.45')
        .to(
          skillItems,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotation: 0,
            duration: 0.55,
            ease: 'back.out(1.8)',
            stagger: 0.06,
          },
          '-=0.25'
        );
    }, cardRef);

    return () => ctx.revert();
  }, [categoryIndex]);

  return (
    <div
      ref={cardRef}
      className="group/card relative overflow-hidden p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-card/40 border border-border/30 backdrop-blur-sm transition-all duration-500 hover:bg-card/60 hover:border-primary/20"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Shine sweep on hover */}
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100">
        <div className="absolute -inset-y-10 -left-1/2 w-1/2 skew-x-12 bg-gradient-to-r from-transparent via-primary/10 to-transparent translate-x-[-120%] transition-transform duration-700 group-hover/card:translate-x-[240%]" />
      </div>

      {/* Category Header */}
      <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
        <div
          data-category-badge
          className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br ${category.gradient} flex items-center justify-center shadow-lg transition-transform duration-300 group-hover/card:scale-110 group-hover/card:rotate-3`}
        >
          <span className="text-base sm:text-xl font-bold text-white">{category.skills.length}</span>
        </div>
        <div>
          <h3
            ref={titleRef}
            className={`font-display font-bold text-base sm:text-xl bg-gradient-to-r ${category.gradient} bg-clip-text text-transparent`}
          >
            {category.title}
          </h3>
          <div
            ref={underlineRef}
            className={`mt-0.5 sm:mt-1 h-0.5 sm:h-1 w-14 sm:w-20 rounded-full bg-gradient-to-r ${category.gradient}`}
          />
        </div>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {category.skills.map((skill) => (
          <SkillIcon key={skill.name} skill={skill} />
        ))}
      </div>
    </div>
  );
};

const Skills = () => {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section ref={sectionRef} id="skills" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 mesh-gradient opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[600px] md:h-[600px] rounded-full opacity-20 blur-[80px] md:blur-[120px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, hsl(var(--primary) / 0.3) 0%, transparent 70%)' }}
      />
      
      {/* Animated particles - hide on mobile */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none hidden sm:block">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-primary/20 animate-pulse"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-20 relative z-10">
        <SectionHeading
          accent="Tech Stack"
          title="Skills & Technologies"
          subtitle="The tools and technologies I use to bring ideas to life."
        />

        {/* Skills by Category */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {skillCategories.map((category, index) => (
            <CategoryCard key={category.title} category={category} categoryIndex={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

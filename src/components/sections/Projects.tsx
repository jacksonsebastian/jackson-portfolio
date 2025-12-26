import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/button';
import { ArrowUpRight, Github } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  techStack: string[];
  impact: string;
  color: string;
  github?: string;
}

const projects: Project[] = [
  {
    id: 'akku',
    title: 'AKKU IAM Platform',
    subtitle: 'Enterprise Identity Management',
    description: 'Built scalable IAM serving 100+ enterprise users with SSO, MFA, and automated provisioning. Architected microservices handling 5000+ daily auth requests with sub-100ms latency.',
    techStack: ['React', 'Java', 'Spring Boot', 'SQL', 'JWT'],
    impact: 'Cut auth latency by 65%, achieved 99.9% uptime SLA',
    color: 'hsl(190 100% 50%)',
    github: 'https://github.com/JacksonSebastian',
  },
  {
    id: 'warehouse',
    title: 'Warehouse Management',
    subtitle: 'Real-time Inventory System',
    description: 'Engineered real-time inventory system processing 10K+ SKUs with live barcode scanning. Implemented event-driven architecture reducing stock discrepancies by 85%.',
    techStack: ['React', 'MUI', 'Node.js', 'MongoDB', 'Mocha'],
    impact: 'Reduced operational costs by $120K annually',
    color: 'hsl(160 100% 40%)',
    github: 'https://github.com/JacksonSebastian',
  },
  {
    id: 'taxi',
    title: 'Taxi Booking Platform',
    subtitle: 'Fleet Management System',
    description: 'Developed high-throughput booking platform handling 5K+ concurrent users. Optimized geospatial queries achieving 3x faster driver matching with real-time GPS tracking.',
    techStack: ['React', 'Node.js', 'MongoDB', 'Google Maps'],
    impact: 'Boosted booking completion rate by 40%',
    color: 'hsl(25 100% 50%)',
    github: 'https://github.com/JacksonSebastian',
  },
  {
    id: 'travel',
    title: 'RSL Lifestyle',
    subtitle: 'Travel & Tourism Platform',
    description: 'Architected unified booking engine aggregating 15+ vendor APIs with intelligent caching. Built fault-tolerant system with circuit breakers handling 50K+ monthly transactions.',
    techStack: ['React', 'Next.js', 'Node.js', 'MongoDB'],
    impact: 'Increased conversion rate by 35%, reduced API costs by 60%',
    color: 'hsl(280 100% 60%)',
    github: 'https://github.com/JacksonSebastian',
  },
];

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(cardRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1, y: 0,
          duration: 0.7,
          delay: index * 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: cardRef.current, start: 'top 85%' },
        }
      );
    }, cardRef);
    return () => ctx.revert();
  }, [index]);

  return (
    <div
      ref={cardRef}
      className="group relative rounded-xl sm:rounded-2xl overflow-hidden bg-card/40 border border-border/30 backdrop-blur-sm hover:border-primary/30 transition-all duration-300"
    >
      {/* Accent bar */}
      <div className="h-1 w-full" style={{ background: project.color }} />
      
      <div className="p-4 sm:p-6 md:p-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-3 sm:mb-4 gap-2">
          <div className="min-w-0 flex-1">
            <span className="text-[10px] sm:text-xs font-medium px-2 py-0.5 sm:py-1 rounded-md bg-muted/50 text-muted-foreground mb-2 sm:mb-3 inline-block">
              {project.subtitle}
            </span>
            <h3 className="font-display font-bold text-lg sm:text-xl md:text-2xl text-foreground group-hover:text-primary transition-colors">
              {project.title}
            </h3>
          </div>
          <span className="text-2xl sm:text-4xl font-display font-bold text-muted/20 group-hover:text-primary/20 transition-colors flex-shrink-0">
            0{index + 1}
          </span>
        </div>

        {/* Description */}
        <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-5 leading-relaxed">
          {project.description}
        </p>

        {/* Impact */}
        <div className="mb-4 sm:mb-5 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg bg-primary/5 border border-primary/10">
          <span className="text-xs sm:text-sm text-primary font-medium">Impact: </span>
          <span className="text-xs sm:text-sm text-foreground">{project.impact}</span>
        </div>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-6">
          {project.techStack.map((tech) => (
            <span key={tech} className="px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium rounded-md bg-muted/50 text-muted-foreground">
              {tech}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-2 sm:gap-3">
          {project.github && (
            <Button variant="outline" size="sm" className="flex-1 rounded-lg border-border/50 hover:border-primary/50 text-xs sm:text-sm py-2 sm:py-2.5" asChild>
              <a href={project.github} target="_blank" rel="noopener noreferrer">
                <Github className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" /> GitHub
              </a>
            </Button>
          )}
          <Button size="sm" className="flex-1 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground text-xs sm:text-sm py-2 sm:py-2.5" asChild>
            <a href={project.github} target="_blank" rel="noopener noreferrer">
              Details <ArrowUpRight className="h-3 w-3 sm:h-4 sm:w-4 ml-1 sm:ml-2" />
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section ref={sectionRef} id="projects" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 mesh-gradient opacity-20" />
      
      <div className="container-wide px-4 sm:px-6 relative z-10">
        <SectionHeading
          accent="Work"
          title="Featured Projects"
          subtitle="Production applications demonstrating full-stack capabilities and system thinking."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

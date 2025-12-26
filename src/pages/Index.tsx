import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import SystemThinking from '@/components/sections/SystemThinking';
import Approach from '@/components/sections/Approach';
import Contact from '@/components/sections/Contact';
import FloatingParticles from '@/components/ui/FloatingParticles';
import AnimatedOrbs from '@/components/ui/AnimatedOrbs';
import ScrollProgress from '@/components/ui/ScrollProgress';
import CustomCursor from '@/components/ui/CustomCursor';
import useSmoothScroll from '@/hooks/useSmoothScroll';

gsap.registerPlugin(ScrollTrigger);

const Index = () => {
  // Enable butter-smooth scrolling
  useSmoothScroll();

  useEffect(() => {
    // Refresh ScrollTrigger after mount with delay for Lenis
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div className="min-h-screen bg-background relative">
      {/* Global visual effects */}
      <CustomCursor />
      <ScrollProgress />
      <FloatingParticles />
      <AnimatedOrbs />
      
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <SystemThinking />
        <Approach />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;

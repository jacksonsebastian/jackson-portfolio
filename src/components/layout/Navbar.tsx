import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    gsap.fromTo(navRef.current, { y: -100, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, delay: 2.5, ease: 'power3.out' });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav ref={navRef} className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'glass-card py-4' : 'py-6'}`}>
      <div className="container-wide flex items-center justify-between">
        <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="font-display font-bold text-2xl text-foreground hover:text-primary transition-colors">
          Jackson<span className="text-primary">.</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button key={link.label} onClick={() => handleNavClick(link.href)} className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium link-underline">
              {link.label}
            </button>
          ))}
          <Button size="sm" className="gradient-primary text-primary-foreground font-semibold rounded-xl px-6" asChild>
            <a href="/resume.pdf" target="_blank">Resume</a>
          </Button>
        </div>
        <button className="md:hidden p-2 text-foreground" onClick={() => setIsMobileOpen(!isMobileOpen)}>
          {isMobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {isMobileOpen && (
        <div className="md:hidden glass-card mt-2 mx-4 rounded-2xl p-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <button key={link.label} onClick={() => handleNavClick(link.href)} className="text-foreground py-2 text-left font-medium">{link.label}</button>
          ))}
          <Button className="gradient-primary text-primary-foreground w-full rounded-xl" asChild>
            <a href="/resume.pdf" target="_blank">Download Resume</a>
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

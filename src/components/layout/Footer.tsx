import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => (
  <footer className="py-10 border-t border-border/50">
    <div className="container-wide flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="text-muted-foreground text-sm">© {new Date().getFullYear()} Jackson S. All rights reserved.</p>
      <div className="flex items-center gap-5">
        {[{ icon: Github, href: 'https://github.com/JacksonSebastian' }, { icon: Linkedin, href: 'https://linkedin.com/in/jacksonsebastian' }, { icon: Mail, href: 'mailto:jacksons3bastian@gmail.com' }].map(({ icon: Icon, href }) => (
          <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors"><Icon className="h-5 w-5" /></a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;

import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <a href="#" className="font-mono text-xl font-bold text-primary">
            {'<'}Rayhan{' />'}
          </a>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6">
            <a href="#about" className="text-muted-foreground hover:text-primary transition-colors font-mono text-sm">
              About
            </a>
            <a href="#skills" className="text-muted-foreground hover:text-primary transition-colors font-mono text-sm">
              Skills
            </a>
            <a href="#projects" className="text-muted-foreground hover:text-primary transition-colors font-mono text-sm">
              Projects
            </a>
            <a href="#contact" className="text-muted-foreground hover:text-primary transition-colors font-mono text-sm">
              Contact
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/rayhan-w"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Github size={20} />
            </a>
            <a
              href="https://linkedin.com/in/rayhan-haidar"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:rayhan.kpkp@gmail.com"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-muted-foreground font-mono text-sm flex items-center justify-center gap-2">
            Built with <Heart className="text-primary" size={16} /> by Rayhan © {currentYear}
          </p>
          <p className="text-muted-foreground/50 font-mono text-xs mt-2">
            {'// All rights reserved'}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

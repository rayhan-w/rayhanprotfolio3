import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Download, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import profilePhoto from '@/assets/profile-photo.jpeg';

const roles = ['Developer', 'Instructor', 'Tech Enthusiast'];

const HeroSection = () => {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = roles[currentRole];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < currentWord.length) {
            setDisplayText(currentWord.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1));
          } else {
            setIsDeleting(false);
            setCurrentRole((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRole]);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Background Grid Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(hsl(var(--border))_1px,transparent_1px),linear-gradient(90deg,hsl(var(--border))_1px,transparent_1px)] bg-[size:50px_50px] opacity-20" />
      
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Profile Photo */}
          <div className="mb-8">
            <div className="relative inline-block">
              <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-primary glow mx-auto">
                <img 
                  src={profilePhoto} 
                  alt="Md. Rayhan Haidar" 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Status indicator */}
              <div className="absolute bottom-2 right-2 w-6 h-6 bg-primary rounded-full border-4 border-background animate-pulse" />
            </div>
          </div>

          {/* Terminal Prompt */}
          <div className="inline-block mb-6 px-4 py-2 bg-card border border-border rounded-lg font-mono text-sm text-muted-foreground">
            <span className="text-primary">$</span> whoami
          </div>

          {/* Name */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 font-mono">
            <span className="text-foreground">Md. </span>
            <span className="text-gradient">Rayhan Haidar</span>
          </h1>

          {/* Typing Animation */}
          <div className="text-xl md:text-2xl lg:text-3xl font-mono mb-8 h-12">
            <span className="text-muted-foreground">I'm a </span>
            <span className="text-primary typing-cursor">{displayText}</span>
          </div>

          {/* Description */}
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Computer Science student at BAUST, passionate about building web applications 
            and teaching programming to inspire the next generation of developers.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="font-mono glow-hover" asChild>
              <a href="#projects">
                View Projects
              </a>
            </Button>
            <Button size="lg" variant="outline" className="font-mono" asChild>
              <a href="#contact">
                <Mail className="mr-2" size={18} />
                Contact Me
              </a>
            </Button>
            <Button size="lg" variant="secondary" className="font-mono" asChild>
              <a href="/cv.pdf" download>
                <Download className="mr-2" size={18} />
                Download CV
              </a>
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-6">
            <a
              href="https://github.com/rayhan-w"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-card border border-border rounded-lg hover:border-primary hover:text-primary transition-all glow-hover"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com/in/rayhan-haidar"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-card border border-border rounded-lg hover:border-primary hover:text-primary transition-all glow-hover"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:rayhan.kpkp@gmail.com"
              className="p-3 bg-card border border-border rounded-lg hover:border-primary hover:text-primary transition-all glow-hover"
            >
              <Mail size={24} />
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">
            <ChevronDown size={32} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

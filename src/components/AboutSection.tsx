import { Terminal, Code, Users, Globe } from 'lucide-react';

const AboutSection = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-card border border-border rounded-lg font-mono text-sm text-primary mb-4">
            <span className="text-muted-foreground">{'// '}</span>about_me
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-mono">
            Who Am <span className="text-gradient">I?</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Terminal Style Info */}
          <div className="terminal-border p-6">
            <div className="flex items-center gap-2 mb-4 pb-4 border-b border-border">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-2 text-muted-foreground font-mono text-sm">about.sh</span>
            </div>
            <div className="font-mono text-sm space-y-3">
              <p>
                <span className="text-primary">$</span> <span className="text-muted-foreground">cat</span> intro.txt
              </p>
              <p className="text-foreground pl-4">
                Hello! I'm Rayhan, a passionate Computer Science student at Bangladesh Army University of Science and Technology (BAUST).
              </p>
              <p className="mt-4">
                <span className="text-primary">$</span> <span className="text-muted-foreground">echo</span> $PASSION
              </p>
              <p className="text-foreground pl-4">
                I love building web applications and teaching programming. Currently working as a Programming Instructor at IT Foundation, helping students learn C++ and web development.
              </p>
              <p className="mt-4">
                <span className="text-primary">$</span> <span className="text-muted-foreground">echo</span> $LANGUAGES
              </p>
              <p className="text-accent pl-4">
                English • Bangla • Hindi
              </p>
            </div>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="terminal-border p-6 hover:border-primary transition-colors glow-hover">
              <Terminal className="text-primary mb-4" size={32} />
              <h3 className="font-mono font-bold mb-2">Developer</h3>
              <p className="text-muted-foreground text-sm">
                Building full-stack web applications with modern technologies
              </p>
            </div>
            <div className="terminal-border p-6 hover:border-primary transition-colors glow-hover">
              <Users className="text-accent mb-4" size={32} />
              <h3 className="font-mono font-bold mb-2">Instructor</h3>
              <p className="text-muted-foreground text-sm">
                Teaching programming to students at IT Foundation
              </p>
            </div>
            <div className="terminal-border p-6 hover:border-primary transition-colors glow-hover">
              <Code className="text-primary mb-4" size={32} />
              <h3 className="font-mono font-bold mb-2">Problem Solver</h3>
              <p className="text-muted-foreground text-sm">
                Enjoying algorithmic challenges and competitive programming
              </p>
            </div>
            <div className="terminal-border p-6 hover:border-primary transition-colors glow-hover">
              <Globe className="text-accent mb-4" size={32} />
              <h3 className="font-mono font-bold mb-2">Leader</h3>
              <p className="text-muted-foreground text-sm">
                Marketing Manager at BAUST Computer Club
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

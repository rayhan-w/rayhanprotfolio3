import { ExternalLink, Github, Coffee, Search, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const projects = [
  {
    title: 'BAUST Tea Bar',
    description: 'A comprehensive tea stall ordering and management system with user and admin authentication, payment tracking, member management, and real-time dashboard analytics.',
    icon: Coffee,
    tech: ['PHP', 'MySQL', 'JavaScript', 'HTML/CSS', 'Bootstrap'],
    liveUrl: 'https://baust-tea-bar-web-app.vercel.app/',
    githubUrl: 'https://github.com/rayhan-w',
    features: ['User/Admin Login', 'Payment Tracking', 'Member Management', 'Dashboard Analytics'],
    color: 'primary',
  },
  {
    title: 'Research Essentials',
    description: 'A research platform and tools website designed to help researchers access essential resources, tools, and information for their academic and professional work.',
    icon: Search,
    tech: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
    liveUrl: 'https://reserchessentials.vercel.app/',
    githubUrl: 'https://github.com/rayhan-w',
    features: ['Research Tools', 'Resource Library', 'User-friendly Interface', 'Mobile Responsive'],
    color: 'accent',
  },
  {
    title: 'Bhumibazar',
    description: 'A real estate management platform for buying, selling, and renting properties. Features property listings, advanced search filters, user registration, and an admin dashboard for property management.',
    icon: Building2,
    tech: ['PHP', 'MySQL', 'JavaScript', 'HTML/CSS', 'Bootstrap'],
    liveUrl: '#',
    githubUrl: 'https://github.com/rayhan-w',
    features: ['Property Listings', 'Search & Filter', 'User Registration', 'Admin Dashboard'],
    color: 'primary',
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-card border border-border rounded-lg font-mono text-sm text-primary mb-4">
            <span className="text-muted-foreground">{'// '}</span>featured_projects
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-mono">
            My <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Here are some of the projects I've worked on. Each project showcases different skills and technologies.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="terminal-border p-6 hover:border-primary transition-all duration-300 glow-hover group"
            >
              {/* Terminal Header */}
              <div className="flex items-center gap-2 mb-4 pb-4 border-b border-border">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-2 text-muted-foreground font-mono text-sm">
                  project_{index + 1}.md
                </span>
              </div>

              {/* Project Icon */}
              <div className={`w-14 h-14 rounded-lg bg-${project.color}/10 border border-${project.color}/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <project.icon className={`text-${project.color}`} size={28} />
              </div>

              {/* Project Title */}
              <h3 className="text-xl font-bold font-mono mb-3 text-foreground">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                {project.description}
              </p>

              {/* Features */}
              <div className="mb-4">
                <p className="font-mono text-xs text-muted-foreground mb-2">{'// features'}</p>
                <div className="flex flex-wrap gap-1">
                  {project.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-xs px-2 py-1 bg-secondary rounded text-muted-foreground"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div className="mb-6">
                <p className="font-mono text-xs text-muted-foreground mb-2">{'// tech_stack'}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className={`text-xs px-2 py-1 bg-${project.color}/10 border border-${project.color}/30 rounded text-${project.color} font-mono`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button size="sm" className="flex-1 font-mono" asChild>
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={16} className="mr-2" />
                    Live Demo
                  </a>
                </Button>
                <Button size="sm" variant="outline" className="font-mono" asChild>
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github size={16} />
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="font-mono" asChild>
            <a href="https://github.com/rayhan-w" target="_blank" rel="noopener noreferrer">
              <Github size={20} className="mr-2" />
              View More on GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

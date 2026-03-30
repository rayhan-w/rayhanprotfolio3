import { Briefcase, GraduationCap, Calendar } from 'lucide-react';

const experiences = [
  {
    title: 'Programming Instructor',
    organization: 'IT Foundation',
    period: '2022 - 2024',
    description: 'Teaching C++, web development, and programming fundamentals to students. Developing curriculum and creating engaging learning materials.',
    type: 'work',
    skills: ['C++', 'Web Development', 'Teaching', 'Curriculum Development'],
  },
  {
    title: 'Marketing Manager',
    organization: 'BAUST Computer Club',
    period: '2023 - 2025',
    description: 'Leading marketing initiatives, organizing tech events, workshops, and programming contests. Managing club social media and outreach.',
    type: 'work',
    skills: ['Leadership', 'Event Management', 'Marketing', 'Team Coordination'],
  },
  {
    title: 'Mathematics Teacher',
    organization: 'Digital Math Care / Math Zone',
    period: '2020 - 2024',
    description: 'Teaching mathematics to students of various levels. Creating digital learning content and conducting online tutoring sessions.',
    type: 'work',
    skills: ['Mathematics', 'Online Teaching', 'Content Creation', 'Student Mentoring'],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-20 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(hsl(var(--accent)/0.1)_1px,transparent_1px)] bg-[size:20px_20px] opacity-50" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-card border border-border rounded-lg font-mono text-sm text-primary mb-4">
            <span className="text-muted-foreground">{'// '}</span>work_experience
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-mono">
            My <span className="text-gradient">Experience</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-border hidden md:block" />

            {experiences.map((exp, index) => (
              <div key={index} className="relative mb-8 last:mb-0">
                <div className="flex gap-6">
                  {/* Timeline Dot */}
                  <div className="hidden md:flex flex-shrink-0 w-16 justify-center">
                    <div className="w-4 h-4 rounded-full bg-primary border-4 border-background z-10" />
                  </div>

                  {/* Content Card */}
                  <div className="flex-1 terminal-border p-6 hover:border-primary transition-colors glow-hover">
                    {/* Terminal Header */}
                    <div className="flex items-center gap-2 mb-4 pb-4 border-b border-border">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                      <span className="ml-2 text-muted-foreground font-mono text-sm">
                        experience_{index + 1}.json
                      </span>
                    </div>

                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Briefcase className="text-primary" size={18} />
                          <h3 className="text-lg font-bold font-mono">{exp.title}</h3>
                        </div>
                        <p className="text-accent font-mono text-sm">{exp.organization}</p>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground font-mono text-sm">
                        <Calendar size={16} />
                        {exp.period}
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4">{exp.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-primary/10 border border-primary/30 rounded-full text-xs font-mono text-primary"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;

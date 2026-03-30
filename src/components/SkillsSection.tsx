const technicalSkills = [
  { name: 'PHP', level: 85, color: 'primary' },
  { name: 'MySQL', level: 80, color: 'accent' },
  { name: 'JavaScript', level: 75, color: 'primary' },
  { name: 'HTML/CSS', level: 90, color: 'accent' },
  { name: 'C++', level: 80, color: 'primary' },
  { name: 'Scratch', level: 95, color: 'accent' },
];

const softSkills = [
  'Leadership',
  'Communication',
  'Project Management',
  'Teaching',
  'Team Collaboration',
  'Problem Solving',
];

const tools = [
  'VS Code',
  'Git & GitHub',
  'XAMPP',
  'Figma',
  'MySQL Workbench',
  'Postman',
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(hsl(var(--primary)/0.1)_1px,transparent_1px)] bg-[size:20px_20px] opacity-50" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-card border border-border rounded-lg font-mono text-sm text-primary mb-4">
            <span className="text-muted-foreground">{'// '}</span>my_skills
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-mono">
            Tech <span className="text-gradient">Stack</span>
          </h2>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">
          {/* Technical Skills */}
          <div className="lg:col-span-2 terminal-border p-6">
            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-border">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-2 text-muted-foreground font-mono text-sm">technical_skills.json</span>
            </div>
            
            <div className="font-mono text-sm mb-4">
              <span className="text-muted-foreground">{'{'}</span>
            </div>
            
            <div className="space-y-6 pl-4">
              {technicalSkills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="font-mono">
                      <span className="text-accent">"</span>
                      {skill.name}
                      <span className="text-accent">"</span>
                      <span className="text-muted-foreground">:</span>
                    </span>
                    <span className="text-primary font-mono">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-${skill.color} rounded-full transition-all duration-1000`}
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            
            <div className="font-mono text-sm mt-4">
              <span className="text-muted-foreground">{'}'}</span>
            </div>
          </div>

          {/* Soft Skills & Tools */}
          <div className="space-y-8">
            {/* Soft Skills */}
            <div className="terminal-border p-6">
              <div className="flex items-center gap-2 mb-4 pb-4 border-b border-border">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-2 text-muted-foreground font-mono text-sm">soft_skills</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-primary/10 border border-primary/30 rounded-full text-sm font-mono text-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div className="terminal-border p-6">
              <div className="flex items-center gap-2 mb-4 pb-4 border-b border-border">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-2 text-muted-foreground font-mono text-sm">tools</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 bg-accent/10 border border-accent/30 rounded-full text-sm font-mono text-accent"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;

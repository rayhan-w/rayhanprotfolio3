import { GraduationCap, Award, Calendar } from 'lucide-react';

const education = [
  {
    degree: 'B.Sc. in Computer Science and Engineering',
    institution: 'Bangladesh Army University of Science and Technology (BAUST)',
    period: '2023 - Present',
    description: 'Currently pursuing Bachelor\'s degree in CSE, focusing on software development, algorithms, and web technologies.',
    achievements: ['CGPA: In Progress', 'Active member of Computer Club'],
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Cantonment Public School and College',
    period: '2020 - 2022',
    description: 'Completed HSC in Science group with excellent academic performance.',
    achievements: ['GPA: 5.00', 'Science Group'],
  },
];

const certifications = [
  {
    name: 'Frontend Development',
    issuer: 'Online Course',
    year: '2023',
  },
  {
    name: 'IT Foundation Training',
    issuer: 'IT Foundation',
    year: '2022',
  },
  {
    name: 'Programming Fundamentals',
    issuer: 'Online Learning Platform',
    year: '2021',
  },
];

const EducationSection = () => {
  return (
    <section id="education" className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-card border border-border rounded-lg font-mono text-sm text-primary mb-4">
            <span className="text-muted-foreground">{'// '}</span>education
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-mono">
            Academic <span className="text-gradient">Background</span>
          </h2>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">
          {/* Education Cards */}
          <div className="lg:col-span-2 space-y-6">
            {education.map((edu, index) => (
              <div key={index} className="terminal-border p-6 hover:border-primary transition-colors glow-hover">
                {/* Terminal Header */}
                <div className="flex items-center gap-2 mb-4 pb-4 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="ml-2 text-muted-foreground font-mono text-sm">
                    education_{index + 1}.md
                  </span>
                </div>

                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <GraduationCap className="text-primary" size={20} />
                      <h3 className="text-lg font-bold font-mono">{edu.degree}</h3>
                    </div>
                    <p className="text-accent font-mono text-sm">{edu.institution}</p>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground font-mono text-sm">
                    <Calendar size={16} />
                    {edu.period}
                  </div>
                </div>

                <p className="text-muted-foreground mb-4">{edu.description}</p>

                <div className="flex flex-wrap gap-2">
                  {edu.achievements.map((achievement) => (
                    <span
                      key={achievement}
                      className="px-3 py-1 bg-accent/10 border border-accent/30 rounded-full text-xs font-mono text-accent"
                    >
                      {achievement}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="terminal-border p-6 h-fit">
            <div className="flex items-center gap-2 mb-4 pb-4 border-b border-border">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-2 text-muted-foreground font-mono text-sm">certifications.json</span>
            </div>

            <div className="flex items-center gap-2 mb-6">
              <Award className="text-primary" size={20} />
              <h3 className="font-bold font-mono">Certifications</h3>
            </div>

            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <div key={index} className="p-4 bg-secondary/50 rounded-lg border border-border">
                  <h4 className="font-mono font-semibold text-sm mb-1">{cert.name}</h4>
                  <p className="text-muted-foreground text-xs font-mono">
                    {cert.issuer} • {cert.year}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;

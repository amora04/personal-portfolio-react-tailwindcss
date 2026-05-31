const experiences = [
  {
    period: "2025 - Present",
    role: "Software Development & Frontend Learning",
    company: "Personal Projects",
    description:
      "Building practical software and frontend development skills through hands-on projects, UI experimentation, and modern web technologies.",
    technologies: [
      "React",
      "JavaScript",
      "TailwindCSS",
      "Git",
    ],
    current: true,
  },

  {
    period: "Feb 2025 - Nov 2025",
    role: "Computer Science Tutor",
    company: "Nelson Mandela University",
    description:
      "Provided academic support in Computer Science, Statistics, and Applied Mathematics while helping students strengthen analytical and problem-solving skills.",
    technologies: [
      "Algorithms",
      "Mathematics",
      "Problem Solving",
      "Communication",
    ],
    current: false,
  },

  {
    period: "Feb 2023 - Dec 2025",
    role: "BSc Computer Science Student",
    company: "Nelson Mandela University",
    description:
      "Completed a Computer Science qualification while gaining experience in software development, database systems, programming fundamentals, and analytical problem-solving through academic and practical projects.",
    technologies: [
      "Java",
      "C#",
      "SQL",
      "MATLAB",
      "Android",
    ],
    current: false,
  },

  {
    period: "Feb 2022 - Dec 2022",
    role: "Software Development Intern",
    company: "S4 Integration",
    description:
      "Worked in a professional development environment focusing on C# application development, debugging, and practical software engineering exposure.",
    technologies: [
      "C#",
     "HTML/CSS",
      "Debugging",
      "Software Development",
    ],
    current: false,
  },
];

export const Experience = () => {
  return (
    <section
      id="experience"
      className="py-32 relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-primary text-sm font-medium tracking-[0.2em] uppercase animate-fade-in">
            Career Journey
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100">
            Experience shaped through
            <span className="font-serif italic font-normal text-primary">
              {" "}learning & development
            </span>
          </h2>

          <p className="text-muted-foreground leading-relaxed animate-fade-in animation-delay-200">
            My journey through software development, academic
            support, and continuous learning while building
            practical technical and problem-solving experience.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          
          {/* Timeline Line */}
          <div className="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/70 via-primary/30 to-transparent md:-translate-x-1/2" />

          {/* Experience Items */}
          <div className="space-y-16">
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className="relative grid md:grid-cols-2 gap-8 animate-fade-in"
                style={{
                  animationDelay: `${(idx + 1) * 100}ms`,
                }}
              >
                
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-4 h-4 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10">
                  {exp.current && (
                    <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
                  )}
                </div>

                {/* Content */}
                <div
                  className={`pl-8 md:pl-0 ${
                    idx % 2 === 0
                      ? "md:pr-16 md:text-right"
                      : "md:col-start-2 md:pl-16"
                  }`}
                >
                  <div className="glass p-6 rounded-2xl border border-border hover:border-primary/30 hover:shadow-[0_0_30px_color-mix(in_srgb,var(--color-primary)_15%,transparent)] transition-all duration-500">
                    
                    <span className="text-sm text-primary font-medium">
                      {exp.period}
                    </span>

                    <h3 className="text-xl font-semibold mt-2">
                      {exp.role}
                    </h3>

                    <p className="text-muted-foreground">
                      {exp.company}
                    </p>

                    <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
                      {exp.description}
                    </p>

                    {/* Technologies */}
                    <div
                      className={`flex flex-wrap gap-2 mt-5 ${
                        idx % 2 === 0
                          ? "md:justify-end"
                          : ""
                      }`}
                    >
                      {exp.technologies.map((tech, techIdx) => (
                        <span
                          key={techIdx}
                          className="px-3 py-1 bg-surface text-xs rounded-full text-muted-foreground border border-border/50 hover:border-primary/40 hover:text-primary transition-all duration-300"
                        >
                          {tech}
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
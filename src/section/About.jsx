import {
  Code2,
  Lightbulb,
  Rocket,
  Users,
} from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Software Development",
    description:
      "Building structured and maintainable applications using modern development principles.",
  },
  {
    icon: Rocket,
    title: "Problem Solving",
    description:
      "Applying analytical thinking and debugging skills to create efficient technical solutions.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "Working effectively within academic and professional team environments.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Learning",
    description:
      "Expanding my skills through practical projects and modern technologies.",
  },
];

export const About = () => {
  return (
    <section
      id="about"
      className="py-32 relative overflow-hidden"
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column */}
          <div className="space-y-8">
            
            {/* Section Label */}
            <div className="animate-fade-in">
              <span className="text-primary text-sm font-medium tracking-[0.2em] uppercase">
                About Me
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100">
              Passionate about
              <span className="font-serif italic font-normal text-primary">
                {" "}building practical
              </span>
              <br />
              software solutions.
            </h2>

            {/* Description */}
            <div className="space-y-5 text-muted-foreground leading-relaxed animate-fade-in animation-delay-200">
              <p>
                I am a Computer Science graduate with experience in
                software development, academic tutoring, and
                problem-solving within both academic and professional
                environments.
              </p>

              <p>
                My background includes working with technologies such
                as Java, C#, SQL, Android, HTML, CSS, and modern web
                development tools. I enjoy building applications that
                combine functionality, clean design, and usability.
              </p>

              <p>
                I am continuously developing my frontend and software
                engineering skills through practical projects and
                hands-on learning while aiming to contribute to
                impactful development teams and real-world solutions.
              </p>
            </div>

            {/* Mission Statement */}
            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground leading-relaxed">
                “I believe great software is built through structured
                problem-solving, continuous learning, and attention to
                user experience.”
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className="grid md:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in hover:border hover:border-primary/20 hover:shadow-[0_0_25px_color-mix(in_srgb,var(--color-primary)_15%,transparent)] transition-all duration-300"
                style={{
                  animationDelay: `${(idx + 1) * 100}ms`,
                }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>

                <h3 className="text-lg font-semibold mb-3">
                  {item.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
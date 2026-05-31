import {
  ArrowRight,
  ChevronDown,
  Download,
  Facebook,
  Github,
  Linkedin,
} from "lucide-react";

import { Button } from "../components/Button";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";

const skills = [
  "React",
  "Tailwind CSS",
  "Java",
  "Android",
  "C#",
  "SQL",
  "Figma",
  "MS Excel",
  "Matlab",
];

export const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.png"
          alt="Hero background"
          className="w-full h-full object-cover opacity-30"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background" />
      </div>

      {/* Floating Dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full opacity-60"
            style={{
              backgroundColor: "var(--color-primary)",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `slow-drift ${
                15 + Math.random() * 20
              }s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side */}
          <div className="space-y-8">
            
            {/* Badge */}
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Software Developer
              </span>
            </div>

            {/* Heading */}
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100">
                Building modern
                <br />
                <span className="text-primary glow-text">
                  web & mobile
                </span>
                <br />
                experiences
              </h1>

                <p className="text-lg text-muted-foreground max-w-xl leading-relaxed animate-fade-in animation-delay-200">
                    I’m Aviwe Zono, a Computer Science graduate and software 
                    developer with experience in application development, 
                    debugging, and structured problem-solving. I work across 
                    technologies including Java, C#, SQL, Android, and modern 
                    web tools while continuously expanding my frontend 
                    development skills through real-world projects and 
                    practical learning.
                </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 animate-fade-in animation-delay-300">
              <Button  
                size="lg"
                onClick={() => {
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Contact Me
                <ArrowRight className="w-5 h-5" />
              </Button>

                <a href="/Aviwe_Zono_CV.pdf">
                <AnimatedBorderButton>
                  <Download className="w-5 h-5" />
                  Download CV
                </AnimatedBorderButton>
                </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 animate-fade-in animation-delay-400">
              <span className="text-sm text-muted-foreground">
                Follow me:
              </span>

              {[
                {
                  icon: Github,
                  href: "https://github.com/amora04",
                },
                {
                  icon: Linkedin,
                  href: "https://www.linkedin.com/in/aviwe-zono-888a9b1b8/",
                },
                {
                  icon: Facebook,
                  href: "https://www.facebook.com/aviwe.zono.775/",
                },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary hover:shadow-[0_0_20px_color-mix(in_srgb,var(--color-primary)_25%,transparent)] transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Side - Profile */}
          <div className="relative animate-fade-in animation-delay-300">
            <div className="relative max-w-md mx-auto">
              
              {/* Glow */}
              <div
                className="
                  absolute inset-0 rounded-3xl
                  bg-gradient-to-br
                  from-primary/30
                  via-transparent
                  to-highlight/20
                  blur-2xl
                "
              />

              {/* Image Container */}
              <div className="relative glass rounded-3xl p-2 glow-border">
                <img
                  src="/profile-picture.jpeg"
                  alt="Aviwe Zono"
                  className="w-full aspect-[4/5] object-cover rounded-2xl"
                />

                {/* Status Badge */}
                <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium">
                      Available for work
                    </span>
                  </div>
                </div>

                {/* Skill Badge */}
                <div className="absolute -top-4 -left-4 glass rounded-xl px-4 py-3 animate-float animation-delay-500">
                  <div className="text-2xl font-bold text-primary">
                    Web + App
                  </div>

                  <div className="text-xs text-muted-foreground">
                    Software Development
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Marquee */}
        <div className="mt-24 animate-fade-in animation-delay-600">
          <p className="text-sm text-muted-foreground mb-6 text-center uppercase tracking-[0.2em]">
            Technologies I work with
          </p>

          <div className="relative overflow-hidden">
            <div className="flex animate-marquee">
              {[...skills, ...skills].map((skill, idx) => (
                <div
                  key={idx}
                  className="shrink-0 px-8 py-4"
                >
                  <span className="text-xl font-semibold text-muted-foreground/70 hover:text-foreground transition-colors duration-300">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
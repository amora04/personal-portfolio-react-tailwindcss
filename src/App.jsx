import { Navbar } from "@/layout/Navbar";
import { Hero } from "@/section/Hero";
import { About } from "@/section/About";
import { Projects } from "@/section/Projects";
import { Experience } from "@/section/Experience";
import { Contact } from "@/section/Contact";

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="px-6 md:px-12 lg:px-20 space-y-24">
        
        {/* Hero */}
        <section id="home" className="pt-24">
          <Hero />
        </section>

        {/* About */}
        <section id="about">
          <About />
        </section>

        {/* Projects */}
        <section id="projects">
          <Projects />
        </section>

        {/* Experience */}
        <section id="experience">
          <Experience />
        </section>

        {/* Contact */}
        <section id="contact" className="pb-20">
          <Contact />
        </section>

      </main>

      {/* Subtle background glow */}
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(32,178,166,0.08),_transparent_60%)]" />
    </div>
  );
}

export default App;
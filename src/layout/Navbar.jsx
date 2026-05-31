import { useEffect, useState, useRef } from "react";
import { Button } from "../components/Button";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [active, setActive] = useState("#home");
  
  // 1. Add a ref to track if the scroll was caused by clicking a nav link
  const isClickingRef = useRef(false);

  useEffect(() => {
    const sections = navLinks.map(l => document.querySelector(l.href));
    const observer = new IntersectionObserver(
      entries => {
        // 2. Only update active state if the user is naturally scrolling
        if (isClickingRef.current) return;

        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { root: null, rootMargin: "0px 0px -60% 0px", threshold: 0.2 }
    );

    sections.forEach(sec => sec && observer.observe(sec));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (e, target) => {
    e.preventDefault();
    const element = document.querySelector(target);

    if (element) {
      // 3. Set the flag to true and immediately update the active highlight
      isClickingRef.current = true;
      setActive(target);

      element.scrollIntoView({
        behavior: "smooth",
      });

      setIsMobileMenuOpen(false);

      setTimeout(() => {
        isClickingRef.current = false;
      }, 800);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-lg border-b border-border py-3"
          : "bg-transparent py-5"
      }`}
    >
      <nav className="container mx-auto px-6 flex items-center justify-between">
        
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleScrollTo(e, "#home")}
          className="text-xl font-bold tracking-tight transition-colors duration-300 hover:text-primary"
        >
          Aviwe<span className="text-primary">.</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          <div className="glass rounded-full px-2 py-1 flex items-center gap-1">
            {navLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className={`relative px-4 py-2 text-sm rounded-full transition-all duration-300 hover:bg-surface
                  ${active === link.href ? "text-foreground" : "text-muted-foreground hover:text-foreground"}
                  before:content-[''] before:absolute before:left-4 before:right-4 before:bottom-1 before:h-0.5 before:rounded-full before:transition-transform before:duration-300 before:origin-left before:block
                  ${active === link.href ? "before:scale-x-100 before:bg-primary" : "before:scale-x-0 before:bg-primary hover:before:scale-x-100"}`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Button
            size="sm"
            onClick={(e) => handleScrollTo(e, "#contact")}
          >
            Contact Me
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-strong border-t border-border">
          <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
            {navLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className={`px-4 py-2 text-lg transition-colors duration-300 ${
                  active === link.href ? "text-primary font-medium" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </a>
            ))}

            <Button onClick={(e) => handleScrollTo(e, "#contact")}>
              Contact Me
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
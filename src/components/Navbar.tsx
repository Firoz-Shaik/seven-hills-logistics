import { useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import logoPath from "@/assets/seven-hills-logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [, setLocation] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigateTo = (path: string) => {
    setIsOpen(false);
    setLocation(path);
  };

  const scrollToSection = (hash: string) => {
    setIsOpen(false);
    if (window.location.pathname !== "/") {
      setLocation("/");
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      }, 200);
    } else {
      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-200 border-b border-border backdrop-blur-md ${
        scrolled ? "bg-surface/90 shadow-sm" : "bg-surface/60"
      }`}
    >
      <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16">
        <div className="flex items-center justify-between h-[68px] w-full">
          {/* Brand */}
          <div
            className="flex items-center cursor-pointer gap-3"
            onClick={() => navigateTo("/")}
            data-testid="nav-logo"
          >
            <img src={logoPath} alt="Seven Hills Logistics" className="h-9 w-auto" />
            <div className="flex flex-col leading-tight">
              <span className="font-display font-700 text-[15px] tracking-tight text-foreground">
                Seven Hills Logistics
              </span>
              <span className="text-[10px] font-mono text-accent tracking-[0.22em] uppercase">
                Delivering Smiles
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => navigateTo("/")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              data-testid="nav-home"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              data-testid="nav-services"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("key-solutions")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              data-testid="nav-solutions"
            >
              Key Solutions
            </button>
            <button
              onClick={() => navigateTo("/contact")}
              className="bg-accent hover:brightness-110 text-accent-foreground font-semibold text-sm px-5 py-2.5 rounded-md transition-all shadow-sm"
              data-testid="nav-contact"
            >
              Contact Us
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-muted-foreground hover:text-foreground p-2"
              data-testid="nav-mobile-toggle"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <>
          <button
            type="button"
            aria-label="Close menu"
            className="md:hidden fixed inset-0 top-[68px] z-40 bg-foreground/30"
            onClick={() => setIsOpen(false)}
          />
          <div
            className="md:hidden absolute left-0 right-0 top-full z-50 bg-background border-b border-border shadow-elevated"
            data-testid="nav-mobile-menu"
          >
            <div className="container-x py-3 flex flex-col gap-1">
              <button onClick={() => navigateTo("/")} className="w-full text-left px-3 py-2.5 text-sm font-medium text-foreground hover:bg-surface rounded-lg transition-colors">Home</button>
              <button onClick={() => scrollToSection("services")} className="w-full text-left px-3 py-2.5 text-sm font-medium text-foreground hover:bg-surface rounded-lg transition-colors">Services</button>
              <button onClick={() => scrollToSection("key-solutions")} className="w-full text-left px-3 py-2.5 text-sm font-medium text-foreground hover:bg-surface rounded-lg transition-colors">Key Solutions</button>
              <button onClick={() => navigateTo("/contact")} className="w-full text-left px-3 py-2.5 text-sm font-semibold text-accent hover:bg-accent/8 rounded-lg transition-colors">Contact Us</button>
            </div>
          </div>
        </>
      )}
    </nav>
  );
}

import { Button } from "@/components/ui/button";
import { ArrowDown, Download } from "lucide-react";
import { useState, useEffect } from "react";

export function Hero() {
  const [currentRole, setCurrentRole] = useState(0);
  const roles = ["Engineer", "Entrepreneur", "Innovator", "Builder"];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-bg"
    >
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, hsl(var(--primary)) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold text-white">
              Turning Ideas into
              <br />
              <span className="gradient-text">Scalable Products</span>
            </h1>
            <p className="text-xl sm:text-2xl md:text-3xl text-white/90 font-medium">
              Hi, I'm Venkata Sai Srikar Jaladi
            </p>
            <div className="h-12 flex items-center justify-center">
              <p className="text-lg sm:text-xl md:text-2xl text-white/80 font-display">
                {roles[currentRole]} <span className="gradient-text">→</span>
              </p>
            </div>
          </div>

          <p className="text-base sm:text-lg md:text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            I don't just build software. I build stories, tools, and systems that people can use to improve their lives — whether in finance, health, or productivity.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              variant="default"
              onClick={() => scrollToSection("projects")}
              className="text-base px-8 bg-primary text-primary-foreground border-primary-border"
              data-testid="button-explore-work"
            >
              Explore My Work
              <ArrowDown className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-base px-8 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
              data-testid="button-download-resume"
            >
              <Download className="mr-2 h-5 w-5" />
              Download Resume
            </Button>
          </div>
        </div>

        <div className="mt-16 flex items-center justify-center gap-16 flex-wrap">
          {[
            { icon: "📱", label: "StorySphere" },
            { icon: "📊", label: "Finquora" },
            { icon: "⚙️", label: "OptionEdge" },
            { icon: "🍎", label: "NutriTracker" },
            { icon: "📄", label: "ResumeRocket" },
          ].map((app) => (
            <div
              key={app.label}
              className="flex flex-col items-center gap-2 hover-elevate p-4 rounded-lg transition-transform hover:-translate-y-2"
              data-testid={`app-icon-${app.label.toLowerCase()}`}
            >
              <div className="text-4xl">{app.icon}</div>
              <p className="text-sm text-white/60 font-mono">{app.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <button
          onClick={() => scrollToSection("timeline")}
          className="text-white/60 hover:text-white/90 transition-colors"
          data-testid="button-scroll-down"
        >
          <ArrowDown className="h-8 w-8" />
        </button>
      </div>
    </section>
  );
}

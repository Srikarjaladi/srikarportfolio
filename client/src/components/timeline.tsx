import { useEffect, useRef, useState } from "react";
import { timelineEvents } from "@/data/resume-data";
import { Flame, Briefcase, Building2, Plane, Rocket, Globe } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Flame,
  Briefcase,
  Building2,
  Plane,
  Rocket,
  Globe,
};

export function Timeline() {
  const [visibleEvents, setVisibleEvents] = useState<Set<string>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleEvents((prev) => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.3 }
    );

    return () => observerRef.current?.disconnect();
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll("[data-timeline-event]");
    elements.forEach((el) => observerRef.current?.observe(el));
  }, []);

  return (
    <section id="timeline" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl sm:text-5xl font-display font-bold text-center mb-16" data-testid="heading-timeline">
          My Journey
        </h2>

        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border transform -translate-x-1/2" />

          <div className="space-y-16">
            {timelineEvents.map((event, index) => {
              const Icon = iconMap[event.icon];
              const isLeft = index % 2 === 0;
              const isVisible = visibleEvents.has(`event-${event.id}`);

              return (
                <div
                  key={event.id}
                  id={`event-${event.id}`}
                  data-timeline-event
                  className={`relative flex items-center ${
                    isLeft ? "justify-start" : "justify-end"
                  }`}
                >
                  <div
                    className={`w-full md:w-5/12 transition-all duration-700 ${
                      isVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-8"
                    }`}
                  >
                    <div className="bg-card border border-card-border rounded-lg p-6 hover-elevate hover:-translate-y-1 transition-transform" data-testid={`timeline-card-${event.year}`}>
                      <div className="flex items-center gap-3 mb-3">
                        {Icon && (
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Icon className="h-5 w-5 text-primary" />
                          </div>
                        )}
                        <span className="text-sm font-mono font-semibold text-primary" data-testid={`timeline-year-${event.year}`}>
                          {event.year}
                        </span>
                      </div>
                      <h3 className="text-xl font-display font-semibold mb-2" data-testid={`timeline-title-${event.year}`}>
                        {event.title}
                      </h3>
                      <p className="text-muted-foreground" data-testid={`timeline-description-${event.year}`}>
                        {event.description}
                      </p>
                    </div>
                  </div>

                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background z-10" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import { timelineEvents } from "@/data/resume-data";
import { Flame, Briefcase, Building2, Plane, Rocket, Globe } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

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
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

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
    <section id="timeline" className="relative py-32 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-chart-2/5 to-background" />
      
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-sm font-medium text-primary">My Story</span>
          </motion.div>
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-display font-bold mb-6" data-testid="heading-timeline">
            The Journey
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From first line of code to building a suite of products — a story of growth, learning, and innovation
          </p>
        </motion.div>

        <div ref={containerRef} className="relative">
          {/* Animated timeline line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-border/30 transform -translate-x-1/2" />
          <motion.div
            className="absolute left-1/2 top-0 w-0.5 bg-gradient-to-b from-primary via-chart-2 to-primary transform -translate-x-1/2"
            style={{ height: lineHeight }}
          />

          <div className="space-y-24">
            {timelineEvents.map((event, index) => {
              const Icon = iconMap[event.icon];
              const isLeft = index % 2 === 0;
              const isVisible = visibleEvents.has(`event-${event.id}`);

              return (
                <motion.div
                  key={event.id}
                  id={`event-${event.id}`}
                  data-timeline-event
                  className="relative"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                >
                  <div
                    className={`flex items-center ${
                      isLeft ? "md:justify-start" : "md:justify-end"
                    } justify-center`}
                  >
                    <motion.div
                      className={`w-full md:w-5/12 ${
                        isLeft ? "md:pr-12" : "md:pl-12"
                      }`}
                      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                      animate={
                        isVisible
                          ? { opacity: 1, x: 0 }
                          : { opacity: 0, x: isLeft ? -50 : 50 }
                      }
                      transition={{
                        duration: 0.8,
                        ease: [0.22, 1, 0.36, 1],
                        delay: 0.2,
                      }}
                    >
                      <motion.div
                        className="relative group"
                        whileHover={{ scale: 1.02, y: -4 }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-chart-2/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div
                          className="relative glass rounded-2xl p-8 border border-border/50 spotlight overflow-hidden"
                          data-testid={`timeline-card-${event.year}`}
                        >
                          {/* Year badge */}
                          <div className="absolute -top-3 -right-3">
                            <div className="px-4 py-1 rounded-full bg-primary text-primary-foreground font-mono text-sm font-bold">
                              {event.year}
                            </div>
                          </div>

                          <div className="flex items-start gap-4 mb-4">
                            {Icon && (
                              <motion.div
                                className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-chart-2/20"
                                whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                                transition={{ duration: 0.5 }}
                              >
                                <Icon className="h-6 w-6 text-primary" />
                              </motion.div>
                            )}
                            <div className="flex-1">
                              <h3
                                className="text-2xl font-display font-bold mb-2 group-hover:text-primary transition-colors"
                                data-testid={`timeline-title-${event.year}`}
                              >
                                {event.title}
                              </h3>
                              <p
                                className="text-muted-foreground leading-relaxed"
                                data-testid={`timeline-description-${event.year}`}
                              >
                                {event.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Center dot with pulse animation */}
                  <motion.div
                    className="absolute left-1/2 top-12 transform -translate-x-1/2 z-10"
                    initial={{ scale: 0 }}
                    animate={isVisible ? { scale: 1 } : { scale: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                  >
                    <motion.div
                      className="relative"
                      animate={{
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <div className="w-6 h-6 rounded-full bg-primary border-4 border-background shadow-lg shadow-primary/50" />
                      <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
                    </motion.div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

import { Button } from "@/components/ui/button";
import { ArrowDown, Download, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export function Hero() {
  const [currentRole, setCurrentRole] = useState(0);
  const roles = ["Engineer", "Entrepreneur", "Innovator", "Builder"];
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { damping: 25, stiffness: 150 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set((clientX - innerWidth / 2) / 50);
      mouseY.set((clientY - innerHeight / 2) / 50);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated mesh background */}
      <div className="absolute inset-0 mesh-gradient opacity-30" />
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/50 to-background" />
      
      {/* Floating particles */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ x, y }}
      >
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </motion.div>

      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="space-y-12">
          <motion.div variants={itemVariants} className="space-y-6">
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Available for opportunities</span>
            </motion.div>

            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-bold">
              <motion.span
                className="block bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/60"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                Turning Ideas
              </motion.span>
              <motion.span
                className="block gradient-text"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                into Products
              </motion.span>
            </h1>

            <motion.p
              className="text-xl sm:text-2xl md:text-3xl text-muted-foreground font-medium"
              variants={itemVariants}
            >
              Venkata Sai Srikar Jaladi
            </motion.p>

            <motion.div
              className="h-16 flex items-center justify-center"
              variants={itemVariants}
            >
              <motion.div
                key={currentRole}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="text-2xl sm:text-3xl md:text-4xl font-display flex items-center gap-3"
              >
                <span className="text-muted-foreground">{roles[currentRole]}</span>
                <motion.span
                  className="gradient-text"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  →
                </motion.span>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            Building stories, tools, and systems that improve lives — from AI-powered finance
            to health tracking and beyond.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                variant="default"
                onClick={() => scrollToSection("projects")}
                className="text-base px-8 group relative overflow-hidden"
                data-testid="button-explore-work"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Explore My Work
                  <ArrowDown className="h-5 w-5 group-hover:translate-y-1 transition-transform" />
                </span>
                <motion.div
                  className="absolute inset-0 bg-primary/20"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                variant="outline"
                className="text-base px-8 glass border-primary/20 hover:border-primary/40"
                data-testid="button-download-resume"
              >
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating app showcase */}
        <motion.div
          variants={itemVariants}
          className="mt-24 grid grid-cols-2 md:grid-cols-5 gap-8"
        >
          {[
            { emoji: "📱", label: "StorySphere", delay: 0 },
            { emoji: "📊", label: "Finquora", delay: 0.1 },
            { emoji: "⚙️", label: "OptionEdge", delay: 0.2 },
            { emoji: "🍎", label: "NutriTracker", delay: 0.3 },
            { emoji: "📄", label: "ResumeRocket", delay: 0.4 },
          ].map((app) => (
            <motion.div
              key={app.label}
              className="flex flex-col items-center gap-3 p-6 rounded-2xl glass spotlight group cursor-pointer"
              whileHover={{ y: -10, scale: 1.05 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: app.delay, duration: 0.6 }}
              data-testid={`app-icon-${app.label.toLowerCase()}`}
            >
              <motion.div
                className="text-5xl"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: app.delay }}
              >
                {app.emoji}
              </motion.div>
              <p className="text-sm font-mono text-muted-foreground group-hover:text-primary transition-colors">
                {app.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
      >
        <motion.button
          onClick={() => scrollToSection("timeline")}
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          data-testid="button-scroll-down"
        >
          <span className="text-sm font-medium">Scroll to explore</span>
          <ArrowDown className="h-6 w-6 group-hover:translate-y-1 transition-transform" />
        </motion.button>
      </motion.div>
    </section>
  );
}

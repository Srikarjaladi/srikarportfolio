import { useEffect, useState } from "react";
import { Navigation } from "@/components/navigation";
import { Chatbot } from "@/components/chatbot";
import { JobOffersTicker } from "@/components/job-offers-ticker";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { Experience } from "@/components/experience";
import { Achievements } from "@/components/achievements";
import { Education } from "@/components/education";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { ArrowDown, Sparkles, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function Home() {
  const [konamiUnlocked, setKonamiUnlocked] = useState(false);
  const [showSecret, setShowSecret] = useState(false);
  const [showTraditionalView, setShowTraditionalView] = useState(false);

  useEffect(() => {
    const konamiCode = [
      "ArrowUp",
      "ArrowUp",
      "ArrowDown",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "ArrowLeft",
      "ArrowRight",
      "b",
      "a",
    ];
    let konamiIndex = 0;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
          setKonamiUnlocked(true);
          setShowSecret(true);
          konamiIndex = 0;
        }
      } else {
        konamiIndex = 0;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Netflix-Style Hero with Chatbot */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated mesh background */}
        <div className="absolute inset-0 mesh-gradient opacity-20" />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />
        
        {/* Floating particles */}
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          {/* Title Section */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">AI-Powered Resume Assistant</span>
            </motion.div>

            <motion.h1
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="block bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/60">
                Ask Me Anything
              </span>
              <span className="block gradient-text">About Srikar</span>
            </motion.h1>

            <motion.p
              className="text-xl sm:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Chat with my AI assistant to explore my projects, experience, skills, and journey from engineer to entrepreneur
            </motion.p>

            <motion.div
              className="flex items-center justify-center gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowTraditionalView(!showTraditionalView)}
                className="glass border-border/50 hover:border-primary/50"
                data-testid="button-toggle-view"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                {showTraditionalView ? "Show Chat" : "Traditional View"}
              </Button>
            </motion.div>
          </motion.div>

          {/* Chat Interface */}
          <AnimatePresence mode="wait">
            {!showTraditionalView ? (
              <motion.div
                key="chat"
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -50, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="max-w-5xl mx-auto"
              >
                <div className="glass rounded-3xl border border-border/50 overflow-hidden shadow-2xl h-[600px] flex flex-col">
                  <Chatbot />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="scroll"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <motion.button
                  onClick={() => scrollToSection("projects")}
                  className="flex flex-col items-center gap-3 text-muted-foreground hover:text-primary transition-colors group mx-auto"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  data-testid="button-scroll-explore"
                >
                  <span className="text-lg font-medium">Scroll to explore sections</span>
                  <ArrowDown className="h-8 w-8 group-hover:translate-y-1 transition-transform" />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Job Offers Ticker */}
      <JobOffersTicker />

      {/* Traditional Portfolio Sections */}
      <AnimatePresence>
        {showTraditionalView && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Projects />
            <Skills />
            <Experience />
            <Achievements />
            <Education />
            <Contact />
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />

      {/* Konami Code Easter Egg */}
      <Dialog open={showSecret} onOpenChange={setShowSecret}>
        <DialogContent className="sm:max-w-md glass border-primary/50" data-testid="dialog-secret">
          <DialogHeader>
            <DialogTitle className="text-2xl font-display gradient-text flex items-center gap-2">
              <Sparkles className="h-6 w-6" />
              Secret Unlocked!
            </DialogTitle>
            <DialogDescription className="text-base space-y-4 pt-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", duration: 0.5 }}
              >
                <p className="text-lg">
                  🎉 Congratulations! You've discovered the Konami code easter egg.
                </p>
              </motion.div>
              <p className="font-semibold text-foreground text-lg">
                "The best things in life are hidden in plain sight. Just like great code, sometimes you have to look beyond the surface."
              </p>
              <p className="text-sm italic text-muted-foreground">
                - Srikar's philosophy on building products
              </p>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}

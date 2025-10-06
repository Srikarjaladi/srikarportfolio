import { useEffect, useState } from "react";
import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/hero";
import { Timeline } from "@/components/timeline";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { Experience } from "@/components/experience";
import { Achievements } from "@/components/achievements";
import { Education } from "@/components/education";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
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

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "auto";
    };
  }, []);

  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <Timeline />
      <Projects />
      <Skills />
      <Experience />
      <Achievements />
      <Education />
      <Contact />
      <Footer />

      <Dialog open={showSecret} onOpenChange={setShowSecret}>
        <DialogContent className="sm:max-w-md" data-testid="dialog-secret">
          <DialogHeader>
            <DialogTitle className="text-2xl font-display">
              🎉 Secret Unlocked!
            </DialogTitle>
            <DialogDescription className="text-base space-y-4 pt-4">
              <p>
                Congratulations! You've discovered the Konami code easter egg.
              </p>
              <p className="font-semibold text-foreground">
                "The best things in life are hidden in plain sight. Just like great code, sometimes you have to look beyond the surface."
              </p>
              <p className="text-sm italic">
                - Srikar's philosophy on building products
              </p>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}

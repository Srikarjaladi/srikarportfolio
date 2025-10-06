import { motion } from "framer-motion";
import { SiBankofamerica, SiGoogle } from "react-icons/si";
import { Building2, GraduationCap, BookOpen } from "lucide-react";

const companies = [
  { name: "Google", icon: SiGoogle },
  { name: "Bank of America", icon: SiBankofamerica },
  { name: "Wipro", icon: Building2 },
  { name: "TCS", icon: Building2 },
  { name: "Cognizant", icon: Building2 },
  { name: "HighRadius Corporation", icon: Building2 },
  { name: "University of Colorado", icon: GraduationCap },
  { name: "Barnes & Noble", icon: BookOpen },
];

export function JobOffersTicker() {
  return (
    <section className="py-12 sm:py-16 overflow-hidden border-y border-border/50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h3 className="text-sm sm:text-base font-medium text-muted-foreground uppercase tracking-wider mb-2">
            Offers Received From
          </h3>
        </motion.div>

        {/* Infinite scroll ticker */}
        <div className="relative">
          <div className="flex overflow-hidden">
            <motion.div
              className="flex gap-8 sm:gap-12 items-center"
              animate={{
                x: [0, -100 * companies.length],
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 30,
                  ease: "linear",
                },
              }}
            >
              {/* Render companies twice for seamless loop */}
              {[...companies, ...companies, ...companies].map((company, index) => {
                const Icon = company.icon;
                return (
                  <motion.div
                    key={`${company.name}-${index}`}
                    className="flex items-center gap-3 px-6 py-3 rounded-lg glass border border-border/30 whitespace-nowrap min-w-fit"
                    whileHover={{ scale: 1.05, borderColor: "hsl(var(--primary) / 0.5)" }}
                    data-testid={`company-${company.name.toLowerCase().replace(/\s+/g, '-')}-${index}`}
                  >
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary flex-shrink-0" />
                    <span className="text-sm sm:text-base font-medium">{company.name}</span>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* Gradient fade on edges */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  );
}

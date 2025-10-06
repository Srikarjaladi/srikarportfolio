import { Mail, Phone } from "lucide-react";
import { motion } from "framer-motion";

export function Contact() {
  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-sm font-medium text-primary">Get in Touch</span>
          </motion.div>
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-display font-bold mb-6" data-testid="heading-contact">
            Let's Connect
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Have an idea or opportunity? I'd love to hear from you.
          </p>
        </motion.div>

        <motion.div
          className="max-w-2xl mx-auto space-y-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div
            className="flex items-center gap-6 p-6 rounded-2xl glass border border-border/50 hover-elevate group"
            whileHover={{ x: 5 }}
          >
            <div className="p-4 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
              <Mail className="h-8 w-8 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground mb-1">Email</p>
              <a
                href="mailto:srikarjaladi12@gmail.com"
                className="font-medium text-xl hover:text-primary transition-colors"
                data-testid="link-email"
              >
                srikarjaladi12@gmail.com
              </a>
            </div>
          </motion.div>

          <motion.div
            className="flex items-center gap-6 p-6 rounded-2xl glass border border-border/50 hover-elevate group"
            whileHover={{ x: 5 }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="p-4 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
              <Phone className="h-8 w-8 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground mb-1">Phone</p>
              <a
                href="tel:+19137623593"
                className="font-medium text-xl hover:text-primary transition-colors"
                data-testid="link-phone"
              >
                +1 (913) 762-3593
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

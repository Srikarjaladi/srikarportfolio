import { useState } from "react";
import { projects } from "@/data/resume-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { BookOpen, TrendingUp, LineChart, Apple, Rocket, ExternalLink, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { Project } from "@shared/schema";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen,
  TrendingUp,
  LineChart,
  Apple,
  Rocket,
};

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-sm font-medium text-primary">My Work</span>
          </motion.div>
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-display font-bold mb-6" data-testid="heading-projects">
            Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Building tools that solve real problems across finance, health, and productivity
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {projects.map((project, index) => {
            const Icon = iconMap[project.icon];
            
            return (
              <motion.div
                key={project.id}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                className="group"
              >
                <Card
                  className="h-full relative overflow-hidden cursor-pointer border-border/50 spotlight"
                  onClick={() => setSelectedProject(project)}
                  data-testid={`project-card-${project.id}`}
                >
                  {/* Gradient accent */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-chart-2 to-primary" />
                  
                  <CardHeader className="space-y-4 pb-4">
                    <div className="flex items-start justify-between">
                      <motion.div
                        className="p-4 rounded-xl bg-gradient-to-br from-primary/20 to-chart-2/20 group-hover:from-primary/30 group-hover:to-chart-2/30 transition-all"
                        whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                        transition={{ duration: 0.5 }}
                      >
                        {Icon && <Icon className="h-7 w-7 text-primary" />}
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        whileHover={{ opacity: 1, scale: 1 }}
                        className="p-2 rounded-lg bg-primary/10"
                      >
                        <ExternalLink className="h-4 w-4 text-primary" />
                      </motion.div>
                    </div>
                    <div>
                      <h3 className="text-2xl font-display font-bold mb-2 group-hover:text-primary transition-colors" data-testid={`project-name-${project.id}`}>
                        {project.name}
                      </h3>
                      <p className="text-sm font-medium text-muted-foreground" data-testid={`project-tagline-${project.id}`}>
                        {project.tagline}
                      </p>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-6">
                    <div className="flex flex-wrap gap-2">
                      {project.tech.slice(0, 3).map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs font-mono" data-testid={`project-tech-${project.id}-${tech.toLowerCase()}`}>
                          {tech}
                        </Badge>
                      ))}
                      {project.tech.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{project.tech.length - 3}
                        </Badge>
                      )}
                    </div>

                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {project.features.slice(0, 3).map((feature, idx) => (
                        <motion.li
                          key={idx}
                          className="flex items-start gap-2"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                        >
                          <span className="text-primary mt-0.5">▸</span>
                          <span>{feature}</span>
                        </motion.li>
                      ))}
                    </ul>

                    <div className="pt-4 border-t border-border/50 flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm font-mono">
                        {project.metrics.users && (
                          <span className="text-chart-3 font-semibold" data-testid={`project-users-${project.id}`}>
                            {project.metrics.users} users
                          </span>
                        )}
                        {project.metrics.rating && (
                          <span className="text-chart-4" data-testid={`project-rating-${project.id}`}>
                            {project.metrics.rating}
                          </span>
                        )}
                        {project.metrics.custom && (
                          <span className="text-primary font-semibold" data-testid={`project-metric-${project.id}`}>
                            {project.metrics.custom}
                          </span>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-3xl font-display flex items-center gap-4">
                  {(() => {
                    const Icon = iconMap[selectedProject.icon];
                    return Icon ? (
                      <div className="p-3 rounded-xl bg-primary/10">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                    ) : null;
                  })()}
                  {selectedProject.name}
                </DialogTitle>
              </DialogHeader>
              
              <div className="space-y-6 mt-6">
                <p className="text-lg text-muted-foreground font-medium">
                  {selectedProject.tagline}
                </p>

                <div>
                  <h4 className="text-sm font-semibold mb-3">Technology Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold mb-3">Key Features</h4>
                  <ul className="space-y-2">
                    {selectedProject.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {(selectedProject.metrics.users || selectedProject.metrics.rating) && (
                  <div className="grid grid-cols-2 gap-4 p-4 rounded-lg bg-muted/50">
                    {selectedProject.metrics.users && (
                      <div>
                        <p className="text-sm text-muted-foreground">Active Users</p>
                        <p className="text-2xl font-bold text-chart-3">{selectedProject.metrics.users}</p>
                      </div>
                    )}
                    {selectedProject.metrics.rating && (
                      <div>
                        <p className="text-sm text-muted-foreground">Rating</p>
                        <p className="text-2xl font-bold text-chart-4">{selectedProject.metrics.rating}</p>
                      </div>
                    )}
                  </div>
                )}

                {selectedProject.link && (
                  <div className="pt-4">
                    <Button
                      asChild
                      size="lg"
                      className="w-full"
                      data-testid={`button-visit-${selectedProject.id}`}
                    >
                      <a
                        href={selectedProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="mr-2 h-5 w-5" />
                        Visit {selectedProject.name}
                      </a>
                    </Button>
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>
        )}
      </AnimatePresence>
    </section>
  );
}

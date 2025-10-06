import { projects } from "@/data/resume-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, TrendingUp, LineChart, Apple, Rocket, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen,
  TrendingUp,
  LineChart,
  Apple,
  Rocket,
};

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-display font-bold mb-4" data-testid="heading-projects">
            Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Building tools that solve real problems across finance, health, and productivity
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => {
            const Icon = iconMap[project.icon];
            
            return (
              <Card
                key={project.id}
                className="group hover-elevate hover:-translate-y-2 transition-all duration-300 overflow-hidden"
                data-testid={`project-card-${project.id}`}
              >
                <CardHeader className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      {Icon && <Icon className="h-6 w-6 text-primary" />}
                    </div>
                    {project.link && (
                      <Button size="icon" variant="ghost" className="opacity-0 group-hover:opacity-100 transition-opacity" data-testid={`button-project-link-${project.id}`}>
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                  <div>
                    <CardTitle className="text-xl mb-1" data-testid={`project-name-${project.id}`}>{project.name}</CardTitle>
                    <CardDescription className="text-sm font-medium" data-testid={`project-tagline-${project.id}`}>{project.tagline}</CardDescription>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.slice(0, 3).map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs" data-testid={`project-tech-${project.id}-${tech.toLowerCase()}`}>
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <ul className="space-y-1.5 text-sm text-muted-foreground">
                    {project.features.slice(0, 3).map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-primary mt-0.5">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 border-t border-border flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm font-mono">
                      {project.metrics.users && (
                        <span className="text-chart-3" data-testid={`project-users-${project.id}`}>{project.metrics.users} users</span>
                      )}
                      {project.metrics.rating && (
                        <span className="text-chart-4" data-testid={`project-rating-${project.id}`}>{project.metrics.rating}</span>
                      )}
                      {project.metrics.custom && (
                        <span className="text-primary" data-testid={`project-metric-${project.id}`}>{project.metrics.custom}</span>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

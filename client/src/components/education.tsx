import { education } from "@/data/resume-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function Education() {
  return (
    <section id="education" className="py-24 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-display font-bold mb-4" data-testid="heading-education">
            Education
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Academic foundation spanning two continents
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {education.map((edu) => (
            <Card
              key={edu.id}
              className="hover-elevate transition-all"
              data-testid={`education-card-${edu.id}`}
            >
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <GraduationCap className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2" data-testid={`education-institution-${edu.id}`}>
                      {edu.institution}
                    </CardTitle>
                    <p className="text-base font-semibold text-muted-foreground mb-1" data-testid={`education-degree-${edu.id}`}>
                      {edu.degree}
                    </p>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span data-testid={`education-duration-${edu.id}`}>{edu.duration}</span>
                      {edu.gpa !== "N/A" && (
                        <>
                          <span>•</span>
                          <span className="font-mono font-semibold text-primary" data-testid={`education-gpa-${edu.id}`}>
                            GPA: {edu.gpa}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <div className="space-y-3">
                  <p className="text-sm font-medium text-muted-foreground">Focus Areas:</p>
                  <div className="flex flex-wrap gap-2">
                    {edu.focus.map((area) => (
                      <Badge key={area} variant="secondary" className="text-xs" data-testid={`education-focus-${edu.id}-${area.toLowerCase().replace(/\s+/g, '-')}`}>
                        {area}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

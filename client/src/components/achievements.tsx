import { achievements } from "@/data/resume-data";
import { Card, CardContent } from "@/components/ui/card";
import { Trophy } from "lucide-react";

export function Achievements() {
  return (
    <section id="achievements" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-display font-bold mb-4" data-testid="heading-achievements">
            Achievements
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Recognition and milestones that showcase dedication and excellence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement) => (
            <Card
              key={achievement.id}
              className="relative overflow-hidden hover-elevate hover:-translate-y-1 transition-all group"
              data-testid={`achievement-card-${achievement.id}`}
            >
              <div className="absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 bg-primary/5 rounded-full group-hover:bg-primary/10 transition-colors" />
              
              <CardContent className="pt-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-chart-3/10">
                    <Trophy className="h-5 w-5 text-chart-3" />
                  </div>
                  <div className="font-mono text-sm text-muted-foreground">
                    <span className="text-2xl font-bold text-primary" data-testid={`achievement-rank-${achievement.id}`}>{achievement.rank}</span>
                    <span className="text-muted-foreground">/{achievement.total}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-lg leading-tight" data-testid={`achievement-title-${achievement.id}`}>
                    {achievement.title}
                  </h3>
                  <p className="text-sm text-muted-foreground" data-testid={`achievement-description-${achievement.id}`}>
                    {achievement.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

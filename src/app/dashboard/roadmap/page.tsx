"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Circle, Clock, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { roadmapSteps } from "@/data/mock-data";
import { cn } from "@/lib/utils";

const statusConfig = {
  completed: { icon: CheckCircle2, color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20", label: "Completed" },
  current: { icon: Clock, color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20", label: "Current" },
  upcoming: { icon: Circle, color: "text-muted-foreground", bg: "bg-muted/20 border-white/5", label: "Upcoming" },
};

export default function RoadmapPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Your Roadmap</h1>
        <p className="text-muted-foreground">Your personalized journey from profile to enrollment.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card className="border-white/5 bg-card/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-blue-400" />
                Application Timeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-emerald-500 via-blue-500 to-muted" />

                <div className="space-y-6">
                  {roadmapSteps.map((step, index) => {
                    const config = statusConfig[step.status];
                    const Icon = config.icon;
                    return (
                      <motion.div
                        key={step.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="relative flex items-start gap-4 pl-2"
                      >
                        <div className={cn(
                          "relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 bg-background",
                          step.status === "completed" ? "border-emerald-500" :
                          step.status === "current" ? "border-blue-500" : "border-muted"
                        )}>
                          <Icon className={cn("h-5 w-5", config.color)} />
                        </div>

                        <div className={cn("flex-1 rounded-xl border p-4", config.bg)}>
                          <div className="flex items-center justify-between">
                            <h3 className="font-semibold">{step.title}</h3>
                            <Badge variant="outline" className="text-xs">{config.label}</Badge>
                          </div>
                          <p className="mt-1 text-sm text-muted-foreground">{step.date}</p>
                          {step.status === "current" && (
                            <p className="mt-2 text-sm text-blue-400">
                              You&apos;re here! Focus on crafting a compelling personal statement.
                            </p>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="border-white/5 bg-card/50">
            <CardHeader>
              <CardTitle className="text-base">Progress Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <p className="text-4xl font-bold gradient-text">43%</p>
                <p className="text-sm text-muted-foreground mt-1">Journey complete</p>
              </div>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Completed</span>
                  <span className="text-emerald-400">3 steps</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">In Progress</span>
                  <span className="text-blue-400">1 step</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Remaining</span>
                  <span>3 steps</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-500/20 bg-gradient-to-br from-blue-600/10 to-emerald-500/10">
            <CardContent className="p-4">
              <p className="font-medium text-sm">Next Milestone</p>
              <p className="text-muted-foreground text-sm mt-1">
                Complete your personal statement by April 30, 2026
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

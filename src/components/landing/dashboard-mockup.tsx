"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  Award,
  Calendar,
  CheckCircle2,
  Sparkles,
  TrendingUp,
} from "lucide-react";

export function DashboardMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateY: -5 }}
      animate={{ opacity: 1, y: 0, rotateY: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="relative"
    >
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-blue-600/20 to-emerald-500/20 blur-2xl" />
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-card shadow-2xl">
        <div className="flex items-center gap-2 border-b border-white/5 bg-muted/30 px-4 py-3">
          <div className="flex gap-1.5">
            <div className="h-3 w-3 rounded-full bg-red-500/80" />
            <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
            <div className="h-3 w-3 rounded-full bg-green-500/80" />
          </div>
          <div className="mx-auto rounded-md bg-muted/50 px-16 py-1 text-xs text-muted-foreground">
            app.blumi.io/dashboard
          </div>
        </div>

        <div className="grid grid-cols-12 gap-3 p-4">
          <div className="col-span-3 space-y-2">
            {["Dashboard", "Universities", "Scholarships", "Roadmap", "AI Assistant"].map((item, i) => (
              <div
                key={item}
                className={`rounded-lg px-3 py-2 text-xs ${i === 0 ? "bg-blue-600/20 text-blue-400" : "text-muted-foreground"}`}
              >
                {item}
              </div>
            ))}
          </div>

          <div className="col-span-9 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Welcome back,</p>
                <p className="text-sm font-semibold">Amara Okafor</p>
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-emerald-400 text-xs font-bold text-white">
                A
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                { icon: GraduationCap, label: "Universities", value: "12", color: "text-blue-400" },
                { icon: Award, label: "Scholarships", value: "8", color: "text-emerald-400" },
                { icon: Calendar, label: "Deadlines", value: "4", color: "text-amber-400" },
              ].map(({ icon: Icon, label, value, color }) => (
                <div key={label} className="rounded-xl border border-white/5 bg-muted/20 p-3">
                  <Icon className={`mb-1 h-4 w-4 ${color}`} />
                  <p className="text-lg font-bold">{value}</p>
                  <p className="text-[10px] text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-white/5 bg-muted/20 p-3">
              <div className="mb-2 flex items-center gap-2">
                <Sparkles className="h-3 w-3 text-emerald-400" />
                <p className="text-xs font-medium">AI Recommendation</p>
              </div>
              <p className="text-[10px] text-muted-foreground">
                Based on your profile, MIT and University of Toronto are excellent matches.
              </p>
            </div>

            <div className="space-y-1.5">
              {["Write personal statement", "Upload transcript", "Schedule mentor session"].map((task, i) => (
                <div key={task} className="flex items-center gap-2 text-[10px]">
                  <CheckCircle2 className={`h-3 w-3 ${i === 0 ? "text-emerald-400" : "text-muted-foreground"}`} />
                  <span className={i === 0 ? "line-through text-muted-foreground" : ""}>{task}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-2">
              <TrendingUp className="h-3 w-3 text-emerald-400" />
              <p className="text-[10px] text-emerald-400">Profile 78% complete — almost there!</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Calendar,
  CheckSquare,
  Award,
  GraduationCap,
  Activity,
  TrendingUp,
  Zap,
  ArrowRight,
  Bookmark,
  Sparkles,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { GlassCard } from "@/components/shared/glass-card";
import {
  student,
  deadlines,
  tasks,
  scholarships,
  universities,
  recentActivity,
} from "@/data/mock-data";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 },
};

export default function DashboardPage() {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item}>
        <h1 className="text-2xl font-bold">Welcome back, {student.name.split(" ")[0]} 👋</h1>
        <p className="text-muted-foreground">Here&apos;s what&apos;s happening with your applications.</p>
      </motion.div>

      <motion.div variants={item} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Universities Saved", value: "12", icon: GraduationCap, color: "text-blue-400" },
          { label: "Scholarship Matches", value: "8", icon: Award, color: "text-emerald-400" },
          { label: "Upcoming Deadlines", value: "4", icon: Calendar, color: "text-amber-400" },
          { label: "Tasks Today", value: "3", icon: CheckSquare, color: "text-purple-400" },
        ].map((stat) => (
          <GlassCard key={stat.label} className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
              <stat.icon className={`h-8 w-8 ${stat.color} opacity-80`} />
            </div>
          </GlassCard>
        ))}
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3">
        <motion.div variants={item} className="lg:col-span-2 space-y-6">
          <Card className="border-white/5 bg-card/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base">
                <Calendar className="h-4 w-4 text-amber-400" />
                Upcoming Deadlines
              </CardTitle>
              <Link href="/dashboard/roadmap">
                <Button variant="ghost" size="sm">View all</Button>
              </Link>
            </CardHeader>
            <CardContent className="space-y-3">
              {deadlines.map((d) => (
                <div key={d.id} className="flex items-center justify-between rounded-xl border border-white/5 bg-muted/20 p-3">
                  <div>
                    <p className="font-medium text-sm">{d.title}</p>
                    <p className="text-xs text-muted-foreground">{d.date}</p>
                  </div>
                  <Badge variant={d.daysLeft < 30 ? "destructive" : "secondary"}>
                    {d.daysLeft} days
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-white/5 bg-card/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <CheckSquare className="h-4 w-4 text-purple-400" />
                Today&apos;s Tasks
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {tasks.map((t) => (
                <div key={t.id} className="flex items-center gap-3 rounded-lg p-2 hover:bg-muted/30">
                  <div className={`h-4 w-4 rounded border ${t.completed ? "bg-emerald-500 border-emerald-500" : "border-muted-foreground"}`} />
                  <span className={`text-sm flex-1 ${t.completed ? "line-through text-muted-foreground" : ""}`}>
                    {t.title}
                  </span>
                  <Badge variant="outline" className="text-xs">{t.priority}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-white/5 bg-card/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base">
                <GraduationCap className="h-4 w-4 text-blue-400" />
                Recommended Universities
              </CardTitle>
              <Link href="/dashboard/universities">
                <Button variant="ghost" size="sm">Browse all</Button>
              </Link>
            </CardHeader>
            <CardContent className="space-y-3">
              {universities.slice(0, 3).map((u) => (
                <div key={u.id} className="flex items-center gap-3 rounded-xl border border-white/5 bg-muted/20 p-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${u.logoColor} text-white font-bold`}>
                    {u.logo}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{u.name}</p>
                    <p className="text-xs text-muted-foreground">{u.country} · {u.acceptanceRate} acceptance</p>
                  </div>
                  <Button size="sm" variant="outline">Apply</Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item} className="space-y-6">
          <Card className="border-white/5 bg-card/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <TrendingUp className="h-4 w-4 text-emerald-400" />
                Profile Completion
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center">
                <div className="relative">
                  <svg className="h-32 w-32 -rotate-90">
                    <circle cx="64" cy="64" r="56" fill="none" stroke="currentColor" strokeWidth="8" className="text-muted/30" />
                    <circle
                      cx="64" cy="64" r="56" fill="none" stroke="url(#gradient)" strokeWidth="8"
                      strokeDasharray={`${student.profileCompletion * 3.52} 352`}
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#2563eb" />
                        <stop offset="100%" stopColor="#10b981" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-bold">{student.profileCompletion}%</span>
                  </div>
                </div>
              </div>
              <Link href="/dashboard/profile">
                <Button variant="outline" className="w-full mt-4" size="sm">
                  Complete profile <ArrowRight className="ml-2 h-3 w-3" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-white/5 bg-card/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Award className="h-4 w-4 text-emerald-400" />
                Scholarship Matches
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {scholarships.slice(0, 3).map((s) => (
                <div key={s.id} className="rounded-xl border border-white/5 bg-muted/20 p-3">
                  <p className="font-medium text-sm">{s.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">{s.coverage}</p>
                  <div className="flex items-center justify-between mt-2">
                    <Badge variant="outline" className="text-xs">{s.deadline}</Badge>
                    <Button size="sm" variant="ghost" className="h-7 text-xs">
                      <Bookmark className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-white/5 bg-card/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Activity className="h-4 w-4 text-blue-400" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentActivity.map((a) => (
                <div key={a.id} className="flex items-start gap-2 text-sm">
                  <div className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-500" />
                  <div>
                    <p>{a.action}</p>
                    <p className="text-xs text-muted-foreground">{a.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-blue-500/20 bg-gradient-to-br from-blue-600/10 to-emerald-500/10">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="h-4 w-4 text-emerald-400" />
                <p className="font-medium text-sm">Quick Actions</p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Link href="/dashboard/ai-assistant">
                  <Button variant="outline" size="sm" className="w-full text-xs h-8">
                    <Zap className="h-3 w-3 mr-1" /> Ask AI
                  </Button>
                </Link>
                <Link href="/dashboard/documents">
                  <Button variant="outline" size="sm" className="w-full text-xs h-8">
                    Upload Docs
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card className="border-white/5 bg-card/50">
            <CardHeader>
              <CardTitle className="text-base">Application Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { name: "MIT", progress: 65 },
                { name: "Stanford", progress: 45 },
                { name: "U of Toronto", progress: 80 },
              ].map((app) => (
                <div key={app.name}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{app.name}</span>
                    <span className="text-muted-foreground">{app.progress}%</span>
                  </div>
                  <Progress value={app.progress} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}

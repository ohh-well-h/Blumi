"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  Award,
  Map,
  Plane,
  FileText,
  BookOpen,
  FolderOpen,
  Users,
  ClipboardList,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";
import { features } from "@/data/mock-data";
import { GlassCard } from "@/components/shared/glass-card";

const iconMap: Record<string, LucideIcon> = {
  GraduationCap,
  Award,
  Map,
  Plane,
  FileText,
  BookOpen,
  FolderOpen,
  Users,
  ClipboardList,
  MessageCircle,
};

export function Features() {
  return (
    <section id="features" className="py-24 bg-muted/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything You Need
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            One platform for your entire study abroad journey.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon];
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <GlassCard className="h-full p-6">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/10">
                    <Icon className="h-5 w-5 text-blue-500" />
                  </div>
                  <h3 className="font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

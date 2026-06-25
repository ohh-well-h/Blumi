"use client";

import { motion } from "framer-motion";
import { MessageCircle, Calendar, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { GlassCard } from "@/components/shared/glass-card";
import { mentors } from "@/data/mock-data";

export default function MentorsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Mentor Marketplace</h1>
        <p className="text-muted-foreground">Connect with alumni and mentors from your dream universities.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {mentors.map((mentor, index) => (
          <motion.div
            key={mentor.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <GlassCard className="p-5 h-full flex flex-col">
              <div className="flex items-start gap-4">
                <Avatar className="h-14 w-14 ring-2 ring-blue-500/20">
                  <AvatarImage src={mentor.photo} alt={mentor.name} />
                  <AvatarFallback>{mentor.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="font-semibold">{mentor.name}</h3>
                  <p className="text-sm text-blue-400">{mentor.university}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="h-3 w-3 text-amber-400 fill-amber-400" />
                    <span className="text-xs">{mentor.rating}</span>
                    <span className="text-xs text-muted-foreground">· {mentor.sessions} sessions</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Major</span>
                  <span>{mentor.major}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Country</span>
                  <span>{mentor.country}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Languages</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {mentor.languages.map((lang) => (
                      <Badge key={lang} variant="outline" className="text-xs">{lang}</Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-4 flex gap-2">
                <Button size="sm" className="flex-1 bg-blue-600 hover:bg-blue-700">
                  <Calendar className="h-3 w-3 mr-1" /> Book Session
                </Button>
                <Button size="sm" variant="outline">
                  <MessageCircle className="h-3 w-3" />
                </Button>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

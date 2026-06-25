"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Bookmark, ExternalLink, Calendar, DollarSign } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/shared/glass-card";
import { scholarships } from "@/data/mock-data";

export default function ScholarshipsPage() {
  const [search, setSearch] = useState("");

  const filtered = scholarships.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.country.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Scholarship Finder</h1>
        <p className="text-muted-foreground">Discover scholarships matched to your profile.</p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search scholarships..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 bg-muted/30"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {filtered.map((s, index) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <GlassCard className="p-5 h-full flex flex-col">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold">{s.name}</h3>
                  <Badge variant="outline" className="mt-2">{s.country}</Badge>
                </div>
                <Button size="sm" variant="ghost">
                  <Bookmark className="h-4 w-4" />
                </Button>
              </div>

              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-amber-400" />
                  <span className="text-muted-foreground">Deadline:</span>
                  <span className="font-medium">{s.deadline}</span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-emerald-400" />
                  <span className="text-muted-foreground">Coverage:</span>
                  <span className="font-medium">{s.coverage}</span>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs mb-1">Eligibility</p>
                  <p>{s.eligibility}</p>
                </div>
              </div>

              <Button size="sm" className="mt-4 w-full bg-blue-600 hover:bg-blue-700">
                <ExternalLink className="h-3 w-3 mr-1" /> Apply Now
              </Button>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

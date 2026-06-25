"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Bookmark, ExternalLink, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GlassCard } from "@/components/shared/glass-card";
import { universities } from "@/data/mock-data";

export default function UniversitiesPage() {
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState("all");

  const filtered = universities.filter((u) => {
    const matchesSearch = u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.country.toLowerCase().includes(search.toLowerCase());
    const matchesCountry = country === "all" || u.country === country;
    return matchesSearch && matchesCountry;
  });

  const countries = [...new Set(universities.map((u) => u.country))];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">University Finder</h1>
        <p className="text-muted-foreground">Discover universities that match your profile and goals.</p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search universities..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-muted/30"
          />
        </div>
        <Select value={country} onValueChange={(v) => setCountry(v ?? "all")}>
          <SelectTrigger className="w-full sm:w-48">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Country" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Countries</SelectItem>
            {countries.map((c) => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((uni, index) => (
          <motion.div
            key={uni.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <GlassCard className="p-5 h-full flex flex-col">
              <div className="flex items-start gap-4">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${uni.logoColor} text-white font-bold text-lg`}>
                  {uni.logo}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">{uni.name}</h3>
                  <p className="text-sm text-muted-foreground">{uni.country}</p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                <div>
                  <p className="text-muted-foreground text-xs">Tuition</p>
                  <p className="font-medium">{uni.tuition}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs">Acceptance</p>
                  <p className="font-medium">{uni.acceptanceRate}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs">Major</p>
                  <p className="font-medium">{uni.major}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs">Language</p>
                  <p className="font-medium text-xs">{uni.language}</p>
                </div>
              </div>

              {uni.scholarshipAvailable && (
                <Badge className="mt-3 w-fit bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                  Scholarship Available
                </Badge>
              )}

              <div className="mt-auto pt-4 flex gap-2">
                <Button size="sm" className="flex-1 bg-blue-600 hover:bg-blue-700">
                  <ExternalLink className="h-3 w-3 mr-1" /> Apply
                </Button>
                <Button size="sm" variant="outline">
                  <Bookmark className="h-3 w-3" />
                </Button>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

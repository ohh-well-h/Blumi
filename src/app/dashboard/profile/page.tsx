"use client";

import { motion } from "framer-motion";
import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { student } from "@/data/mock-data";

export default function ProfilePage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Profile</h1>
          <p className="text-muted-foreground">Manage your academic information and preferences.</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Save className="h-4 w-4 mr-1" /> Save Changes
        </Button>
      </div>

      <Card className="border-white/5 bg-card/50">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20 ring-2 ring-blue-500/20">
              <AvatarImage src={student.avatar} alt={student.name} />
              <AvatarFallback>A</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-xl font-semibold">{student.name}</h2>
              <p className="text-muted-foreground">{student.email}</p>
              <Badge className="mt-2 bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                {student.profileCompletion}% Complete
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <Card className="border-white/5 bg-card/50">
          <CardHeader>
            <CardTitle className="text-base">Academic Information</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Country</Label>
              <Input defaultValue={student.country} className="bg-muted/30" />
            </div>
            <div className="space-y-2">
              <Label>GPA</Label>
              <Input defaultValue={student.gpa} className="bg-muted/30" />
            </div>
            <div className="space-y-2">
              <Label>SAT Score</Label>
              <Input defaultValue={String(student.sat)} className="bg-muted/30" />
            </div>
            <div className="space-y-2">
              <Label>TOEFL Score</Label>
              <Input defaultValue={String(student.toefl)} className="bg-muted/30" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>Languages</Label>
              <Input defaultValue={student.languages.join(", ")} className="bg-muted/30" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>Extracurriculars</Label>
              <Textarea
                defaultValue={student.extracurriculars.join("\n")}
                className="bg-muted/30 min-h-[80px]"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="border-white/5 bg-card/50">
          <CardHeader>
            <CardTitle className="text-base">Preferences</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Financial Need</Label>
              <Input defaultValue={student.financialNeed} className="bg-muted/30" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>Dream Countries</Label>
              <Input defaultValue={student.dreamCountries.join(", ")} className="bg-muted/30" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>Dream Universities</Label>
              <Input defaultValue={student.dreamUniversities.join(", ")} className="bg-muted/30" />
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

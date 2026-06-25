"use client";

import { motion } from "framer-motion";
import { Upload, CheckCircle2, FileText, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { documents } from "@/data/mock-data";

export default function DocumentsPage() {
  const totalProgress = Math.round(
    documents.reduce((acc, d) => acc + d.progress, 0) / documents.length
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Documents</h1>
          <p className="text-muted-foreground">Manage and track all your application documents.</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold gradient-text">{totalProgress}%</p>
          <p className="text-sm text-muted-foreground">Overall completion</p>
        </div>
      </div>

      <Progress value={totalProgress} className="h-2" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {documents.map((doc, index) => (
          <motion.div
            key={doc.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className="border-white/5 bg-card/50 h-full">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    {doc.completed ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    ) : doc.progress > 0 ? (
                      <AlertCircle className="h-5 w-5 text-amber-400" />
                    ) : (
                      <FileText className="h-5 w-5 text-muted-foreground" />
                    )}
                    <div>
                      <h3 className="font-semibold">{doc.name}</h3>
                      <Badge variant="outline" className="mt-1 text-xs">
                        {doc.completed ? "Complete" : doc.progress > 0 ? "In Progress" : "Not Started"}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Progress</span>
                    <span>{doc.progress}%</span>
                  </div>
                  <Progress value={doc.progress} className="h-1.5" />
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4 w-full"
                >
                  <Upload className="h-3 w-3 mr-1" />
                  {doc.completed ? "Replace" : "Upload"}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card className="border-white/5 bg-card/50">
        <CardHeader>
          <CardTitle className="text-base">Document Checklist</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2 sm:grid-cols-2">
            {documents.map((doc) => (
              <div key={doc.id} className="flex items-center gap-2 text-sm">
                <CheckCircle2 className={`h-4 w-4 ${doc.completed ? "text-emerald-400" : "text-muted-foreground"}`} />
                <span className={doc.completed ? "line-through text-muted-foreground" : ""}>{doc.name}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

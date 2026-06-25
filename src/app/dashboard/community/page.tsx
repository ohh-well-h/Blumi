"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, MessageCircle, Share2, Send, PartyPopper, HelpCircle, PenLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { communityPosts } from "@/data/mock-data";
import { cn } from "@/lib/utils";

const typeIcons = {
  celebration: PartyPopper,
  question: HelpCircle,
  update: PenLine,
};

const typeColors = {
  celebration: "text-emerald-400 bg-emerald-500/10",
  question: "text-blue-400 bg-blue-500/10",
  update: "text-purple-400 bg-purple-500/10",
};

export default function CommunityPage() {
  const [newPost, setNewPost] = useState("");

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold">Community</h1>
        <p className="text-muted-foreground">Connect with students pursuing their study abroad dreams.</p>
      </div>

      <Card className="border-white/5 bg-card/50">
        <CardContent className="p-4">
          <Textarea
            placeholder="Share an update, ask a question, or celebrate an acceptance..."
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            className="bg-muted/30 border-0 resize-none min-h-[80px]"
          />
          <div className="flex justify-end mt-3">
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700" disabled={!newPost.trim()}>
              <Send className="h-3 w-3 mr-1" /> Post
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {communityPosts.map((post, index) => {
          const TypeIcon = typeIcons[post.type as keyof typeof typeIcons];
          const colorClass = typeColors[post.type as keyof typeof typeColors];
          return (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="border-white/5 bg-card/50">
                <CardContent className="p-5">
                  <div className="flex items-start gap-3">
                    <Avatar>
                      <AvatarImage src={post.avatar} alt={post.author} />
                      <AvatarFallback>{post.author[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm">{post.author}</span>
                        <span className="text-xs text-muted-foreground">· {post.country}</span>
                        <span className="text-xs text-muted-foreground">· {post.time}</span>
                        <Badge className={cn("text-xs ml-auto", colorClass)}>
                          <TypeIcon className="h-3 w-3 mr-1" />
                          {post.type}
                        </Badge>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed">{post.content}</p>
                      <div className="mt-4 flex items-center gap-4">
                        <Button variant="ghost" size="sm" className="text-muted-foreground h-8">
                          <Heart className="h-4 w-4 mr-1" /> {post.likes}
                        </Button>
                        <Button variant="ghost" size="sm" className="text-muted-foreground h-8">
                          <MessageCircle className="h-4 w-4 mr-1" /> {post.comments}
                        </Button>
                        <Button variant="ghost" size="sm" className="text-muted-foreground h-8">
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

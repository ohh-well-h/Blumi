"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Search, Menu } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "@/components/theme-toggle";
import { student } from "@/data/mock-data";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  LayoutDashboard,
  GraduationCap,
  Award,
  Map,
  FolderOpen,
  Users,
  MessageCircle,
  Sparkles,
  Settings,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";

const mobileNav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/universities", label: "Universities", icon: GraduationCap },
  { href: "/dashboard/scholarships", label: "Scholarships", icon: Award },
  { href: "/dashboard/roadmap", label: "Roadmap", icon: Map },
  { href: "/dashboard/documents", label: "Documents", icon: FolderOpen },
  { href: "/dashboard/mentors", label: "Mentors", icon: Users },
  { href: "/dashboard/community", label: "Community", icon: MessageCircle },
  { href: "/dashboard/ai-assistant", label: "AI Assistant", icon: Sparkles },
  { href: "/dashboard/profile", label: "Profile", icon: User },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function TopNav() {
  const pathname = usePathname();

  return (
    <header className="flex h-16 items-center justify-between border-b border-white/5 bg-background/80 backdrop-blur-xl px-4 lg:px-6">
      <div className="flex items-center gap-4">
        <Sheet>
          <SheetTrigger className="lg:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 p-0">
            <div className="flex h-16 items-center gap-2 border-b border-white/5 px-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-emerald-500">
                <span className="text-sm font-bold text-white">B</span>
              </div>
              <span className="font-semibold">Blumi</span>
            </div>
            <nav className="space-y-1 p-3">
              {mobileNav.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link key={item.href} href={item.href}>
                    <div
                      className={cn(
                        "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm",
                        isActive ? "bg-blue-600/15 text-blue-400" : "text-muted-foreground"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </div>
                  </Link>
                );
              })}
            </nav>
          </SheetContent>
        </Sheet>

        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search universities, scholarships..."
            className="w-64 bg-muted/30 pl-9 lg:w-80"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <ThemeToggle />
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-blue-500" />
        </Button>
        <Link href="/dashboard/profile">
          <Avatar className="h-8 w-8 cursor-pointer ring-2 ring-blue-500/20">
            <AvatarImage src={student.avatar} alt={student.name} />
            <AvatarFallback>A</AvatarFallback>
          </Avatar>
        </Link>
      </div>
    </header>
  );
}

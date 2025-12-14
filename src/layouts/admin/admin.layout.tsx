"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Briefcase,
  Users,
  Settings,
  BarChart3,
  FileText,
  Globe,
  Bell,
  Search,
  Menu,
  X,
  Shield,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Plus,
  Building2,
  Home,
} from "lucide-react";
import { Button } from "@/components/ui/shadcn/button";
import { Input } from "@/components/ui/shadcn/input";
import { Badge } from "@/components/ui/shadcn/badge";
import { Sheet, SheetContent } from "@/components/ui/shadcn/sheet";
import { cn } from "@/lib/utils";
import { NavigationItem } from "@/types/test.type";
import { ModeToggle } from "../../components/ui/customs/toggle-them";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/shadcn/avatar";
import Routes from "@/routes";

const NAVIGATION_ITEMS: NavigationItem[] = [
  { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/admin/jobs", icon: Briefcase, label: "Jobs Management", badge: 15 },
  { href: "/admin/users", icon: Users, label: "Users", badge: 120 },
  { href: "/admin/company", icon: Building2, label: "Companies", badge: 6 },
  { href: "/admin/analytics", icon: BarChart3, label: "Analytics" },
  { href: "/admin/blog", icon: FileText, label: "Blog Posts", badge: 5 },
  { href: "/admin/social", icon: Globe, label: "Social Media" },
  { href: "/admin/settings", icon: Settings, label: "Settings" },
];

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const pathname = usePathname();

  const NavigationContent = () => (
    <nav className="space-y-2">
      {NAVIGATION_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-target",
              isActive
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            )}
          >
            <Icon className="h-4 w-4" />
            <span className="font-mono">{item.label}</span>
            {item.badge && (
              <Badge
                variant={isActive ? "secondary" : "default"}
                className="ml-auto font-mono"
              >
                {item.badge}
              </Badge>
            )}
          </Link>
        );
      })}
    </nav>
  );
  const ProfileCard = () => (
    <div className="p-4 bg-card rounded-lg border">
      <div className="space-y-3">
        <div className="flex items-center space-x-2">
          <Shield className="h-5 w-5 text-primary" />
          <h3 className="font-semibold font-mono">Admin Panel</h3>
        </div>
        <p className="text-sm text-muted-foreground">System Administrator</p>
        <div className="grid grid-cols-2 gap-3 text-xs font-mono">
          <div>
            <span className="text-muted-foreground">Total Jobs:</span>
            <span className="ml-1 font-bold text-primary">156</span>
          </div>
          <div>
            <span className="text-muted-foreground">Active Users:</span>
            <span className="ml-1 font-bold text-green-600">1,245</span>
          </div>
          <div>
            <span className="text-muted-foreground">Companies:</span>
            <span className="ml-1 font-bold text-blue-600">89</span>
          </div>
          <div>
            <span className="text-muted-foreground">Posts:</span>
            <span className="ml-1 font-bold text-purple-600">324</span>
          </div>
        </div>

        {/* Social Media Quick Actions */}
        <div className="pt-3 border-t">
          <p className="text-xs font-medium text-muted-foreground mb-2">
            Social Media
          </p>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" className="h-8 w-8 p-0">
              <Facebook className="h-4 w-4 text-blue-600" />
            </Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0">
              <Twitter className="h-4 w-4 text-sky-500" />
            </Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0">
              <Linkedin className="h-4 w-4 text-blue-700" />
            </Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0">
              <Instagram className="h-4 w-4 text-pink-500" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Top Header */}
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur">
        <div className="flex h-16 items-center justify-between px-4 lg:px-6">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <div className="flex items-center space-x-3">
              <Link href={Routes.home} className="cursor-target">
                <Avatar className="h-8 w-8 ring-2 ring-primary/20 cursor-target">
                  <AvatarImage
                    src="https://github.com/shadcn.png"
                    alt="IT Job"
                  />
                  <AvatarFallback className="bg-gradient-to-br from-sky-400 to-purple-600 text-white font-semibold">
                    IJ
                  </AvatarFallback>
                </Avatar>
              </Link>
              <Link
                href={Routes.home}
                className="flex items-center space-x-1 cursor-target"
              >
                <h1 className="text-xl font-bold">
                  <span className="bg-gradient-to-r from-sky-500 to-purple-600 bg-clip-text text-transparent">
                    IT
                  </span>
                  <span className="text-muted-foreground">-</span>
                  <span className="bg-gradient-to-r from-purple-600 to-fuchsia-500 bg-clip-text text-transparent">
                    Job
                  </span>
                </h1>
              </Link>
            </div>
          </div>
          <div className="flex-1 max-w-md mx-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search users, jobs, posts..."
                className="pl-10 font-mono text-sm"
              />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="h-5 w-5" />
              <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs">
                5
              </Badge>
            </Button>
            <Button variant="outline" size="sm" className="font-mono">
              <Plus className="h-4 w-4 mr-2" />
              New Post
            </Button>
            
            {/* Back to Home */}
            <Link href={Routes.home}>
              <Button variant="ghost" size="sm" className="font-mono">
                <Home className="h-4 w-4 mr-2" />
                Home
              </Button>
            </Link>

            <ModeToggle />
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 border-r bg-muted/10">
          <div className="p-6 space-y-6">
            <ProfileCard />
            <NavigationContent />
          </div>
        </aside>

        {/* Mobile Sidebar */}
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetContent side="left" className="w-64 p-0">
            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold font-mono flex items-center space-x-2">
                  <Shield className="h-5 w-5 text-primary" />
                  <span>Admin Portal</span>
                </h2>
              </div>
              <ProfileCard />
              <NavigationContent />
            </div>
          </SheetContent>
        </Sheet>

        {/* Main Content */}
        <main className="flex-1 overflow-hidden">
          <div className="p-6 lg:p-8 max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}

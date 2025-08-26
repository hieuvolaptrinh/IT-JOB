"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Briefcase,
  Users,
  GitBranch,
  MessageSquare,
  Settings,
  Bell,
  Search,
  Menu,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

interface NavigationItem {
  href: string;
  icon: React.ReactNode;
  label: string;
  badge?: number;
}

const navigationItems: NavigationItem[] = [
  {
    href: "/hr",
    icon: <LayoutDashboard className="h-4 w-4" />,
    label: "Dashboard",
  },
  {
    href: "/hr/jobs",
    icon: <Briefcase className="h-4 w-4" />,
    label: "Jobs",
    badge: 3,
  },
  {
    href: "/hr/candidates",
    icon: <Users className="h-4 w-4" />,
    label: "Candidates",
    badge: 8,
  },
  {
    href: "/hr/pipeline",
    icon: <GitBranch className="h-4 w-4" />,
    label: "Pipeline",
  },
  {
    href: "/hr/messages",
    icon: <MessageSquare className="h-4 w-4" />,
    label: "Messages",
    badge: 2,
  },
  {
    href: "/hr/settings",
    icon: <Settings className="h-4 w-4" />,
    label: "Settings",
  },
];

function NavigationLink({
  item,
  isActive,
}: {
  item: NavigationItem;
  isActive: boolean;
}) {
  return (
    <Link
      href={item.href}
      className={cn(
        "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
        isActive
          ? "bg-primary text-primary-foreground"
          : "text-muted-foreground hover:text-foreground hover:bg-muted"
      )}
    >
      {item.icon}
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
}

function SideNavigation() {
  const pathname = usePathname();

  return (
    <nav className="space-y-2">
      {navigationItems.map((item) => (
        <NavigationLink
          key={item.href}
          item={item}
          isActive={pathname === item.href}
        />
      ))}
    </nav>
  );
}

function TopHeader({ onMobileMenuToggle }: { onMobileMenuToggle: () => void }) {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center justify-between px-4 lg:px-6">
        {/* Left side */}
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden"
            onClick={onMobileMenuToggle}
          >
            <Menu className="h-5 w-5" />
          </Button>

          <div className="hidden lg:flex items-center space-x-2">
            <h1 className="text-xl font-bold">
              HR
              <span className="bg-gradient-to-r from-sky-500 to-purple-600 bg-clip-text text-transparent">
                IT
              </span>
              <span className="text-muted-foreground">-</span>
              <span className="bg-gradient-to-r from-purple-600 to-fuchsia-500 bg-clip-text text-transparent">
                Job
              </span>
            </h1>
          </div>
        </div>

        {/* Center - Search */}
        <div className="flex-1 max-w-md mx-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search candidates, jobs..."
              className="pl-10 font-mono text-sm"
            />
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" className="relative">
            <Bell className="h-5 w-5" />
            <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs">
              3
            </Badge>
          </Button>
          <Button className="font-mono">Post Job</Button>
        </div>
      </div>
    </header>
  );
}

export function HRLayout({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Top Header */}
      <TopHeader onMobileMenuToggle={() => setMobileMenuOpen(true)} />

      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 border-r bg-muted/10">
          <div className="p-6 space-y-6">
            {/* User Profile Card */}
            <div className="p-4 bg-card rounded-lg border">
              <div className="space-y-2">
                <h3 className="font-semibold font-mono">HR Team</h3>
                <p className="text-sm text-muted-foreground">
                  Talent Acquisition
                </p>
                <div className="flex space-x-4 text-xs font-mono">
                  <div>
                    <span className="text-muted-foreground">Jobs:</span>
                    <span className="ml-1 font-bold">12</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Candidates:</span>
                    <span className="ml-1 font-bold">245</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <SideNavigation />
          </div>
        </aside>

        {/* Mobile Sidebar */}
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetContent side="left" className="w-64 p-0">
            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold font-mono">HR Portal</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              {/* User Profile Card */}
              <div className="p-4 bg-card rounded-lg border">
                <div className="space-y-2">
                  <h3 className="font-semibold font-mono">HR Team</h3>
                  <p className="text-sm text-muted-foreground">
                    Talent Acquisition
                  </p>
                  <div className="flex space-x-4 text-xs font-mono">
                    <div>
                      <span className="text-muted-foreground">Jobs:</span>
                      <span className="ml-1 font-bold">12</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Candidates:</span>
                      <span className="ml-1 font-bold">245</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <SideNavigation />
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

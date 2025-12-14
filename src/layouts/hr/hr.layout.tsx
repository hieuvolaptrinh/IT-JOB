"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Briefcase,
  Users,
  GitBranch,
  Bell,
  Search,
  Menu,
  X,
  Building2,
  Home,
} from "lucide-react";
import { Button } from "@/components/ui/shadcn/button";
import { Input } from "@/components/ui/shadcn/input";
import { Badge } from "@/components/ui/shadcn/badge";
import { Sheet, SheetContent } from "@/components/ui/shadcn/sheet";
import { cn } from "@/lib/utils";
import { NavigationItem } from "@/types/test.type";
import { ModeToggle } from "@/components/ui/customs/toggle-them";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/shadcn/avatar";

import Routes from "@/routes";
import { jobApi } from "@/apis/job.api";
import { applicationApi } from "@/apis/application.api";

const BASE_NAVIGATION_ITEMS: NavigationItem[] = [
  { href: "/hr", icon: LayoutDashboard, label: "Bảng Điều Khiển" },
  { href: "/hr/jobs", icon: Briefcase, label: "Công Việc" },
  { href: "/hr/candidates", icon: Users, label: "Ứng Viên" },
  { href: "/hr/infor", icon: Building2, label: "Thông Tin Công Ty" },
];

export function HRLayout({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [jobCount, setJobCount] = React.useState(0);
  const [candidateCount, setCandidateCount] = React.useState(0);
  const [notificationCount, setNotificationCount] = React.useState(0);
  const [companyName, setCompanyName] = React.useState("Đội ngũ HR");
  const [companyAvatar, setCompanyAvatar] = React.useState("");
  const pathname = usePathname();

  // Fetch dynamic data
  React.useEffect(() => {
    const fetchData = async () => {
      try {
        const token = "your-token-here"; // TODO: Get from auth context
        const companyId = 1; // TODO: Get from auth context

        // Fetch jobs count
        const jobsResponse = await jobApi.getByCompany(companyId, 1, 1, token);
        setJobCount(jobsResponse.totalItems || 0);

        // Fetch candidates count
        const candidatesResponse = await applicationApi.getByCompany(companyId, 1, 1, token);
        setCandidateCount(candidatesResponse.totalItems || 0);

        // TODO: Fetch company info and notifications
        // const companyInfo = await companyApi.getById(companyId, token);
        // setCompanyName(companyInfo.name);
        // setCompanyAvatar(companyInfo.avatar);
        // setNotificationCount(notifications.length);
      } catch (error) {
        console.error("Error fetching layout data:", error);
      }
    };

    fetchData();
  }, []);

  // Dynamic navigation items with badges
  const navigationItems = BASE_NAVIGATION_ITEMS.map(item => {
    if (item.href === "/hr/jobs") {
      return { ...item, badge: jobCount > 0 ? jobCount : undefined };
    }
    if (item.href === "/hr/candidates") {
      return { ...item, badge: candidateCount > 0 ? candidateCount : undefined };
    }
    return item;
  });

  // Navigation Component
  const NavigationContent = () => (
    <nav className="space-y-2">
      {navigationItems.map((item) => {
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
      <div className="space-y-2">
        <h3 className="font-semibold font-mono">{companyName}</h3>
        <p className="text-sm text-muted-foreground">Tuyển Dụng Nhân Tài</p>
        <div className="flex space-x-4 text-xs font-mono">
          <div>
            <span className="text-muted-foreground">Công việc:</span>
            <span className="ml-1 font-bold">{jobCount}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Ứng viên:</span>
            <span className="ml-1 font-bold">{candidateCount}</span>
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
                placeholder="Tìm kiếm ứng viên, công việc..."
                className="pl-10 font-mono text-sm"
              />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="h-5 w-5" />
              {notificationCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs">
                  {notificationCount}
                </Badge>
              )}
            </Button>
            <Link href="/hr/jobs/create">
              <Button className="font-mono">Đăng Tin</Button>
            </Link>
            
            {/* Back to Home */}
            <Link href={Routes.home}>
              <Button variant="outline" size="sm" className="font-mono">
                <Home className="h-4 w-4 mr-2" />
                Trang chủ
              </Button>
            </Link>
            
            {/* Theme Toggle */}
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
                <h2 className="text-lg font-bold font-mono">Cổng HR</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <X className="h-5 w-5" />
                </Button>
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

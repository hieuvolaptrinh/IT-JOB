"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Briefcase,
  Bookmark,
  MessageSquare,
  Settings,
  Bell,
  Search,
  Menu,
  Home,
  LogOut,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/shadcn/button";
import { Input } from "@/components/ui/shadcn/input";
import { Badge } from "@/components/ui/shadcn/badge";
import { Sheet, SheetContent } from "@/components/ui/shadcn/sheet";
import { cn } from "@/lib/utils";
import { ModeToggle } from "@/components/ui/customs/toggle-them";
import { ScrollArea } from "@/components/ui/shadcn/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/shadcn/avatar";
import Routes from "@/routes";
import { useAuth } from "@/providers/auth.provider";

const sidebarItems = [
  { title: "Tổng quan", href: Routes.dashboard, icon: LayoutDashboard },
  { title: "Hồ sơ / CV", href: Routes.dashboardResume, icon: FileText },
  { title: "Việc đã ứng tuyển", href: Routes.dashboardAppliedJobs, icon: Briefcase },
  { title: "Việc đã lưu", href: Routes.dashboardSavedJobs, icon: Bookmark },
  { title: "Tin nhắn", href: Routes.dashboardMessages, icon: MessageSquare },
  { title: "Cài đặt", href: Routes.dashboardSettings, icon: Settings },
];

export function UserDashboardLayout({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const NavigationContent = () => (
    <nav className="space-y-1">
      {sidebarItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setMobileMenuOpen(false)}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
              isActive
                ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/25"
                : "text-muted-foreground hover:text-foreground hover:bg-accent"
            )}
          >
            <Icon className="h-4 w-4 flex-shrink-0" />
            <span>{item.title}</span>
          </Link>
        );
      })}
    </nav>
  );

  const ProfileCard = () => (
    <div className="p-4 bg-gradient-to-br from-blue-500/15 to-indigo-500/15 rounded-xl border border-blue-500/20">
      <div className="flex items-center gap-3">
        <Avatar className="h-12 w-12 ring-2 ring-blue-500/30">
          <AvatarImage src={user?.avatar || ""} />
          <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-bold">
            {user?.fullName?.charAt(0) || "U"}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold truncate">{user?.fullName || "Người dùng"}</h3>
          <p className="text-xs text-muted-foreground truncate">{user?.email || "user@example.com"}</p>
        </div>
      </div>
    </div>
  );

  const SidebarFooter = () => (
    <div className="p-4 space-y-3 border-t bg-gradient-to-t from-blue-500/15 to-transparent">
      {/* Theme Toggle */}
      <div className="flex items-center justify-between px-2">
        <span className="text-sm text-muted-foreground">Giao diện</span>
        <ModeToggle />
      </div>
      
      {/* Back to Home */}
      <Button variant="outline" className="w-full justify-start gap-3" asChild>
        <Link href={Routes.home}>
          <Home className="h-4 w-4" />
          <span>Về trang chủ</span>
        </Link>
      </Button>
      
      {/* Logout */}
      <Button 
        variant="ghost" 
        className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
        onClick={logout}
      >
        <LogOut className="h-4 w-4" />
        <span>Đăng xuất</span>
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Top Header - Same style as Admin/HR */}
      <header className="sticky top-0 z-40 w-full border-b bg-gradient-to-r from-blue-500/20 via-indigo-500/15 to-violet-500/20 backdrop-blur-xl">
        <div className="flex h-16 items-center justify-between px-4 lg:px-6">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-3">
              <Link href={Routes.home}>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-bold shadow-lg shadow-blue-500/25">
                  IJ
                </div>
              </Link>
              <div className="hidden sm:block">
                <h1 className="text-lg font-bold">
                  <span className="bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
                    IT-Job
                  </span>
                  <span className="text-muted-foreground"> Dashboard</span>
                </h1>
              </div>
            </div>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-md mx-4 hidden md:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Tìm kiếm công việc, CV..."
                className="pl-10 bg-background/50 border-muted-foreground/20"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-blue-500 text-[10px] text-white flex items-center justify-center font-bold">
                3
              </span>
            </Button>
            
            {/* User Avatar */}
            <Avatar className="h-8 w-8 ring-2 ring-blue-500/30 hidden sm:flex">
              <AvatarImage src={user?.avatar || ""} />
              <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white text-sm font-bold">
                {user?.fullName?.charAt(0) || "U"}
              </AvatarFallback>
            </Avatar>
            
            <ModeToggle />
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex lg:flex-col w-64 border-r bg-gradient-to-b from-blue-500/15 via-indigo-500/10 to-background backdrop-blur-md h-[calc(100vh-4rem)] sticky top-16">
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-6">
              <ProfileCard />
              <NavigationContent />
            </div>
          </ScrollArea>
          <SidebarFooter />
        </aside>

        {/* Mobile Sidebar */}
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetContent side="left" className="w-72 p-0 bg-gradient-to-b from-blue-500/25 via-indigo-500/15 to-background/95 backdrop-blur-xl border-r-blue-500/30">
            <div className="flex flex-col h-full">
              <div className="p-4 border-b bg-gradient-to-r from-blue-500/20 to-indigo-500/20">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-bold">
                    IJ
                  </div>
                  <div>
                    <h2 className="font-bold">Dashboard</h2>
                    <p className="text-xs text-muted-foreground">Quản lý tài khoản</p>
                  </div>
                </div>
              </div>
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-6">
                  <ProfileCard />
                  <NavigationContent />
                </div>
              </ScrollArea>
              <SidebarFooter />
            </div>
          </SheetContent>
        </Sheet>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="p-6 lg:p-8 max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}

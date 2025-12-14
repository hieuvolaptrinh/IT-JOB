"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/shadcn/button";
import { ModeToggle } from "@/components/ui/customs/toggle-them";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/shadcn/sheet";
import {
  FileText,
  Briefcase,
  Bookmark,
  MessageSquare,
  Settings,
  LayoutDashboard,
  Menu,
  X,
  Home,
  LogOut,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Routes from "@/routes";
import { useState } from "react";
import { ScrollArea } from "@/components/ui/shadcn/scroll-area";

const sidebarItems = [
  {
    title: "Tổng quan",
    href: Routes.dashboard,
    icon: LayoutDashboard,
  },
  {
    title: "Hồ sơ / CV",
    href: Routes.dashboardResume,
    icon: FileText,
  },
  {
    title: "Việc đã ứng tuyển",
    href: Routes.dashboardAppliedJobs,
    icon: Briefcase,
  },
  {
    title: "Việc đã lưu",
    href: Routes.dashboardSavedJobs,
    icon: Bookmark,
  },
  {
    title: "Tin nhắn",
    href: Routes.dashboardMessages,
    icon: MessageSquare,
  },
  {
    title: "Cài đặt",
    href: Routes.dashboardSettings,
    icon: Settings,
  },
];

export default function UserDashboardSidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const SidebarContent = () => (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex h-16 items-center border-b px-6">
        <Link href={Routes.home} className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
            IJ
          </div>
          <span className="font-bold text-lg">Dashboard</span>
        </Link>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 px-3 py-4">
        <div className="space-y-1">
          {sidebarItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Button
                key={item.href}
                variant={isActive ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-start gap-3",
                  isActive && "bg-primary/10 text-primary hover:bg-primary/20"
                )}
                asChild
              >
                <Link href={item.href} onClick={() => setOpen(false)}>
                  <item.icon className="h-5 w-5" />
                  <span>{item.title}</span>
                </Link>
              </Button>
            );
          })}
        </div>
      </ScrollArea>

      {/* Footer */}
      <div className="border-t p-4 space-y-3">
        {/* Theme Toggle */}
        <div className="flex items-center justify-between px-2">
          <span className="text-sm text-muted-foreground">Giao diện</span>
          <ModeToggle />
        </div>
        
        {/* Back to Home */}
        <Button
          variant="outline"
          className="w-full justify-start gap-3"
          asChild
        >
          <Link href={Routes.home}>
            <Home className="h-5 w-5" />
            <span>Về trang chủ</span>
          </Link>
        </Button>
        
        {/* Logout */}
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive"
          asChild
        >
          <Link href={Routes.home}>
            <LogOut className="h-5 w-5" />
            <span>Đăng xuất</span>
          </Link>
        </Button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Sidebar */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button size="icon" variant="outline" className="bg-background">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0">
            <SidebarContent />
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col border-r bg-background">
        <SidebarContent />
      </aside>
    </>
  );
}

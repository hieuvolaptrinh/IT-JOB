"use client";

import { Button } from "@/components/ui/shadcn/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/shadcn/navigation-menu";
import { useState, useEffect } from "react";

import {
  Menu,
  User,
  FileText,
  Briefcase,
  Bookmark,
  MessageSquare,
  Settings,
  LogOut,
} from "lucide-react";
import Link from "next/link";
import * as React from "react";
import { ModeToggle } from "../../components/ui/customs/toggle-them";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/shadcn/sheet";
import { Input } from "@/components/ui/shadcn/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/shadcn/dropdown-menu";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/shadcn/avatar";

import Routes from "@/routes";
import { useAuth } from "@/providers/auth.provider";

const UserHeader = () => {
  const [scrolled, setScrolled] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigationItems = [
    {
      title: "Trang chủ",
      href: "/home",
    },
    {
      title: "Công việc",
      href: "/jobs",
    },
    {
      title: "Cộng đồng",
      href: "#",
      items: [
        {
          title: "Hỏi đáp",
          href: "/QA",
        },
        {
          title: "Chia sẽ kinh nghiệm",
          href: "/blog",
        },
      ],
    },
    {
      title: "Công ty",
      href: "/companies",
    },
  ];

  return (
    <>
      <header
        className={`
    container fixed top-2 left-1/2 translate-x-[-50%] z-50 
    w-[95%] md:w-full max-w-[1200px] px-4 rounded-2xl shadow-md border border-border/40 backdrop-blur-lg
    transition-all duration-300
    ${scrolled ? "dark:bg-white/20 shadow-lg bg-black/20" : "bg-background/50"}
  `}
      >
        <div className="flex h-14 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <Link
              href={Routes.home}
              className="cursor-target flex items-center gap-2"
            >
              <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold shadow-sm">
                IJ
              </div>
              <h1 className="text-lg font-bold tracking-tight">
                <span className="text-foreground">IT</span>
                <span className="text-primary">-Job</span>
              </h1>
            </Link>
          </div>
          {/* pc*/}
          <NavigationMenu className="hidden lg:flex" viewport={false}>
            <NavigationMenuList className="flex space-x-1 ">
              {navigationItems.map((item) => (
                <React.Fragment key={item.title}>
                  {!item.items || item.items.length === 0 ? (
                    <NavigationMenuItem className="cursor-target">
                      <NavigationMenuLink asChild>
                        <Link
                          href={item.href}
                          className="group inline-flex h-9 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50"
                        >
                          {item.title}
                        </Link>
                      </NavigationMenuLink>
                    </NavigationMenuItem>
                  ) : (
                    <NavigationMenuItem className="cursor-target">
                      <NavigationMenuTrigger className="h-9 px-4 py-2 text-sm font-medium transition-colors bg-transparent hover:bg-accent hover:text-accent-foreground data-[state=open]:bg-accent/50">
                        {item.title}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <div className="grid w-[300px] gap-1 p-4">
                          {item.items.map((subItem) => (
                            <NavigationMenuLink key={subItem.title} asChild>
                              <Link
                                href={subItem.href}
                                className="block select-none space-y-1 cursor-target rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                              >
                                <div className="text-sm font-medium">
                                  {subItem.title}
                                </div>
                              </Link>
                            </NavigationMenuLink>
                          ))}
                        </div>
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                  )}
                </React.Fragment>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
          <div className="w-full sm:w-[30%] items-center gap-2 hidden sm:flex lg:hidden">
            <Input
              type="text"
              className="h-9 shadow-sm"
              placeholder="Tìm kiếm..."
            />
          </div>

          {/* Right side - Auth buttons and theme toggle */}
          <div className="flex items-center space-x-3">
            {/* Desktop Auth Buttons or User Menu */}
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="cursor-target relative h-9 w-9 rounded-full"
                  >
                    <Avatar className="h-9 w-9">
                      <AvatarImage src={user?.avatar} alt={user?.fullName} />
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {user?.fullName?.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {user?.fullName}
                      </p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {user?.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link
                      href={Routes.profile}
                      className="cursor-target flex items-center"
                    >
                      <User className="mr-2 h-4 w-4" />
                      <span>Trang cá nhân</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link
                      href={Routes.dashboardResume}
                      className="cursor-target flex items-center"
                    >
                      <FileText className="mr-2 h-4 w-4" />
                      <span>Hồ sơ / CV</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link
                      href={Routes.dashboardAppliedJobs}
                      className="cursor-target flex items-center"
                    >
                      <Briefcase className="mr-2 h-4 w-4" />
                      <span>Việc đã ứng tuyển</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link
                      href={Routes.dashboardSavedJobs}
                      className="cursor-target flex items-center"
                    >
                      <Bookmark className="mr-2 h-4 w-4" />
                      <span>Việc đã lưu</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link
                      href={Routes.dashboardMessages}
                      className="cursor-target flex items-center"
                    >
                      <MessageSquare className="mr-2 h-4 w-4" />
                      <span>Tin nhắn</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link
                      href={Routes.dashboardSettings}
                      className="cursor-target flex items-center"
                    >
                      <Settings className="mr-2 h-4 w-4" />
                      <span>Cài đặt</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={logout}
                    className="cursor-target text-destructive focus:text-destructive"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Đăng xuất</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="hidden sm:flex items-center space-x-2">
                <Button
                  className="cursor-target h-9 px-4"
                  variant="ghost"
                  size="sm"
                  asChild
                >
                  <Link href="/login">Đăng nhập</Link>
                </Button>
                <Button
                  className="cursor-target h-9 px-4 shadow-sm"
                  size="sm"
                  asChild
                >
                  <Link href="/register">Đăng ký</Link>
                </Button>
              </div>
            )}

            <ModeToggle />

            {/* mobile */}
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden cursor-target"
                >
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[300px] sm:w-[400px] pt-10"
              >
                <div className="flex w-full max-w-sm items-center gap-2">
                  <Input
                    type="text"
                    className="shadow-md shadow-primary/50"
                    placeholder="Nhập từ khóa"
                  />
                  <Button type="submit" variant="default">
                    Tìm kiếm
                  </Button>
                </div>
                <div className="flex flex-col space-y-4 mt-8">
                  <div className="flex flex-col space-y-2 sm:hidden">
                    <Button
                      className="cursor-target"
                      variant="destructive"
                      asChild
                    >
                      <Link href="/login">Đăng nhập</Link>
                    </Button>
                    <Button className="cursor-target" asChild>
                      <Link href="/signup">Đăng ký</Link>
                    </Button>
                  </div>

                  <div className="flex flex-col space-y-4">
                    {navigationItems.map((item) => (
                      <div key={item.title} className="space-y-2">
                        <Link key={item.title} href={item.href}>
                          <h3 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">
                            {item.title}
                          </h3>
                        </Link>
                        <div className="flex flex-col space-y-1 pl-4">
                          {item.items &&
                            item.items.map((subItem) => (
                              <Link
                                key={subItem.title}
                                href={subItem.href}
                                className="text-bold text-sm transition-colors hover:text-foreground/80 text-foreground/60"
                              >
                                {subItem.title}
                              </Link>
                            ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
};

export default UserHeader;

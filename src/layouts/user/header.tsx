"use client";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/shadcn/avatar";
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

import { Menu } from "lucide-react";
import Link from "next/link";
import * as React from "react";
import { ModeToggle } from "../../components/ui/customs/toggle-them";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/shadcn/sheet";
import { Input } from "@/components/ui/shadcn/input";

import Routes from "@/routes";

const UserHeader = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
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
      title: "Home Page",
      href: "/home",
    },
    {
      title: "Blog",
      href: "/home",
    },
    {
      title: "Tools",
      href: "/tools",
      items: [
        { title: "Create CV", href: "/tools/create-cv" },
        { title: "Hiring Now", href: "/tools/hiring-now" },
        { title: "Startups", href: "/tools/startups" },
      ],
    },
    {
      title: "Resources",
      href: "/resources",
      items: [
        { title: "Blog", href: "/blog" },
        { title: "Career Tips", href: "/career-tips" },
        { title: "Interview Prep", href: "/interview-prep" },
      ],
    },
    {
      title: "About",
      href: "/about",
      items: [
        { title: "About Us", href: "/about" },
        { title: "Contact", href: "/contact" },
        { title: "FAQ", href: "/faq" },
      ],
    },
  ];

  return (
    <>
      <header
        className={`
    container fixed top-0 left-1/2 translate-x-[-50%] z-50 
    md:w-[80%] mt-2 px-4 rounded-3xl shadow-2xl shadow-primary/30 border-1 border-primary/50 backdrop-blur-sm
    transition-colors duration-500
    ${scrolled ? "bg-primary/5" : "bg-background"}
  `}
      >
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <Link href={Routes.home} className="cursor-target">
              <Avatar className="h-8 w-8 ring-2 ring-primary/20 cursor-target">
                <AvatarImage src="https://github.com/shadcn.png" alt="IT Job" />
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
          {/* pc*/}
          <NavigationMenu className="hidden lg:flex" viewport={false}>
            <NavigationMenuList className="flex space-x-1 ">
              {navigationItems.map((item) => (
                <React.Fragment key={item.title}>
                  {!item.items || item.items.length === 0 ? (
                    <NavigationMenuItem className="bg-primary/10 rounded-md cursor-target">
                      <NavigationMenuLink asChild>
                        <Link
                          href={item.href}
                          className="block select-none space-y-1 cursor-target rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                        >
                          <div className="text-sm font-medium">
                            {item.title}
                          </div>
                        </Link>
                      </NavigationMenuLink>
                    </NavigationMenuItem>
                  ) : (
                    <NavigationMenuItem className="cursor-target">
                      <NavigationMenuTrigger className="h-9 px-4 py-2 text-sm font-medium transition-colors bg-primary/10 ">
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
              className="shadow-md shadow-primary/50"
              placeholder="Tìm kiếm..."
            />
          </div>

          {/* Right side - Auth buttons and theme toggle */}
          <div className="flex items-center space-x-3">
            {/* Desktop Auth Buttons */}
            <div className="hidden sm:flex items-center space-x-2">
              <Button
                className="cursor-target"
                variant="destructive"
                size="sm"
                asChild
              >
                <Link href="/login">Login</Link>
              </Button>
              <Button className="cursor-target" size="sm" asChild>
                <Link href="/register">Sign Up</Link>
              </Button>
            </div>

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
                    placeholder="Search now"
                  />
                  <Button type="submit" variant="default">
                    Search
                  </Button>
                </div>
                <div className="flex flex-col space-y-4 mt-8">
                  <div className="flex flex-col space-y-2 sm:hidden">
                    <Button
                      className="cursor-target"
                      variant="destructive"
                      asChild
                    >
                      <Link href="/login">Login</Link>
                    </Button>
                    <Button className="cursor-target" asChild>
                      <Link href="/signup">Sign Up</Link>
                    </Button>
                  </div>

                  <div className="flex flex-col space-y-4">
                    {navigationItems.map((item) => (
                      <div key={item.title} className="space-y-2">
                        <h3 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">
                          {item.title}
                        </h3>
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

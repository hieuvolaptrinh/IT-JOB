"use client";
import IntroCard from "@/components/cards/intro.card";
import { FloatingIcons } from "@/components/ui/customs/floating-icons";
import { ModeToggle } from "@/components/ui/customs/toggle-them";
import LightRays from "@/components/ui/react.bits/light-rays";
import LogoLoop from "@/components/ui/react.bits/logo.loop";
import { Button } from "@/components/ui/shadcn/button";

import Routes from "@/routes";
import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import Typed from "typed.js";

const techLogos = [
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
  {
    node: <SiTypescript />,
    title: "TypeScript",
    href: "https://www.typescriptlang.org",
  },
  {
    node: <SiTailwindcss />,
    title: "Tailwind CSS",
    href: "https://tailwindcss.com",
  },
];

export const intro = [
  {
    title: "Cơ hội việc làm",
    description: "Hàng nghìn việc làm IT từ các công ty hàng đầu",
    content:
      "Frontend, Backend, Fullstack, DevOps, Mobile, AI/ML và nhiều vị trí khác",
  },
  {
    title: "Tuyển dụng dễ dàng",
    description: "Đăng tin và tìm kiếm ứng viên chất lượng",
    content: "Hệ thống lọc ứng viên thông minh và quản lý ứng tuyển hiệu quả",
  },
  {
    title: "Phù hợp hoàn hảo",
    description: "AI matching giữa ứng viên và nhà tuyển dụng",
    content: "Thuật toán thông minh giúp kết nối đúng người với đúng việc",
  },
];
const WelcomePage = () => {
  const el = useRef(null);

  useEffect(() => {
    const typed = new Typed(el.current, {
      strings: [
        "Hệ sinh thái tuyển dụng IT toàn diện.",
        "Nơi cơ hội gặp gỡ tài năng.",
        "Đơn giản hóa quy trình, tối ưu hóa kết quả.",
      ],
      typeSpeed: 40,
      backSpeed: 30,
      backDelay: 2000,
      loop: true,
      showCursor: true,
      cursorChar: "|",
    });

    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background selection:bg-primary/20">
      {/* Background Gradients & Grid Pattern */}
      <div className="fixed inset-0 z-0 h-full w-full bg-background">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0 opacity-20 dark:opacity-20 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop")',
          }}
        />
        <div className="hidden md:block">
          <FloatingIcons />
        </div>
        {/* Radial Gradient Top */}
        <div className="absolute top-0 z-20 h-screen w-screen bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]" />

        {/* Radial Gradient Bottom */}
        <div className="absolute bottom-0 left-0 z-20 h-screen w-screen bg-[radial-gradient(ellipse_80%_80%_at_0%_100%,rgba(120,119,198,0.15),rgba(255,255,255,0))]" />
      </div>

      {/* Theme Toggle */}
      <div className="absolute top-6 right-6 z-50 animate-in fade-in slide-in-from-top-4 duration-700">
        <ModeToggle />
      </div>

      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 opacity-50">
        <LightRays
          raysOrigin="top-center"
          raysColor="#6366f1"
          raysSpeed={1.5}
          lightSpread={0.8}
          rayLength={1.2}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0.1}
          distortion={0.05}
          className="custom-rays"
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-screen space-y-12">
        {/* Hero Section */}
        <div className="text-center space-y-6 max-w-3xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="space-y-4">
            <div className="inline-block rounded-xl bg-background/30 px-3 py-1 text-sm font-medium text-primary mb-2 border border-primary/10">
              Nền tảng tuyển dụng thế hệ mới
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
              <span className="bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent drop-shadow-sm">
                Kết nối nhân tài
              </span>
              <br />
              <span className="text-foreground">Kiến tạo tương lai</span>
            </h1>

            <div className="h-[60px] flex items-center justify-center">
              <span
                className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto font-normal"
                ref={el}
              ></span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Link href={Routes.home}>
              <Button className="text-sm font-semibold px-8 h-11 shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5 rounded-md animate-pulse">
                Tìm việc ngay
              </Button>
            </Link>
            <Link href={Routes.login}>
              <Button
                variant="outline"
                className="text-sm font-semibold px-8 h-11 border-2 hover:bg-secondary/50 transition-all duration-300 hover:-translate-y-0.5 rounded-md bg-background/50 backdrop-blur-sm"
              >
                Đăng nhập
              </Button>
            </Link>
          </div>
        </div>

        {/* Tech Stack Loop */}
        <div className="w-full max-w-2xl py-4 opacity-80 hover:opacity-100 transition-opacity duration-500 border-y border-border/40 bg-background/30 backdrop-blur-sm">
          <LogoLoop
            logos={techLogos}
            speed={40}
            direction="left"
            logoHeight={28}
            gap={48}
            pauseOnHover
            scaleOnHover
            fadeOut
            ariaLabel="Technology partners"
          />
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full max-w-5xl px-4">
          {intro.map((item, index) => (
            <div
              className="col-span-1 transform hover:z-10 transition-all duration-300"
              key={index}
            >
              <IntroCard data={item} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default WelcomePage;

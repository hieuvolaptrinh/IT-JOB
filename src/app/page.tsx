import LightRays from "@/components/custom/react.bits/light-rays";
import LogoLoop from "@/components/custom/react.bits/logo.loop";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
} from "react-icons/si";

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

// Alternative with image sources
const imageLogos = [
  {
    src: "/logos/company1.png",
    alt: "Company 1",
    href: "https://company1.com",
  },
  {
    src: "/logos/company2.png",
    alt: "Company 2",
    href: "https://company2.com",
  },
  {
    src: "/logos/company3.png",
    alt: "Company 3",
    href: "https://company3.com",
  },
];
export default function Home() {
  return (
    <div data-page="home">
      <div
        className="w-[100%] h-[100vh] "
        style={{ width: "100%", position: "fixed", zIndex: -1 }}
      >
        <LightRays
          raysOrigin="top-center"
          raysColor="#00ffff"
          raysSpeed={1.5}
          lightSpread={0.8}
          rayLength={1.2}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0.1}
          distortion={0.05}
          className="custom-rays"
        ></LightRays>
      </div>
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="flex flex-col items-center justify-center  space-y-8">
          {/* Hero Section */}
          <div className="text-center space-y-6 max-w-4xl">
            <h1 className="text-4xl md:text-6xl font-bold">
              <span className="bg-gradient-to-r from-sky-500 to-purple-600 bg-clip-text text-transparent">
                Chào mừng đến với
              </span>
              <br />
              <span className="bg-gradient-to-r from-purple-600 to-fuchsia-500 bg-clip-text text-transparent">
                IT-Job Platform
              </span>
            </h1>

            <p className="text-xl text-muted-foreground leading-relaxed">
              Nền tảng kết nối nhân tài IT hàng đầu Việt Nam
              <br />
              Tìm kiếm cơ hội nghề nghiệp tuyệt vời hoặc tìm kiếm ứng viên phù
              hợp
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8 cursor-target">
                Tìm việc ngay
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 cursor-target"
              >
                Đăng tin tuyển dụng
              </Button>
            </div>
          </div>
          <LogoLoop
            logos={techLogos}
            speed={60}
            direction="left"
            logoHeight={48}
            gap={40}
            pauseOnHover
            scaleOnHover
            fadeOut
            // fadeOutColor="#ffffff"
            ariaLabel="Technology partners"
          />
          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full mt-10">
            <Card className="backdrop-blur-sm bg-card/80 border-primary/20 cursor-target">
              <CardHeader>
                <CardTitle className="text-primary">
                  🚀 Cơ hội việc làm
                </CardTitle>
                <CardDescription>
                  Hàng nghìn việc làm IT từ các công ty hàng đầu
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Frontend, Backend, Fullstack, DevOps, Mobile, AI/ML và nhiều
                  vị trí khác
                </p>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-sm bg-card/80 border-primary/20 cursor-target">
              <CardHeader>
                <CardTitle className="text-primary">
                  💼 Tuyển dụng dễ dàng
                </CardTitle>
                <CardDescription>
                  Đăng tin và tìm kiếm ứng viên chất lượng
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Hệ thống lọc ứng viên thông minh và quản lý ứng tuyển hiệu quả
                </p>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-sm bg-card/80 border-primary/20 cursor-target">
              <CardHeader>
                <CardTitle className="text-primary">
                  🎯 Phù hợp hoàn hảo
                </CardTitle>
                <CardDescription>
                  AI matching giữa ứng viên và nhà tuyển dụng
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Thuật toán thông minh giúp kết nối đúng người với đúng việc
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

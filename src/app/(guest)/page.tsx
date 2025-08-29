import IntroCard from "@/components/custom/layout/user/intro.card";
import LightRays from "@/components/custom/react.bits/light-rays";
import LogoLoop from "@/components/custom/react.bits/logo.loop";
import { Button } from "@/components/ui/button";

import Routes from "@/routes";
import Link from "next/link";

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

export const intro = [
  {
    icon: "🚀",
    title: "Cơ hội việc làm",
    description: "Hàng nghìn việc làm IT từ các công ty hàng đầu",
    content:
      "Frontend, Backend, Fullstack, DevOps, Mobile, AI/ML và nhiều vị trí khác",
  },
  {
    icon: "💼",
    title: "Tuyển dụng dễ dàng",
    description: "Đăng tin và tìm kiếm ứng viên chất lượng",
    content: "Hệ thống lọc ứng viên thông minh và quản lý ứng tuyển hiệu quả",
  },
  {
    icon: "🎯",
    title: "Phù hợp hoàn hảo",
    description: "AI matching giữa ứng viên và nhà tuyển dụng",
    content: "Thuật toán thông minh giúp kết nối đúng người với đúng việc",
  },
];
const Home = () => {
  return (
    <div className=" mx-auto px-4 py-8 min-h-screen ">
      <div
        className="fixed top-0 left-0 w-[100%] h-[100vh] pointer-events-none"
        style={{ width: "100%", position: "fixed" }}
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
      <div className="flex flex-col items-center justify-center h-full w-full m-0 space-y-8">
        {/* Hero Section */}
        <div className="text-center space-y-6 max-w-4xl mt-20">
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
            Tìm kiếm cơ hội nghề nghiệp tuyệt vời hoặc tìm kiếm ứng viên phù hợp
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={Routes.home}>
              <Button size="lg" className="text-lg px-8 cursor-target">
                Tìm việc ngay
              </Button>
            </Link>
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {intro.map((item, index) => (
            <div className="col-span-3 md:col-span-1" key={index}>
              <IntroCard data={item} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Home;

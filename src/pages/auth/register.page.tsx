"use client";

import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import FormRegister from "@/components/forms/register.form";
import { Button } from "@/components/ui/shadcn/button";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { FloatingIcons } from "@/components/ui/customs/floating-icons";
import LightRays from "@/components/ui/react.bits/light-rays";
import { ModeToggle } from "@/components/ui/customs/toggle-them";

export default function RegisterPage() {
  const router = useRouter();

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background">
      {/* Background */}
      <div className="fixed inset-0 z-0 h-full w-full bg-background">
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
        <div className="absolute top-0 z-20 h-screen w-screen bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]" />
        <div className="absolute bottom-0 left-0 z-20 h-screen w-screen bg-[radial-gradient(ellipse_80%_80%_at_0%_100%,rgba(120,119,198,0.15),rgba(255,255,255,0))]" />
      </div>

      {/* Light Rays */}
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
        />
      </div>

      {/* Theme Toggle */}
      <div className="absolute top-6 right-6 z-50">
        <ModeToggle />
      </div>

      {/* Back Button */}
      <div className="absolute top-6 left-6 z-50">
        <Button
          variant="outline"
          size="sm"
          onClick={() => router.back()}
          className="bg-background/50 backdrop-blur-sm"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Quay lại
        </Button>
      </div>

      <div className="relative z-10 container mx-auto min-h-screen flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Illustration */}
          <div className="hidden md:flex flex-col items-center justify-center space-y-6 animate-in fade-in slide-in-from-left duration-1000">
            <div className="w-full max-w-md">
              <DotLottieReact src="actionImage.lottie" loop autoplay />
            </div>

            <div className="text-center space-y-4">
              <h1 className="text-4xl font-bold leading-snug">
                <span className="bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  Tạo tài khoản
                </span>
                <br />
                <span className="text-foreground">
                  để bắt đầu hành trình mới 🚀
                </span>
              </h1>

              <p className="text-muted-foreground text-center max-w-md mx-auto">
                Khám phá cơ hội nghề nghiệp, kết nối và học hỏi cùng cộng đồng
                IT hàng đầu.
              </p>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="flex items-center justify-center animate-in fade-in slide-in-from-right duration-1000">
            <div className="w-full max-w-md">
              <FormRegister />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

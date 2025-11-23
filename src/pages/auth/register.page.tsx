"use client";

import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import FormRegister from "@/components/forms/register.form";

export default function RegisterPage() {
  return (
    <div className="container  mx-auto ">
      <div className="  flex ">
        {/* Bên trái */}
        <div className="mt-10 flex-1 hidden md:flex flex-col items-center justify-center p-10 space-y-6">
          {/* Hình minh họa động (có thể thay bằng Lottie) */}
          <DotLottieReact src="actionImage.lottie" loop autoplay />

          <h1
            className="text-4xl font-extrabold text-center leading-snug 
      bg-gradient-to-r from-blue-500 via-purple-400 to-indigo-500 
      bg-clip-text text-transparent"
          >
            Tạo tài khoản <br /> để bắt đầu hành trình mới 🚀
          </h1>

          <p className="text-gray-600 dark:text-gray-400 text-center max-w-md">
            Khám phá cơ hội nghề nghiệp, kết nối và học hỏi cùng cộng đồng IT
            hàng đầu.
          </p>
        </div>

        {/* Bên phải */}
        <div className="mt-20 flex-1 flex items-center justify-center">
          <FormRegister />
        </div>
      </div>
    </div>
  );
}

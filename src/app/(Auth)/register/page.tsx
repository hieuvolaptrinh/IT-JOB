"use client";

import Image from "next/image";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import FormRegister from "@/app/(Auth)/register/FormRegister";

export default function Page() {
  return (
    <div className="h-[88vh] w-full flex bg-gradient-to-br from-blue-100 via-white to-purple-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Bên trái */}
      <div className="flex-1 hidden md:flex flex-col items-center justify-center p-10 space-y-6">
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
          Khám phá cơ hội nghề nghiệp, kết nối và học hỏi cùng cộng đồng IT hàng
          đầu.
        </p>
      </div>

      {/* Bên phải */}
      <div className="flex-1 flex items-center justify-center bg-white/90 dark:bg-gray-950/95 shadow-2xl rounded-l-3xl">
        <FormRegister />
      </div>
    </div>
  );
}

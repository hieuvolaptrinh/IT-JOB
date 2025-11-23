"use client";

import FormLogin from "@/components/forms/login.form";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

export default function LoginPage() {
  return (
    <div className="container mx-auto h-[88vh] w-full flex ">
      {/* Bên trái */}
      <div className="mt-10 flex-1 hidden md:flex flex-col items-center justify-center p-10 space-y-6">
        {/* Hình minh họa động (có thể thay bằng Lottie) */}
        <DotLottieReact src="actionImage.lottie" loop autoplay />

        <h1
          className="text-4xl font-extrabold text-center leading-snug 
  bg-gradient-to-r from-blue-500 via-purple-400 to-indigo-500 
  bg-clip-text text-transparent"
        >
          Kết nối nhân tài IT <br /> với những cơ hội tuyệt vời 🚀
        </h1>

        <p className="text-gray-600 dark:text-gray-400 text-center max-w-md">
          Hãy đăng nhập để tiếp tục hành trình tuyển dụng hoặc tìm kiếm công
          việc mơ ước.
        </p>
      </div>

      {/* Bên phải */}
      <div className="flex-1 flex items-center justify-center">
        <FormLogin />
      </div>
    </div>
  );
}

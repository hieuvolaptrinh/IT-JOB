"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import LoginPage from "@/pages/auth/login.page";
import Routes from "@/routes";

function Page() {
  const router = useRouter();

  useEffect(() => {
    // Check if user is already logged in
    if (typeof window !== "undefined") {
      const storedUser = localStorage.getItem("user");
      const storedToken = localStorage.getItem("accessToken");

      if (storedUser && storedToken) {
        // User is already logged in, redirect to home
        router.push(Routes.home);
      }
    }
  }, [router]);

  return (
    <>
      <LoginPage />
    </>
  );
}

export default Page;

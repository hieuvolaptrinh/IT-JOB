"use client";

import UserDashboardSidebar from "@/layouts/user/user.slidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-background">
      <UserDashboardSidebar />
      <main className="flex-1 ml-0 lg:ml-64 p-4 md:p-6 lg:p-8">{children}</main>
    </div>
  );
}

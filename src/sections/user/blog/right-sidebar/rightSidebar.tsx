"use client";

import CompanyFollow from "@/components/custom/layout/user/blog/RightSidebar/companyFollow";
import FriendFollow from "@/components/custom/layout/user/blog/RightSidebar/friendFollow";
import { EllipsisVertical, MessageCircleMore } from "lucide-react";
import Image from "next/image";

export default function RightSidebar({ followList }) {
  return (
    <aside className="hidden md:block md:col-span-1">
      <div className="flex flex-col gap-4 h-[calc(100vh-5rem)] sticky top-20">
        {/* Công ty đã Follow */}
        <CompanyFollow followList={followList} />
        {/* Bạn bè */}
        <FriendFollow friendList={followList} />
      </div>
    </aside>
  );
}

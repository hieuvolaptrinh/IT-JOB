"use client";

import UserCard from "@/components/custom/layout/user/blog/userCard";
import Image from "next/image";

export default function CompanyFollow({ followList }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 flex flex-col h-1/3">
      <h2 className="text-lg font-bold mb-3">🤝 Công ty đã Follow</h2>
      <ul className="space-y-3 overflow-y-auto pr-2 flex-1">
        {followList.map((f) => (
          <li key={f.id} className="flex items-center gap-2">
            <Image
              src={f.logo}
              alt={f.name}
              width={35}
              height={35}
              className="rounded-full"
            />
            <span className="text-sm">{f.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

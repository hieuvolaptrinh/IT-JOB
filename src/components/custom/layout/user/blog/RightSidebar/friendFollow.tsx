import { EllipsisVertical, MessageCircleMore } from "lucide-react";
import Image from "next/image";
import React from "react";

function FriendFollow({ friendList }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 flex flex-col h-1/2">
      <h2 className="text-lg font-bold mb-3">👥 Bạn bè</h2>
      <ul className="space-y-3 overflow-y-auto pr-2 flex-1">
        {friendList.map((f) => (
          <li key={f.id} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Image
                src={f.logo}
                alt={f.name}
                width={35}
                height={35}
                className="rounded-full"
              />
              <span className="text-sm">{f.name}</span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <MessageCircleMore size={14} />
              <EllipsisVertical size={14} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FriendFollow;

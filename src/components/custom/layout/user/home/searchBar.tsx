"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="w-full mx-auto">
      <div className="flex items-center bg-input shadow-lg rounded-lg overflow-hidden">
        <Input
          type="text"
          placeholder="Tìm kiếm theo các Kỹ năng, Vị trí, Công ty..."
          className="flex-1 h-18 text-lg border-0 focus-visible:ring-0 focus-visible:ring-offset-0 px-6 cursor-target"
        />
        <Button
          type="submit"
          className="cursor-target h-18 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-none px-10 text-lg flex items-center gap-2"
        >
          <Search size={24} />
          Tìm kiếm
        </Button>
      </div>
    </div>
  );
}

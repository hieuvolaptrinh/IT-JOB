"use client";

import { Input } from "@/components/ui/shadcn/input";
import { Button } from "@/components/ui/shadcn/button";
import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="w-full mx-auto px-4 lg:px-0">
      <div className="flex flex-col sm:flex-row sm:items-center bg-input shadow-lg rounded-lg overflow-hidden gap-3 sm:gap-0 p-3 sm:p-0">
        {/* Ô input */}
        <Input
          type="text"
          placeholder="Tìm kiếm theo các Kỹ năng, Vị trí, Công ty..."
          className="flex-1 h-12 sm:h-16 text-base sm:text-lg border-0 focus-visible:ring-0 focus-visible:ring-offset-0 px-4 sm:px-6"
        />

        {/* Nút tìm kiếm */}
        <Button
          type="submit"
          className="h-12 sm:h-16 w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg sm:rounded-none px-6 sm:px-10 text-base sm:text-lg flex items-center justify-center gap-2"
        >
          <Search size={15} />
          <span>Tìm kiếm</span>
        </Button>
      </div>
    </div>
  );
}

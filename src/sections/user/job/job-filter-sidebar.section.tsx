"use client";

import React from "react";
import { Badge } from "@/components/ui/shadcn/badge";
import { Input } from "@/components/ui/shadcn/input";
import { Button } from "@/components/ui/shadcn/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/shadcn/card";
import { Search, Filter, X } from "lucide-react";

interface JobFilterSidebarProps {
  skills: Array<{ id: number; name: string }>;
  selectedSkill: number | null;
  onSkillChange: (skillId: number | null) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  jobTypes?: string[];
  selectedJobType?: string | null;
  onJobTypeChange?: (type: string | null) => void;
}

export default function JobFilterSidebar({
  skills,
  selectedSkill,
  onSkillChange,
  searchTerm,
  onSearchChange,
  jobTypes = ["Full-time", "Part-time", "Remote", "Internship"],
  selectedJobType,
  onJobTypeChange,
}: JobFilterSidebarProps) {
  const handleClearFilters = () => {
    onSkillChange(null);
    onSearchChange("");
    onJobTypeChange?.(null);
  };

  const hasActiveFilters = selectedSkill !== null || searchTerm !== "" || selectedJobType !== null;

  return (
    <Card className="sticky top-4">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Filter className="h-5 w-5" />
            Bộ lọc
          </CardTitle>
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearFilters}
              className="h-8 px-2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4 mr-1" />
              Xóa
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Search Input */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Tìm kiếm</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Nhập từ khóa..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Job Type Filter */}
        {onJobTypeChange && (
          <div className="space-y-3">
            <label className="text-sm font-medium text-foreground">Loại hình công việc</label>
            <div className="flex flex-wrap gap-2">
              {jobTypes.map((type) => (
                <Badge
                  key={type}
                  variant={selectedJobType === type ? "default" : "outline"}
                  className="cursor-pointer hover:bg-primary/80 transition-colors"
                  onClick={() => onJobTypeChange(selectedJobType === type ? null : type)}
                >
                  {type}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Skills Filter */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-foreground">Kỹ năng</label>
          <div className="flex flex-wrap gap-2 max-h-[300px] overflow-y-auto">
            <Badge
              variant={selectedSkill === null ? "default" : "outline"}
              className="cursor-pointer hover:bg-primary/80 transition-colors"
              onClick={() => onSkillChange(null)}
            >
              Tất cả
            </Badge>
            {skills.map((skill) => (
              <Badge
                key={skill.id}
                variant={selectedSkill === skill.id ? "default" : "outline"}
                className="cursor-pointer hover:bg-primary/80 transition-colors"
                onClick={() => onSkillChange(skill.id)}
              >
                {skill.name}
              </Badge>
            ))}
          </div>
        </div>

        {/* Active Filters Summary */}
        {hasActiveFilters && (
          <div className="pt-4 border-t">
            <p className="text-sm text-muted-foreground mb-2">Đang áp dụng:</p>
            <div className="flex flex-wrap gap-2">
              {selectedSkill !== null && (
                <Badge variant="secondary" className="gap-1">
                  {skills.find(s => s.id === selectedSkill)?.name}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => onSkillChange(null)}
                  />
                </Badge>
              )}
              {selectedJobType && (
                <Badge variant="secondary" className="gap-1">
                  {selectedJobType}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => onJobTypeChange?.(null)}
                  />
                </Badge>
              )}
              {searchTerm && (
                <Badge variant="secondary" className="gap-1">
                  "{searchTerm}"
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => onSearchChange("")}
                  />
                </Badge>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

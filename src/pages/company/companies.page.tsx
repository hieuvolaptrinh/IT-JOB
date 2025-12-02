"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/shadcn/card";
import { Badge } from "@/components/ui/shadcn/badge";
import { Button } from "@/components/ui/shadcn/button";
import { Input } from "@/components/ui/shadcn/input";
import {
  Building2,
  MapPin,
  Users,
  Briefcase,
  Search,
  Filter,
  X,
} from "lucide-react";
import { Company, CompanyFilters } from "@/types/company.type";
import { companiesMockData } from "@/types/company.mock";

const CompaniesPage = () => {
  const [filters, setFilters] = useState<CompanyFilters>({
    search: "",
    location: "",
    size: "",
    type: "",
  });
  const [showFilters, setShowFilters] = useState(false);

  // Filter companies based on criteria
  const filteredCompanies = useMemo(() => {
    return companiesMockData.filter((company) => {
      const searchLower = filters.search?.toLowerCase() || "";
      const matchSearch =
        !filters.search ||
        company.name.toLowerCase().includes(searchLower) ||
        company.shortDescription.toLowerCase().includes(searchLower) ||
        company.techStack.some((tech) =>
          tech.toLowerCase().includes(searchLower)
        );

      const matchLocation =
        !filters.location ||
        company.location.includes(filters.location) ||
        company.locations?.some((loc) =>
          loc.city.includes(filters.location || "")
        );

      const matchSize = !filters.size || company.size === filters.size;

      const matchType = !filters.type || company.type === filters.type;

      return matchSearch && matchLocation && matchSize && matchType;
    });
  }, [filters]);

  const handleSearchChange = (value: string) => {
    setFilters((prev) => ({ ...prev, search: value }));
  };

  const handleFilterChange = (key: keyof CompanyFilters, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      search: "",
      location: "",
      size: "",
      type: "",
    });
  };

  const hasActiveFilters =
    filters.search || filters.location || filters.size || filters.type;

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-background border-b">
        <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Khám Phá Công Ty
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tìm kiếm và khám phá các công ty công nghệ hàng đầu Việt Nam. Cơ
              hội việc làm IT đang chờ bạn!
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Tìm kiếm công ty, công nghệ, từ khóa..."
                value={filters.search}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="pl-12 pr-4 h-14 text-lg cursor-target"
              />
            </div>
          </div>

          {/* Quick Stats */}
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4" />
              <span>{companiesMockData.length} công ty</span>
            </div>
            <div className="flex items-center gap-2">
              <Briefcase className="h-4 w-4" />
              <span>
                {companiesMockData.reduce((acc, c) => acc + c.openJobsCount, 0)}{" "}
                việc làm
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Filter Toggle & Active Filters */}
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <Button
            variant={showFilters ? "default" : "outline"}
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className="cursor-target"
          >
            <Filter className="h-4 w-4 mr-2" />
            Bộ lọc
          </Button>

          {hasActiveFilters && (
            <>
              {filters.location && (
                <Badge variant="secondary" className="cursor-target">
                  {filters.location}
                  <X
                    className="h-3 w-3 ml-1 cursor-pointer"
                    onClick={() => handleFilterChange("location", "")}
                  />
                </Badge>
              )}
              {filters.size && (
                <Badge variant="secondary" className="cursor-target">
                  {filters.size} nhân sự
                  <X
                    className="h-3 w-3 ml-1 cursor-pointer"
                    onClick={() => handleFilterChange("size", "")}
                  />
                </Badge>
              )}
              {filters.type && (
                <Badge variant="secondary" className="cursor-target">
                  {filters.type}
                  <X
                    className="h-3 w-3 ml-1 cursor-pointer"
                    onClick={() => handleFilterChange("type", "")}
                  />
                </Badge>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                className="cursor-target"
              >
                <X className="h-4 w-4 mr-1" />
                Xóa tất cả
              </Button>
            </>
          )}
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Location Filter */}
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Địa điểm
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {["Hà Nội", "TP.HCM", "Đà Nẵng", "Remote"].map((loc) => (
                      <Badge
                        key={loc}
                        variant={
                          filters.location === loc ? "default" : "outline"
                        }
                        className="cursor-pointer cursor-target"
                        onClick={() =>
                          handleFilterChange(
                            "location",
                            filters.location === loc ? "" : loc
                          )
                        }
                      >
                        {loc}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Size Filter */}
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Quy mô
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {["1-10", "11-50", "51-200", "201-500", "500+"].map(
                      (size) => (
                        <Badge
                          key={size}
                          variant={
                            filters.size === size ? "default" : "outline"
                          }
                          className="cursor-pointer cursor-target"
                          onClick={() =>
                            handleFilterChange(
                              "size",
                              filters.size === size ? "" : size
                            )
                          }
                        >
                          {size}
                        </Badge>
                      )
                    )}
                  </div>
                </div>

                {/* Type Filter */}
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Loại hình
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {["Product", "Outsourcing", "Startup", "Corporation"].map(
                      (type) => (
                        <Badge
                          key={type}
                          variant={
                            filters.type === type ? "default" : "outline"
                          }
                          className="cursor-pointer cursor-target"
                          onClick={() =>
                            handleFilterChange(
                              "type",
                              filters.type === type ? "" : type
                            )
                          }
                        >
                          {type}
                        </Badge>
                      )
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Results Count */}
        <div className="mb-4 text-sm text-muted-foreground">
          Tìm thấy{" "}
          <span className="font-semibold">{filteredCompanies.length}</span> công
          ty
          {hasActiveFilters && " phù hợp với bộ lọc"}
        </div>

        {/* Companies Grid */}
        {filteredCompanies.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCompanies.map((company) => (
              <CompanyCard key={company.id} company={company} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Building2 className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
            <h3 className="text-xl font-semibold mb-2">
              Không tìm thấy công ty phù hợp
            </h3>
            <p className="text-muted-foreground mb-4">
              Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm
            </p>
            <Button
              onClick={clearFilters}
              variant="outline"
              className="cursor-target"
            >
              Xóa bộ lọc
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

// Company Card Component
const CompanyCard = ({ company }: { company: Company }) => {
  return (
    <Link href={`/companies/${company.slug}`} className="block group">
      <Card className="h-full hover:shadow-lg transition-all duration-300 cursor-target hover:border-primary/50">
        <CardContent className="p-6">
          {/* Logo & Name */}
          <div className="flex items-start gap-4 mb-4">
            <div className="relative w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
              <Image
                src={company.logoUrl}
                alt={company.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors line-clamp-1">
                {company.name}
              </h3>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Badge variant="outline" className="text-xs">
                  {company.type}
                </Badge>
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
            {company.shortDescription}
          </p>

          {/* Info */}
          <div className="space-y-2 mb-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 flex-shrink-0" />
              <span className="line-clamp-1">{company.location}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Users className="h-4 w-4 flex-shrink-0" />
              <span>{company.size} nhân sự</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-primary font-medium">
              <Briefcase className="h-4 w-4 flex-shrink-0" />
              <span>Đang tuyển {company.openJobsCount} vị trí</span>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {company.techStack.slice(0, 4).map((tech, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="text-xs cursor-target"
              >
                {tech}
              </Badge>
            ))}
            {company.techStack.length > 4 && (
              <Badge variant="secondary" className="text-xs">
                +{company.techStack.length - 4}
              </Badge>
            )}
          </div>

          {/* CTA */}
          <Button
            variant="outline"
            className="w-full cursor-target group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
          >
            Xem chi tiết
          </Button>
        </CardContent>
      </Card>
    </Link>
  );
};

export default CompaniesPage;

"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/shadcn/badge";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/shadcn/pagination";
import VantaGlobe from "@/components/ui/customs/tech-background";
import TextRotator from "@/components/ui/customs/text-rotater";
import SearchBar from "@/components/ui/customs/search-bar";
import JobCard from "@/components/cards/job.card";
import JobToday from "@/sections/user/home/job-today.section";
import { jobApi, skillApi } from "@/apis";
import type { JobResponse } from "@/types/api.type";

const JobsPage = () => {
  const [jobs, setJobs] = useState<JobResponse[]>([]);
  const [skills, setSkills] = useState<Array<{ id: number; name: string }>>([]);
  const [selectedSkill, setSelectedSkill] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const pageSize = 3;

  useEffect(() => {
    fetchSkills();
  }, []);

  useEffect(() => {
    fetchJobs(currentPage);
  }, [currentPage, selectedSkill]);

  async function fetchSkills() {
    try {
      const response = await skillApi.getAll(1, 20);
      setSkills(response.data);
    } catch (err) {
      console.error("❌ Error fetching skills:", err);
    }
  }

  async function fetchJobs(page: number) {
    try {
      setLoading(true);
      
      let response;
      if (selectedSkill === null) {
        // Lấy tất cả jobs
        response = await jobApi.getAll(page, pageSize);
      } else {
        // Lấy jobs theo skill
        response = await jobApi.getBySkill(selectedSkill, page, pageSize);
      }
      
      setJobs(response.data);
      setTotalPages(response.totalPages);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không thể tải công việc");
    } finally {
      setLoading(false);
    }
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPaginationItems = () => {
    const items = [];
    const maxVisible = 5;
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        items.push(
          <PaginationItem key={i}>
            <PaginationLink
              onClick={() => handlePageChange(i)}
              isActive={currentPage === i}
              className="cursor-pointer"
            >
              {i}
            </PaginationLink>
          </PaginationItem>
        );
      }
    } else {
      items.push(
        <PaginationItem key={1}>
          <PaginationLink
            onClick={() => handlePageChange(1)}
            isActive={currentPage === 1}
            className="cursor-pointer"
          >
            1
          </PaginationLink>
        </PaginationItem>
      );

      if (currentPage > 3) {
        items.push(
          <PaginationItem key="ellipsis-1">
            <PaginationEllipsis />
          </PaginationItem>
        );
      }

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        items.push(
          <PaginationItem key={i}>
            <PaginationLink
              onClick={() => handlePageChange(i)}
              isActive={currentPage === i}
              className="cursor-pointer"
            >
              {i}
            </PaginationLink>
          </PaginationItem>
        );
      }

      if (currentPage < totalPages - 2) {
        items.push(
          <PaginationItem key="ellipsis-2">
            <PaginationEllipsis />
          </PaginationItem>
        );
      }

      items.push(
        <PaginationItem key={totalPages}>
          <PaginationLink
            onClick={() => handlePageChange(totalPages)}
            isActive={currentPage === totalPages}
            className="cursor-pointer"
          >
            {totalPages}
          </PaginationLink>
        </PaginationItem>
      );
    }

    return items;
  };
  return (
    <>
      <div className="container mx-auto">
        <div className="relative w-full">
          <VantaGlobe />
          <div className="absolute w-full top-10 left-1/2 translate-x-[-50%] max-w-[1200px] mx-auto mb-50">
            <div className="mt-24">
              <TextRotator />
            </div>
            <div className="mt-8">
              <SearchBar />
            </div>
          </div>
        </div>
        
        <div className="gap-2 p-10">
          <div className="container mx-auto px-4 py-8">
            {/* Filter Section */}
            <div className="mb-6 flex flex-wrap gap-2">
              <Badge
                variant={selectedSkill === null ? "default" : "outline"}
                className="cursor-pointer hover:bg-primary/80 transition-colors"
                onClick={() => {
                  setSelectedSkill(null);
                  setCurrentPage(1);
                }}
              >
                Tất cả
              </Badge>
              {skills.map((skill) => (
                <Badge
                  key={skill.id}
                  variant={selectedSkill === skill.id ? "default" : "outline"}
                  className="cursor-pointer hover:bg-primary/80 transition-colors"
                  onClick={() => {
                    setSelectedSkill(skill.id);
                    setCurrentPage(1);
                  }}
                >
                  {skill.name}
                </Badge>
              ))}
            </div>

            {/* Jobs List */}
            {loading ? (
              <div className="flex items-center justify-center h-64">
                <div className="text-muted-foreground">Đang tải...</div>
              </div>
            ) : error ? (
              <div className="flex items-center justify-center h-64">
                <div className="text-destructive">Lỗi: {error}</div>
              </div>
            ) : jobs.length === 0 ? (
              <div className="flex items-center justify-center h-64">
                <div className="text-muted-foreground">Không có công việc nào</div>
              </div>
            ) : (
              <div className="space-y-6">
                {jobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            )}
            {!loading && jobs.length > 0 && (
              <Pagination className="mt-5">
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      onClick={() => currentPage > 1 && handlePageChange(currentPage - 1)}
                      className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                    />
                  </PaginationItem>
                  
                  {renderPaginationItems()}
                  
                  <PaginationItem>
                    <PaginationNext
                      onClick={() => currentPage < totalPages && handlePageChange(currentPage + 1)}
                      className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            )}
          </div>
          
          <div className="">
            <JobToday />
          </div>
        </div>
      </div>
    </>
  );
};

export default JobsPage;

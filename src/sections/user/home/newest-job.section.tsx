"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { MoveLeft, MoveRight } from "lucide-react";
import { useState, useEffect } from "react";
import SectionTitle from "@/components/ui/customs/section-title";
import { jobApi } from "@/apis";
import type { JobResponse } from "@/types/api.type";
import type { Swiper as SwiperType } from "swiper";



export default function NewestJob() {
  const [jobs, setJobs] = useState<JobResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);
  const pageSize = 9;

  useEffect(() => {
    fetchJobs(currentPage);
  }, [currentPage]);

  async function fetchJobs(page: number) {
    try {
      setLoading(true);
      const response = await jobApi.getAll(page, pageSize);
      console.log("📦 Jobs Response:", response);
      setJobs(response.data);
      setTotalPages(response.totalPages);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không thể tải công việc");
      console.error("❌ Error fetching jobs:", err);
    } finally {
      setLoading(false);
    }
  }

  const handleSlideChange = (swiper: SwiperType) => {
    const newPage = swiper.realIndex + 1;
    if (newPage !== currentPage) {
      setCurrentPage(newPage);
    }
  };

  if (loading) {
    return (
      <div>
        <SectionTitle 
          title="Công Việc Mới Nhất" 
          subtitle="Cơ hội việc làm vừa được đăng tuyển"
          showViewAll 
          viewAllLink="/jobs"
        />
        <div className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">Đang tải...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <SectionTitle 
          title="Công Việc Mới Nhất" 
          subtitle="Cơ hội việc làm vừa được đăng tuyển"
          showViewAll 
          viewAllLink="/jobs"
        />
        <div className="flex items-center justify-center h-64">
          <div className="text-destructive">Lỗi: {error}</div>
        </div>
      </div>
    );
  }

  if (jobs.length === 0) {
    return (
      <div>
        <SectionTitle 
          title="Công Việc Mới Nhất" 
          subtitle="Cơ hội việc làm vừa được đăng tuyển"
          showViewAll 
          viewAllLink="/jobs"
        />
        <div className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">Chưa có công việc nào</div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <SectionTitle 
        title="Công Việc Mới Nhất" 
        subtitle="Cơ hội việc làm vừa được đăng tuyển"
        showViewAll 
        viewAllLink="/jobs"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-6">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="p-4 border rounded-xl bg-card flex gap-4 items-start cursor-pointer 
              shadow-sm hover:shadow-xl hover:shadow-primary/30 
              transition-all duration-300 ease-in-out"
          >
            <div className="flex-shrink-0">
              <img
                src={job.company?.avatar || "/logo-company.jpg"}
                alt={job.company?.name || "Company"}
                className="w-16 h-16 object-contain rounded"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold line-clamp-2 mb-1">{job.title}</h3>
              <p className="text-sm mb-1 line-clamp-1">{job.company?.name}</p>
              <p className="text-sm text-muted-foreground mb-2">
                {job.company?.city || job.company?.address}
              </p>
              <div className="flex flex-wrap gap-1">
                {job.skills?.slice(0, 3).map((skill: any) => (
                  <span
                    key={skill.id}
                    className="text-xs px-2 py-1 bg-primary/10 text-primary rounded"
                  >
                    {skill.name}
                  </span>
                ))}
                {job.type && (
                  <span className="text-xs px-2 py-1 bg-secondary/50 text-secondary-foreground rounded">
                    {job.type}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      <div className="flex items-center justify-center gap-4 mt-6">
        <button 
          onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
          disabled={currentPage === 1}
          className="bg-card shadow p-2 rounded-full hover:scale-105 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition"
          aria-label="Previous page"
        >
          <MoveLeft className="w-6 h-6" />
        </button>

        <div className="flex gap-2 items-center">
          <span className="text-sm text-muted-foreground">
            Trang {currentPage} / {totalPages}
          </span>
        </div>

        <button 
          onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
          disabled={currentPage === totalPages}
          className="bg-card shadow p-2 rounded-full hover:scale-105 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition"
          aria-label="Next page"
        >
          <MoveRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}

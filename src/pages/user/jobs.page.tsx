"use client";

import { useEffect, useState } from "react";
import VantaGlobe from "@/components/ui/customs/tech-background";
import TextRotator from "@/components/ui/customs/text-rotater";
import SearchBar from "@/components/ui/customs/search-bar";
import JobFilterSidebar from "@/sections/user/job/job-filter-sidebar.section";
import JobListSection from "@/sections/user/job/job-list.section";
import JobToday from "@/sections/user/home/job-today.section";
import { jobApi, skillApi } from "@/apis";
import type { JobResponse } from "@/types/api.type";

const JobsPage = () => {
  const [jobs, setJobs] = useState<JobResponse[]>([]);
  const [skills, setSkills] = useState<Array<{ id: number; name: string }>>([]);
  const [selectedSkill, setSelectedSkill] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedJobType, setSelectedJobType] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const pageSize = 6;

  useEffect(() => {
    fetchSkills();
  }, []);

  useEffect(() => {
    fetchJobs(currentPage);
  }, [currentPage, selectedSkill, searchTerm, selectedJobType]);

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
        response = await jobApi.getAll(page, pageSize);
      } else {
        response = await jobApi.getBySkill(selectedSkill, page, pageSize);
      }

      // Filter by search term if provided (client-side filtering)
      let filteredJobs = response.data;
      if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filteredJobs = filteredJobs.filter(
          (job: JobResponse) =>
            job.title?.toLowerCase().includes(term) ||
            job.description?.toLowerCase().includes(term) ||
            job.company?.name?.toLowerCase().includes(term)
        );
      }

      // Filter by job type if provided (client-side filtering)
      if (selectedJobType) {
        filteredJobs = filteredJobs.filter(
          (job: JobResponse) => job.type?.toLowerCase() === selectedJobType.toLowerCase()
        );
      }

      setJobs(filteredJobs);
      setTotalPages(response.totalPages);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không thể tải công việc");
    } finally {
      setLoading(false);
    }
  }

  const handleSkillChange = (skillId: number | null) => {
    setSelectedSkill(skillId);
    setCurrentPage(1);
  };

  const handleSearchChange = (term: string) => {
    setSearchTerm(term);
    setCurrentPage(1);
  };

  const handleJobTypeChange = (type: string | null) => {
    setSelectedJobType(type);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <>
      <div className="container mx-auto">
        {/* Hero Section */}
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

        {/* Main Content with Sidebar Layout */}
        <div className="px-4 lg:px-8 py-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Sidebar Filter - Hidden on mobile, shown on lg */}
              <aside className="hidden lg:block w-80 flex-shrink-0">
                <JobFilterSidebar
                  skills={skills}
                  selectedSkill={selectedSkill}
                  onSkillChange={handleSkillChange}
                  searchTerm={searchTerm}
                  onSearchChange={handleSearchChange}
                  selectedJobType={selectedJobType}
                  onJobTypeChange={handleJobTypeChange}
                />
              </aside>

              {/* Mobile Filter - Shown on mobile only */}
              <div className="lg:hidden">
                <JobFilterSidebar
                  skills={skills}
                  selectedSkill={selectedSkill}
                  onSkillChange={handleSkillChange}
                  searchTerm={searchTerm}
                  onSearchChange={handleSearchChange}
                  selectedJobType={selectedJobType}
                  onJobTypeChange={handleJobTypeChange}
                />
              </div>

              {/* Main Content Area */}
              <main className="flex-1 min-w-0">
                <JobListSection
                  jobs={jobs}
                  loading={loading}
                  error={error}
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              </main>
            </div>

            {/* Job Today Section */}
            <div className="mt-12">
              <JobToday />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default JobsPage;

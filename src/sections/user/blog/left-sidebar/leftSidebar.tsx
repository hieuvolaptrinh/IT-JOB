"use client";

import BlogCompany from "@/components/custom/layout/user/blog/LeftSidebar/blogCompany";
import NewestJobBlogSection from "@/components/custom/layout/user/blog/LeftSidebar/newestJobBlogSection";

export default function LeftSidebar({ jobs, companyPosts }) {
  return (
    <aside className="hidden md:block md:col-span-1">
      <div className="sticky top-20 h-[calc(100vh-5rem)] flex flex-col gap-5">
        {/* Box việc làm */}
        <NewestJobBlogSection jobs={jobs} />

        {/* Box chia sẻ từ công ty */}
        <BlogCompany companyPosts={companyPosts} />
      </div>
    </aside>
  );
}

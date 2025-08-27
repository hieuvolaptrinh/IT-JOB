"use client";
import MainContent from "@/components/custom/layout/user/blog/Maincontent/mainContent";
import RightSidebar from "@/components/custom/layout/user/blog/RightSidebar/rightSidebar";
import LeftSidebar from "@/components/custom/layout/user/blog/LeftSidebar/leftSidebar";
import { companyPosts, followList, jobs, posts } from "@/types/fake.data";

export default function BlogPage() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <div
        className="
          max-w-7xl mx-auto 
          grid grid-cols-1 
          md:grid-cols-12 gap-6
          px-2 md:px-6 py-6
        "
      >
        {/* LEFT SIDEBAR */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-22">
            <LeftSidebar jobs={jobs} companyPosts={companyPosts} />
          </div>
        </aside>

        {/* FEED */}
        <main className="col-span-1 md:col-span-8 lg:col-span-6">
          <div className="mt-18">
            <MainContent posts={posts} />
          </div>
        </main>

        {/* RIGHT SIDEBAR */}
        <aside className="hidden md:block md:col-span-4 lg:col-span-3">
          <div className="sticky top-22">
            <RightSidebar followList={followList} />
          </div>
        </aside>
      </div>
    </div>
  );
}

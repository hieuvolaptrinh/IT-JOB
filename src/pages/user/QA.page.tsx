"use client";
import MainContent from "@/sections/user/QA/main-content/mainContent";
import RightSidebar from "@/sections/user/QA/right-sidebar/rightSidebar";
import LeftSidebar from "@/sections/user/QA/left-sidebar/leftSidebar";
import { companyPosts, followList, posts } from "@/types/fake.data";

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background mt-20">
      <div className="max-w-7xl mx-auto flex">
        {/* LEFT SIDEBAR - Profile + Friends (Fixed, No Scroll) */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <div className="fixed top-20 w-64 h-[calc(100vh-7rem)] overflow-hidden">
            <LeftSidebar followList={followList} />
          </div>
        </aside>

        {/* MAIN CONTENT - Scrollable */}
        <main className="flex-1 min-w-0 px-6">
          <div className="max-w-2xl mx-auto">
            <MainContent posts={posts} />
          </div>
        </main>

        {/* RIGHT SIDEBAR - Company Posts + Followed Companies (Fixed, No Scroll) */}
        <aside className="hidden md:block w-64 flex-shrink-0">
          <div className="fixed top-20 right-[calc((100vw-1280px)/2)] w-64 h-[calc(100vh-7rem)] overflow-hidden">
            <RightSidebar followList={followList} companyPosts={companyPosts} />
          </div>
        </aside>
      </div>
    </div>
  );
}

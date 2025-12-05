import BlogListSection from "@/sections/user/blog/blog-list.section";
import BlogHeroSection from "@/sections/user/blog/blog-hero.section";
import React from "react";

function BlogPage() {
  return (
    <div className="bg-background">
      <BlogHeroSection />
      <div className="max-w-[1200px] mx-auto px-4 py-12">
        <BlogListSection />
      </div>
    </div>
  );
}

export default BlogPage;

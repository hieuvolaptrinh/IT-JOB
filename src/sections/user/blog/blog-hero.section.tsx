import React from "react";

function BlogHeroSection() {
  return (
    <div className="relative w-full bg-gradient-to-br from-primary/10 via-background to-background border-b border-border/50">
      <div className="max-w-[1200px] mx-auto px-4 py-20">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Chia Sẻ Kinh Nghiệm
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Khám phá những bài viết, kinh nghiệm và kiến thức hữu ích từ cộng đồng
            về phỏng vấn, tìm việc và phát triển sự nghiệp trong ngành IT
          </p>
        </div>
      </div>
    </div>
  );
}

export default BlogHeroSection;

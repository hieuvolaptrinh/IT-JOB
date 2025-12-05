"use client";

import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/shadcn/card";
import { Badge } from "@/components/ui/shadcn/badge"; 
import { Button } from "@/components/ui/shadcn/button"; 
import { Input } from "@/components/ui/shadcn/input"; 
import { Calendar, User, Search, ArrowRight } from "lucide-react";
import Link from "next/link";

// Mock data - thay thế bằng API call thực tế
const blogPosts = [
  {
    id: 1,
    title: "Kinh nghiệm phỏng vấn vị trí Frontend Developer",
    excerpt: "Chia sẻ những câu hỏi thường gặp và cách chuẩn bị tốt nhất cho buổi phỏng vấn Frontend Developer tại các công ty công nghệ hàng đầu.",
    author: "Nguyễn Văn A",
    date: "2024-12-01",
    category: "Phỏng vấn",
    readTime: "5 phút đọc",
    image: "/cover.png"
  },
  {
    id: 2,
    title: "Lộ trình học React.js từ cơ bản đến nâng cao",
    excerpt: "Hướng dẫn chi tiết về cách học React.js hiệu quả, từ những kiến thức nền tảng đến các kỹ thuật nâng cao và best practices.",
    author: "Trần Thị B",
    date: "2024-11-28",
    category: "Học tập",
    readTime: "8 phút đọc",
    image: "/cover.png"
  },
  {
    id: 3,
    title: "Cách viết CV thu hút nhà tuyển dụng IT",
    excerpt: "Những tips và tricks để tạo một CV ấn tượng, nổi bật trong hàng nghìn hồ sơ ứng tuyển vào các công ty IT.",
    author: "Lê Văn C",
    date: "2024-11-25",
    category: "Tìm việc",
    readTime: "6 phút đọc",
    image: "/cover.png"
  },
  {
    id: 4,
    title: "Kinh nghiệm làm việc tại công ty outsourcing",
    excerpt: "Chia sẻ trải nghiệm thực tế về môi trường làm việc, cơ hội phát triển và những điều cần lưu ý khi làm việc tại công ty outsourcing.",
    author: "Phạm Thị D",
    date: "2024-11-20",
    category: "Nghề nghiệp",
    readTime: "7 phút đọc",
    image: "/cover.png"
  },
  {
    id: 5,
    title: "Top 10 câu hỏi phỏng vấn JavaScript thường gặp",
    excerpt: "Tổng hợp những câu hỏi JavaScript phổ biến nhất trong các buổi phỏng vấn kèm theo câu trả lời chi tiết và giải thích.",
    author: "Hoàng Văn E",
    date: "2024-11-15",
    category: "Phỏng vấn",
    readTime: "10 phút đọc",
    image: "/cover.png"
  },
  {
    id: 6,
    title: "Làm thế nào để thương lượng lương hiệu quả",
    excerpt: "Hướng dẫn cách chuẩn bị và thương lượng mức lương phù hợp với năng lực và kinh nghiệm của bạn trong ngành IT.",
    author: "Vũ Thị F",
    date: "2024-11-10",
    category: "Nghề nghiệp",
    readTime: "5 phút đọc",
    image: "/cover.png"
  },
  {
    id: 7,
    title: "Kinh nghiệm làm việc remote hiệu quả",
    excerpt: "Chia sẻ tips và tricks để làm việc từ xa hiệu quả, duy trì năng suất và work-life balance tốt.",
    author: "Đỗ Văn G",
    date: "2024-11-05",
    category: "Nghề nghiệp",
    readTime: "6 phút đọc",
    image: "/cover.png"
  },
  {
    id: 8,
    title: "Cách chuẩn bị cho buổi phỏng vấn kỹ thuật",
    excerpt: "Hướng dẫn chi tiết về cách chuẩn bị cho coding interview, system design và behavioral questions.",
    author: "Bùi Thị H",
    date: "2024-10-30",
    category: "Phỏng vấn",
    readTime: "9 phút đọc",
    image: "/cover.png"
  },
  {
    id: 9,
    title: "Học TypeScript cho người mới bắt đầu",
    excerpt: "Lộ trình học TypeScript từ cơ bản, giúp bạn viết JavaScript an toàn và dễ maintain hơn.",
    author: "Ngô Văn I",
    date: "2024-10-25",
    category: "Học tập",
    readTime: "7 phút đọc",
    image: "/cover.png"
  },
  {
    id: 10,
    title: "Xu hướng công nghệ IT năm 2024",
    excerpt: "Tổng hợp những công nghệ hot nhất năm 2024 mà developer nên học và theo dõi.",
    author: "Lý Thị K",
    date: "2024-10-20",
    category: "Học tập",
    readTime: "8 phút đọc",
    image: "/cover.png"
  },
  {
    id: 11,
    title: "Cách xây dựng portfolio ấn tượng",
    excerpt: "Hướng dẫn tạo portfolio website để showcase các dự án và kỹ năng của bạn một cách chuyên nghiệp.",
    author: "Trương Văn L",
    date: "2024-10-15",
    category: "Tìm việc",
    readTime: "6 phút đọc",
    image: "/cover.png"
  },
  {
    id: 12,
    title: "Kinh nghiệm chuyển đổi nghề sang IT",
    excerpt: "Chia sẻ hành trình chuyển nghề sang IT từ ngành khác, những khó khăn và cách vượt qua.",
    author: "Phan Thị M",
    date: "2024-10-10",
    category: "Nghề nghiệp",
    readTime: "10 phút đọc",
    image: "/cover.png"
  },
  {
    id: 13,
    title: "Git và GitHub cho người mới bắt đầu",
    excerpt: "Hướng dẫn sử dụng Git và GitHub từ cơ bản đến nâng cao, công cụ không thể thiếu của developer.",
    author: "Võ Văn N",
    date: "2024-10-05",
    category: "Học tập",
    readTime: "7 phút đọc",
    image: "/cover.png"
  },
  {
    id: 14,
    title: "Làm thế nào để nổi bật trong buổi phỏng vấn",
    excerpt: "Những tips giúp bạn tạo ấn tượng tốt và nổi bật trong mắt nhà tuyển dụng.",
    author: "Đinh Thị O",
    date: "2024-09-30",
    category: "Phỏng vấn",
    readTime: "5 phút đọc",
    image: "/cover.png"
  },
  {
    id: 15,
    title: "Tối ưu hiệu suất ứng dụng React",
    excerpt: "Các kỹ thuật và best practices để tối ưu performance cho ứng dụng React của bạn.",
    author: "Hồ Văn P",
    date: "2024-09-25",
    category: "Học tập",
    readTime: "8 phút đọc",
    image: "/cover.png"
  }
];

const categories = ["Tất cả", "Phỏng vấn", "Học tập", "Tìm việc", "Nghề nghiệp"];

function BlogListSection() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tất cả");
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "Tất cả" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Calculate pagination
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);

  // Reset to page 1 when search or category changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory]);

  return (
    <div>
      {/* Search and Filter */}
      <div className="mb-8 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            type="text"
            placeholder="Tìm kiếm bài viết..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Badge
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              className="cursor-pointer hover:bg-primary/90"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Badge>
          ))}
        </div>
      </div>

      {/* Blog Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentPosts.map((post) => (
          <Card key={post.id} className="flex flex-col hover:shadow-lg transition-shadow">
            <Link href={`/blog/${post.id}`}>
              <div className="relative h-48 w-full overflow-hidden rounded-t-lg cursor-pointer">
                <img
                  src={post.image}
                  alt={post.title}
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                />
              </div>
            </Link>
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <Badge variant="secondary">{post.category}</Badge>
                <span className="text-xs text-muted-foreground">{post.readTime}</span>
              </div>
              <Link href={`/blog/${post.id}`}>
                <CardTitle className="line-clamp-2 hover:text-primary transition-colors cursor-pointer">
                  {post.title}
                </CardTitle>
              </Link>
              <CardDescription className="line-clamp-3">
                {post.excerpt}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(post.date).toLocaleDateString("vi-VN")}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Link href={`/blog/${post.id}`} className="w-full">
                <Button variant="ghost" className="w-full group">
                  Đọc thêm
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* No Results */}
      {filteredPosts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">
            Không tìm thấy bài viết nào phù hợp
          </p>
        </div>
      )}

      {/* Pagination */}
      {filteredPosts.length > 0 && totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-12">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            Trước
          </Button>
          
          <div className="flex gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
              // Show first page, last page, current page, and pages around current
              const showPage = 
                page === 1 || 
                page === totalPages || 
                (page >= currentPage - 1 && page <= currentPage + 1);
              
              const showEllipsis = 
                (page === currentPage - 2 && currentPage > 3) ||
                (page === currentPage + 2 && currentPage < totalPages - 2);

              if (showEllipsis) {
                return (
                  <span key={page} className="px-3 py-2 text-muted-foreground">
                    ...
                  </span>
                );
              }

              if (!showPage) return null;

              return (
                <Button
                  key={page}
                  variant={currentPage === page ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrentPage(page)}
                  className="min-w-[40px]"
                >
                  {page}
                </Button>
              );
            })}
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            Sau
          </Button>
        </div>
      )}

      {/* Results Info */}
      {filteredPosts.length > 0 && (
        <div className="text-center mt-6 text-sm text-muted-foreground">
          Hiển thị {indexOfFirstPost + 1} - {Math.min(indexOfLastPost, filteredPosts.length)} trong tổng số {filteredPosts.length} bài viết
        </div>
      )}
    </div>
  );
}

export default BlogListSection;

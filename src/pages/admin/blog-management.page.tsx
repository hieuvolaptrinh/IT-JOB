"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/shadcn/button";
import { Plus, FileText, User, Tag, Clock } from "lucide-react";
import { 
  AdminDataTable, 
  AdminStatsGrid, 
  AdminBlogRow, 
  getBlogTableColumns,
  type AdminBlog 
} from "@/components/cards/admin";
import { blogApi } from "@/apis";

// Helper to get token from localStorage
const getAuthToken = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("token") || undefined;
  }
  return undefined;
};

const BlogManagement = () => {
  const [blogs, setBlogs] = useState<AdminBlog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const pageSize = 10;

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      setError(null);
      const token = getAuthToken();
      const response = await blogApi.getAll(currentPage, pageSize, token as any);
      
      // Handle backend response format with $values
      let blogsData = response.data;
      if (blogsData && typeof blogsData === "object" && "$values" in blogsData) {
        blogsData = (blogsData as any).$values;
      }
      
      setBlogs(Array.isArray(blogsData) ? blogsData : []);
      setTotalPages(response.totalPages || 1);
      setTotalItems(response.totalItems || 0);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không thể tải danh sách bài viết");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, [currentPage]);

  // Get unique categories from blogs
  const categories = [...new Set(blogs.map((b) => b.category).filter(Boolean))];

  // Filter blogs client-side
  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch =
      blog.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.author?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.excerpt?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter =
      filterCategory === "all" || blog.category === filterCategory;
    return matchesSearch && matchesFilter;
  });

  // Stats
  const stats = [
    {
      label: "Tổng bài viết",
      value: totalItems,
      icon: FileText,
      color: "from-purple-500/20 to-purple-600/20",
    },
    {
      label: "Tác giả",
      value: new Set(blogs.map((b) => b.author)).size,
      icon: User,
      color: "from-blue-500/20 to-blue-600/20",
    },
    {
      label: "Danh mục",
      value: categories.length,
      icon: Tag,
      color: "from-green-500/20 to-green-600/20",
    },
    {
      label: "Mới tháng này",
      value: blogs.filter((b) => {
        if (!b.createdAt) return false;
        const date = new Date(b.createdAt);
        const now = new Date();
        return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
      }).length,
      icon: Clock,
      color: "from-orange-500/20 to-orange-600/20",
    },
  ];

  // Handle actions
  const handleEdit = (blog: AdminBlog) => {
    console.log("Edit blog:", blog);
  };

  const handleDelete = (blog: AdminBlog) => {
    if (confirm(`Bạn có chắc muốn xóa "${blog.title}"?`)) {
      console.log("Delete blog:", blog);
    }
  };

  // Build filter options from categories
  const filterOptions = categories.map((cat) => ({
    value: cat!,
    label: cat!,
  }));

  return (
    <div className="space-y-6">
      {/* Stats */}
      <AdminStatsGrid stats={stats} />

      {/* Data Table */}
      <AdminDataTable
        title="Quản lý Blog"
        subtitle="Quản lý tất cả bài viết trên hệ thống"
        data={filteredBlogs}
        columns={getBlogTableColumns()}
        loading={loading}
        error={error}
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={filteredBlogs.length}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
        searchPlaceholder="Tìm kiếm bài viết, tác giả..."
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        filters={filterOptions}
        activeFilter={filterCategory}
        onFilterChange={setFilterCategory}
        onRefresh={fetchBlogs}
        renderRow={(blog) => (
          <AdminBlogRow 
            key={blog.id} 
            blog={blog} 
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
        headerActions={
          <Button className="gap-2 bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700">
            <Plus className="h-4 w-4" />
            Viết bài mới
          </Button>
        }
        emptyIcon={<FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />}
        emptyTitle="Chưa có bài viết nào"
        emptyDescription="Tạo bài viết mới để bắt đầu"
      />
    </div>
  );
};

export default BlogManagement;

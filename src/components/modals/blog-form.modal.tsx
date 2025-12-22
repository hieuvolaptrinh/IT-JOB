"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/shadcn/button";
import { Input } from "@/components/ui/shadcn/input";
import { Textarea } from "@/components/ui/shadcn/textarea";
import { Label } from "@/components/ui/shadcn/label";
import { Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/shadcn/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/shadcn/select";

interface Blog {
  id: number;
  userId?: number;
  categoryId?: number;
  category?: any;
  title: string;
  content: string;
  excerpt?: string;
  readTime?: string;
  image?: string;
  createdAt: string;
  updatedAt?: string;
}

interface Category {
  id: number;
  name: string;
}

interface BlogFormData {
  title: string;
  excerpt: string;
  content: string;
  categoryId: number;
  readTime: string;
  image: string;
}

interface BlogFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "create" | "edit";
  blog?: Blog | null;
  categories: Category[];
  onSave: (data: BlogFormData) => Promise<void>;
  saving?: boolean;
}

export function BlogFormModal({
  open,
  onOpenChange,
  mode,
  blog,
  categories,
  onSave,
  saving = false,
}: BlogFormModalProps) {
  const [formData, setFormData] = useState<BlogFormData>({
    title: "",
    excerpt: "",
    content: "",
    categoryId: 0,
    readTime: "",
    image: "",
  });

  useEffect(() => {
    if (blog && mode === "edit") {
      setFormData({
        title: blog.title || "",
        excerpt: blog.excerpt || "",
        content: blog.content || "",
        categoryId: blog.categoryId || blog.category?.id || 0,
        readTime: blog.readTime || "",
        image: blog.image || "",
      });
    } else if (mode === "create") {
      setFormData({
        title: "",
        excerpt: "",
        content: "",
        categoryId: 0,
        readTime: "",
        image: "",
      });
    }
  }, [blog, mode, open]);

  const handleSubmit = async () => {
    await onSave(formData);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {mode === "create" ? "Tạo blog mới" : "Chỉnh sửa blog"}
          </DialogTitle>
          <DialogDescription>
            {mode === "create"
              ? "Tạo bài viết blog mới"
              : "Cập nhật thông tin blog"}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="title">Tiêu đề *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              placeholder="Nhập tiêu đề blog"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Danh mục *</Label>
            <Select
              value={
                formData.categoryId > 0 ? formData.categoryId.toString() : ""
              }
              onValueChange={(value) =>
                setFormData({ ...formData, categoryId: parseInt(value) })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Chọn danh mục" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id.toString()}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="excerpt">Mô tả ngắn *</Label>
            <Textarea
              id="excerpt"
              value={formData.excerpt}
              onChange={(e) =>
                setFormData({ ...formData, excerpt: e.target.value })
              }
              placeholder="Nhập mô tả ngắn"
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">Nội dung *</Label>
            <Textarea
              id="content"
              value={formData.content}
              onChange={(e) =>
                setFormData({ ...formData, content: e.target.value })
              }
              placeholder="Nhập nội dung blog"
              rows={10}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="readTime">Thời gian đọc</Label>
              <Input
                id="readTime"
                value={formData.readTime}
                onChange={(e) =>
                  setFormData({ ...formData, readTime: e.target.value })
                }
                placeholder="VD: 5 phút"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="image">URL ảnh</Label>
              <Input
                id="image"
                value={formData.image}
                onChange={(e) =>
                  setFormData({ ...formData, image: e.target.value })
                }
                placeholder="https://..."
              />
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={saving}
          >
            Hủy
          </Button>
          <Button onClick={handleSubmit} disabled={saving}>
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Đang lưu...
              </>
            ) : mode === "create" ? (
              "Tạo blog"
            ) : (
              "Lưu thay đổi"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/shadcn/dialog";
import { Button } from "@/components/ui/shadcn/button";
import { Textarea } from "@/components/ui/shadcn/textarea";
import { Loader2 } from "lucide-react";
import type { FullPostResponse } from "@/types/api.type";

interface EditPostDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  post: FullPostResponse | null;
  onSave: (postId: number, content: string) => Promise<void>;
}

export default function EditPostDialog({
  open,
  onOpenChange,
  post,
  onSave,
}: EditPostDialogProps) {
  const [content, setContent] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  // Update content when post changes
  useEffect(() => {
    if (post) {
      setContent(post.content || "");
    }
  }, [post]);

  const handleSave = async () => {
    if (!post || !content.trim()) return;

    setIsSaving(true);
    try {
      await onSave(post.id, content);
      onOpenChange(false);
    } catch (error) {
      console.error("Error saving post:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    if (post) {
      setContent(post.content || "");
    }
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Chỉnh sửa bài viết</DialogTitle>
          <DialogDescription>
            Cập nhật nội dung bài viết của bạn
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Nội dung bài viết..."
            className="min-h-[200px] resize-none"
            disabled={isSaving}
          />
          
          <p className="text-sm text-muted-foreground">
            {content.length} ký tự
          </p>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={handleCancel}
            disabled={isSaving}
          >
            Hủy
          </Button>
          <Button
            onClick={handleSave}
            disabled={isSaving || !content.trim()}
          >
            {isSaving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Đang lưu...
              </>
            ) : (
              "Lưu thay đổi"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

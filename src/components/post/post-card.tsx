"use client";

import { useState } from "react";
import {
  ThumbsUp,
  MessageCircle,
  Share2,
  MoreHorizontal,
  Heart,
  Send,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/shadcn/card";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/shadcn/avatar";
import { Button } from "@/components/ui/shadcn/button";
import { Separator } from "@/components/ui/shadcn/separator";
import { Post, Comment } from "@/types/test.type";

interface PostCardProps {
  post: Post;
  index?: number;
  currentUserAvatar?: string;
  currentUserName?: string;
  onLikePost: (postId: number) => void;
  onToggleComments: (postId: number) => void;
  onAddComment: (postId: number, content: string) => void;
  onOpenLightbox?: (images: string[], startIndex: number) => void;
}

export default function PostCard({
  post,
  index = 0,
  currentUserAvatar,
  currentUserName = "Bạn",
  onLikePost,
  onToggleComments,
  onAddComment,
  onOpenLightbox,
}: PostCardProps) {
  const [commentInput, setCommentInput] = useState("");

  const getTopComments = (comments: Comment[], limit: number = 2) => {
    return [...comments].sort((a, b) => b.likes - a.likes).slice(0, limit);
  };

  const handleAddComment = () => {
    if (commentInput.trim()) {
      onAddComment(post.id, commentInput);
      setCommentInput("");
    }
  };

  return (
    <Card
      className="hover:shadow-lg transition-all duration-300 animate-in fade-in slide-in-from-bottom-4"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <CardContent className="pt-6">
        {/* Post Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Avatar className="cursor-target hover:scale-110 transition-transform duration-300">
              <AvatarImage src={post.avatar || currentUserAvatar} />
              <AvatarFallback>
                {(post.author || currentUserName).charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold cursor-target hover:text-primary transition-colors duration-300">
                {post.author || currentUserName}
              </p>
              <p className="text-xs text-muted-foreground">
                {post.role && `${post.role} • `}
                {post.timestamp || "Vừa xong"}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="cursor-target hover:bg-accent hover:rotate-90 transition-all duration-300"
          >
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>

        {/* Post Title */}
        {post.title && <h2 className="text-xl font-bold mb-2">{post.title}</h2>}

        {/* Post Content */}
        <p className="mb-4">{post.content}</p>

        {/* Single Post Image */}
        {post.image && (
          <div className="rounded-lg overflow-hidden mb-4 group cursor-target max-h-[400px]">
            <img
              src={post.image}
              alt="Post"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        )}

        {/* Multiple Post Images */}
        {post.images && post.images.length > 0 && (
          <div
            className={`mb-4 gap-2 ${
              post.images.length === 1
                ? "grid grid-cols-1"
                : post.images.length === 2
                ? "grid grid-cols-2"
                : post.images.length === 3
                ? "grid grid-cols-2"
                : post.images.length === 4
                ? "grid grid-cols-2"
                : "grid grid-cols-3"
            }`}
          >
            {post.images.slice(0, 5).map((img, imgIdx) => (
              <div
                key={imgIdx}
                onClick={() =>
                  onOpenLightbox && onOpenLightbox(post.images!, imgIdx)
                }
                className={`relative rounded-lg overflow-hidden group cursor-target max-h-[300px] ${
                  post.images!.length === 3 && imgIdx === 0
                    ? "col-span-2"
                    : post.images!.length >= 5 && imgIdx === 4
                    ? "relative"
                    : ""
                }`}
              >
                <img
                  src={img}
                  alt={`Post image ${imgIdx + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {post.images!.length > 3 && imgIdx === 2 && (
                  <div
                    className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-white hover:bg-black/70 transition-colors duration-300"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onOpenLightbox) {
                        onOpenLightbox(post.images!, 0);
                      }
                    }}
                  >
                    <span className="text-4xl font-bold">
                      +{post.images!.length - 3}
                    </span>
                    <span className="text-sm mt-2">Xem thêm</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Post Stats */}
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
          <div className="flex items-center gap-2 cursor-target hover:text-primary transition-colors duration-300">
            <div className="flex -space-x-1">
              <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center animate-pulse">
                <ThumbsUp className="h-3 w-3 text-white fill-white" />
              </div>
              <div
                className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center animate-pulse"
                style={{ animationDelay: "150ms" }}
              >
                <Heart className="h-3 w-3 text-white fill-white" />
              </div>
            </div>
            <span>{post.likes}</span>
          </div>
          <div className="flex gap-3">
            <span
              className="cursor-target hover:text-primary hover:underline transition-all duration-300"
              onClick={() => onToggleComments(post.id)}
            >
              {post.comments.length} bình luận
            </span>
            {post.shares !== undefined && (
              <span className="cursor-target hover:text-primary hover:underline transition-all duration-300">
                {post.shares} chia sẻ
              </span>
            )}
          </div>
        </div>

        <Separator />

        {/* Post Actions */}
        <div className="flex justify-around pt-2">
          <Button
            variant="ghost"
            className={`cursor-target flex-1 transition-all duration-300 hover:scale-105 ${
              post.liked
                ? "text-blue-600 hover:text-blue-700"
                : "hover:bg-blue-50 dark:hover:bg-blue-950"
            }`}
            onClick={() => onLikePost(post.id)}
          >
            <ThumbsUp
              className={`h-4 w-4 mr-2 transition-all duration-300 ${
                post.liked ? "fill-blue-600" : ""
              }`}
            />
            Thích
          </Button>
          <Button
            variant="ghost"
            className="cursor-target flex-1 hover:bg-green-50 dark:hover:bg-green-950 hover:scale-105 transition-all duration-300"
            onClick={() => onToggleComments(post.id)}
          >
            <MessageCircle className="h-4 w-4 mr-2" />
            Bình luận
          </Button>
          <Button
            variant="ghost"
            className="cursor-target flex-1 hover:bg-amber-50 dark:hover:bg-amber-950 hover:scale-105 transition-all duration-300"
          >
            <Share2 className="h-4 w-4 mr-2" />
            Chia sẻ
          </Button>
        </div>

        {/* Comments Section */}
        {post.comments.length > 0 && (
          <div className="mt-4 space-y-4 animate-in fade-in slide-in-from-top-2">
            <Separator />

            {/* Comments List */}
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {(post.showComments
                ? post.comments
                : getTopComments(post.comments, 2)
              ).map((comment, idx) => (
                <div
                  key={comment.id}
                  className="flex gap-3 animate-in fade-in slide-in-from-left-2"
                  style={{ animationDelay: `${idx * 50}ms` }}
                >
                  <Avatar className="h-10 w-10 cursor-target hover:scale-110 transition-transform duration-300">
                    <AvatarImage src={comment.avatar} />
                    <AvatarFallback>{comment.author.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="bg-muted rounded-2xl px-4 py-2 hover:bg-muted/80 transition-colors duration-300">
                      <p className="font-semibold text-sm cursor-target hover:text-primary transition-colors duration-300">
                        {comment.author}
                      </p>
                      <p className="text-sm">{comment.content}</p>
                    </div>
                    <div className="flex items-center gap-3 mt-1 px-4 text-xs text-muted-foreground">
                      <span className="cursor-target hover:text-primary hover:underline transition-all duration-300">
                        Thích
                      </span>
                      <span className="cursor-target hover:text-primary hover:underline transition-all duration-300">
                        Trả lời
                      </span>
                      <span>{comment.timestamp}</span>
                      {comment.likes > 0 && (
                        <span className="flex items-center gap-1">
                          <ThumbsUp className="h-3 w-3 fill-blue-600 text-blue-600" />
                          {comment.likes}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Show more comments button */}
            {!post.showComments && post.comments.length > 2 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onToggleComments(post.id)}
                className="cursor-target w-full hover:bg-muted transition-all duration-300"
              >
                Xem thêm {post.comments.length - 2} bình luận
              </Button>
            )}

            {post.showComments && post.comments.length > 2 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onToggleComments(post.id)}
                className="cursor-target w-full hover:bg-muted transition-all duration-300"
              >
                Ẩn bớt bình luận
              </Button>
            )}

            {/* Add Comment */}
            <div className="flex gap-3 pt-2">
              <Avatar className="h-10 w-10 cursor-target hover:scale-110 transition-transform duration-300">
                <AvatarImage src={currentUserAvatar} />
                <AvatarFallback>{currentUserName.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1 flex gap-2">
                <input
                  type="text"
                  placeholder="Viết bình luận..."
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleAddComment();
                    }
                  }}
                  className="cursor-target flex-1 rounded-full border border-input bg-muted px-4 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring hover:border-primary/50 transition-all duration-300"
                />
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={handleAddComment}
                  className="cursor-target rounded-full hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all duration-300"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

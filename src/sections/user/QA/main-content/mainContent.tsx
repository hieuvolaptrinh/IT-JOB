import { ImageIcon, Video, Smile } from "lucide-react";
import { Card, CardContent } from "@/components/ui/shadcn/card";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/shadcn/avatar";
import { Button } from "@/components/ui/shadcn/button";
import { Separator } from "@/components/ui/shadcn/separator";
import React, { useState } from "react";
import PostCard from "@/components/post/post-card";
import { Post, Comment } from "@/types/test.type";

function MainContent({ posts }: { posts: any[] }) {
  const [newPost, setNewPost] = useState("");
  const [allPosts, setAllPosts] = useState<Post[]>(
    posts.map((p: any) => ({
      ...p,
      comments: p.comments || [],
      timestamp: p.timestamp || "Vừa xong",
      liked: false,
      showComments: false,
    }))
  );

  const handleLikePost = (postId: number) => {
    setAllPosts(
      allPosts.map((post) =>
        post.id === postId
          ? {
              ...post,
              liked: !post.liked,
              likes: post.liked ? post.likes - 1 : post.likes + 1,
            }
          : post
      )
    );
  };

  const handleToggleComments = (postId: number) => {
    setAllPosts(
      allPosts.map((post) =>
        post.id === postId
          ? { ...post, showComments: !post.showComments }
          : post
      )
    );
  };

  const handleAddComment = (postId: number, content: string) => {
    const commentText = content.trim();
    if (!commentText) return;

    const newCommentObj: Comment = {
      id: Date.now(),
      author: "Bạn",
      avatar:
        "https://ui-avatars.com/api/?name=User&background=random&color=fff",
      content: commentText,
      timestamp: "Vừa xong",
      likes: 0,
    };

    setAllPosts(
      allPosts.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: [...post.comments, newCommentObj],
              showComments: true,
            }
          : post
      )
    );
  };

  const handlePostSubmit = () => {
    if (!newPost.trim()) return;
    const post: Post = {
      id: allPosts.length + 1,
      author: "Bạn",
      role: "Thành viên",
      avatar:
        "https://ui-avatars.com/api/?name=User&background=random&color=fff",
      title: "Bài viết mới",
      content: newPost,
      image: "",
      likes: 0,
      comments: [],
      company: "",
      timestamp: "Vừa xong",
      liked: false,
      showComments: false,
    };
    setAllPosts([post, ...allPosts]);
    setNewPost("");
  };

  return (
    <div>
      <main className="md:col-span-2 space-y-6">
        {/* FORM ĐĂNG BÀI */}
        <Card className="hover:shadow-lg transition-all duration-300 animate-in fade-in slide-in-from-bottom-4">
          <CardContent className="pt-6">
            <div className="flex gap-3">
              <Avatar className="cursor-target hover:scale-110 transition-transform duration-300">
                <AvatarImage src="https://ui-avatars.com/api/?name=User&background=random&color=fff" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
              <textarea
                placeholder="Chia sẻ kiến thức hoặc kinh nghiệm của bạn..."
                value={newPost}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                  setNewPost(e.target.value)
                }
                className="cursor-target flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 hover:border-primary/50 transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50"
              />
            </div>
            <Separator className="my-4" />
            <div className="flex justify-between items-center">
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="cursor-target hover:bg-green-50 dark:hover:bg-green-950 hover:scale-105 transition-all duration-300"
                >
                  <ImageIcon className="h-4 w-4 mr-2 text-green-600" />
                  Ảnh
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="cursor-target hover:bg-red-50 dark:hover:bg-red-950 hover:scale-105 transition-all duration-300"
                >
                  <Video className="h-4 w-4 mr-2 text-red-600" />
                  Video
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="cursor-target hover:bg-yellow-50 dark:hover:bg-yellow-950 hover:scale-105 transition-all duration-300"
                >
                  <Smile className="h-4 w-4 mr-2 text-yellow-600" />
                  Cảm xúc
                </Button>
              </div>
              <Button
                size="sm"
                onClick={handlePostSubmit}
                className="cursor-target hover:scale-105 transition-transform duration-300"
              >
                Đăng bài
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* DANH SÁCH BÀI POST */}
        {allPosts.map((post, index) => (
          <PostCard
            key={post.id}
            post={post}
            index={index}
            currentUserAvatar="https://ui-avatars.com/api/?name=User&background=random&color=fff"
            currentUserName="Bạn"
            onLikePost={handleLikePost}
            onToggleComments={handleToggleComments}
            onAddComment={handleAddComment}
          />
        ))}
      </main>
    </div>
  );
}

export default MainContent;

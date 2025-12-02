"use client";

import { useAuth } from "@/contexts/auth.context";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/shadcn/card";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/shadcn/avatar";
import { Button } from "@/components/ui/shadcn/button";
import { Badge } from "@/components/ui/shadcn/badge";
import { Separator } from "@/components/ui/shadcn/separator";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/shadcn/tabs";

import {
  MapPin,
  Briefcase,
  Calendar,
  Mail,
  Edit,
  ThumbsUp,
  MessageCircle,
  Share2,
  Image as ImageIcon,
  Video,
  Smile,
  MoreHorizontal,
  Heart,
  Send,
  UserPlus,
  Users,
} from "lucide-react";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/shadcn/dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface Comment {
  id: number;
  author: string;
  avatar: string;
  content: string;
  timestamp: string;
  likes: number;
}

interface Post {
  id: number;
  content: string;
  image?: string;
  images?: string[];
  likes: number;
  comments: Comment[];
  shares: number;
  timestamp: string;
  liked: boolean;
  showComments: boolean;
}

export default function ProfilePage() {
  const { user } = useAuth();
  const [newPost, setNewPost] = useState("");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImages, setLightboxImages] = useState<string[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      content:
        "Vừa hoàn thành dự án React mới! Rất hào hứng với những gì mình đã học được 🚀",
      image:
        "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800",
      likes: 24,
      comments: [
        {
          id: 1,
          author: "Nguyễn Văn A",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
          content: "Chúc mừng bạn! Dự án trông rất tuyệt 👏",
          timestamp: "1 giờ trước",
          likes: 3,
        },
        {
          id: 2,
          author: "Trần Thị B",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka",
          content: "Bạn dùng framework gì vậy? Mình cũng đang học React",
          timestamp: "45 phút trước",
          likes: 1,
        },
        {
          id: 3,
          author: "Lê Văn C",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Max",
          content: "UI/UX nhìn rất đẹp, có thể share source code không bạn?",
          timestamp: "30 phút trước",
          likes: 5,
        },
      ],
      shares: 2,
      timestamp: "2 giờ trước",
      liked: false,
      showComments: false,
    },
    {
      id: 2,
      content: "Chia sẻ một số tips về TypeScript cho các bạn mới bắt đầu...",
      images: [
        "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800",
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800",
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
      ],
      likes: 48,
      comments: [
        {
          id: 1,
          author: "Phạm Văn D",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
          content: "Cảm ơn bạn, rất hữu ích!",
          timestamp: "5 giờ trước",
          likes: 8,
        },
        {
          id: 2,
          author: "Hoàng Thị E",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
          content: "Mình đã save lại để học, thanks nhé!",
          timestamp: "4 giờ trước",
          likes: 2,
        },
      ],
      shares: 8,
      timestamp: "1 ngày trước",
      liked: false,
      showComments: false,
    },
  ]);
  const [newComment, setNewComment] = useState<{ [key: number]: string }>({});

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">
              Vui lòng đăng nhập để xem trang cá nhân
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleLikePost = (postId: number) => {
    setPosts(
      posts.map((post) =>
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
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? { ...post, showComments: !post.showComments }
          : post
      )
    );
  };

  const handleAddComment = (postId: number) => {
    const commentText = newComment[postId]?.trim();
    if (!commentText) return;

    const newCommentObj: Comment = {
      id: Date.now(),
      author: user.name,
      avatar:
        user.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=User",
      content: commentText,
      timestamp: "Vừa xong",
      likes: 0,
    };

    setPosts(
      posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: [...post.comments, newCommentObj],
              showComments: true,
            }
          : post
      )
    );

    setNewComment({ ...newComment, [postId]: "" });
  };

  const getTopComments = (comments: Comment[], limit: number = 2) => {
    return [...comments].sort((a, b) => b.likes - a.likes).slice(0, limit);
  };

  const openLightbox = (images: string[], startIndex: number = 0) => {
    setLightboxImages(images);
    setCurrentImageIndex(startIndex);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % lightboxImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex(
      (prev) => (prev - 1 + lightboxImages.length) % lightboxImages.length
    );
  };

  const photos = [
    "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400",
    "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400",
    "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=400",
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400",
    "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400",
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Cover Photo */}
      <div className="relative h-72 md:h-96 bg-gradient-to-r from-primary/20 via-purple-500/20 to-pink-500/20 overflow-hidden group">
        <img
          src="/cover.png"
          alt="Cover"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-4 right-4">
          <Button
            size="sm"
            variant="secondary"
            className="cursor-target shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <ImageIcon className="h-4 w-4 mr-2" />
            Chỉnh sửa ảnh bìa
          </Button>
        </div>
      </div>

      {/* Profile Header */}
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="bg-background rounded-b-lg shadow-sm border-x border-b">
          <div className="relative -mt-24 px-6 pb-4">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div className="flex flex-col md:flex-row gap-4 items-center md:items-end">
                {/* Avatar */}
                <div className="relative group">
                  <Avatar className="h-48 w-48 border-4 border-background shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback className="text-5xl bg-primary text-primary-foreground">
                      {user.name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute inset-0 rounded-full bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <ImageIcon className="h-8 w-8 text-white" />
                  </div>
                  <Button
                    size="icon"
                    variant="secondary"
                    className="cursor-target absolute bottom-0 right-0 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
                  >
                    <ImageIcon className="h-4 w-4" />
                  </Button>
                </div>

                {/* Name & Title */}
                <div className="text-center md:text-left mb-4">
                  <h1 className="text-3xl font-bold hover:text-primary transition-colors duration-300">
                    {user.name}
                  </h1>
                  <p className="text-muted-foreground">Full Stack Developer</p>
                  <p className="text-sm text-muted-foreground flex items-center justify-center md:justify-start gap-1 mt-1 cursor-target hover:text-primary transition-colors duration-300">
                    <Users className="h-4 w-4" />
                    <span>245 người theo dõi • 189 đang theo dõi</span>
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button className="cursor-target hover:scale-105 transition-transform duration-300">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Theo dõi
                </Button>
                <Button
                  variant="outline"
                  className="cursor-target hover:scale-105 transition-transform duration-300"
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Nhắn tin
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="cursor-target hover:scale-105 hover:rotate-90 transition-all duration-300"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
          {/* Left Sidebar - Info */}
          <div className="lg:col-span-1 space-y-4">
            {/* Intro Card */}
            <Card className="hover:shadow-lg transition-all duration-300 animate-in fade-in slide-in-from-left-4">
              <CardHeader>
                <CardTitle className="text-lg">Giới thiệu</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground cursor-target hover:text-primary hover:translate-x-2 transition-all duration-300">
                  <Briefcase className="h-4 w-4" />
                  <span>Full Stack Developer</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground cursor-target hover:text-primary hover:translate-x-2 transition-all duration-300">
                  <MapPin className="h-4 w-4" />
                  <span>Đà Nẵng, Việt Nam</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground cursor-target hover:text-primary hover:translate-x-2 transition-all duration-300">
                  <Mail className="h-4 w-4" />
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground cursor-target hover:text-primary hover:translate-x-2 transition-all duration-300">
                  <Calendar className="h-4 w-4" />
                  <span>Tham gia tháng 1, 2024</span>
                </div>
                <Button
                  variant="outline"
                  className="cursor-target w-full mt-4 hover:shadow-md hover:scale-105 transition-all duration-300"
                  size="sm"
                >
                  Chỉnh sửa chi tiết
                </Button>
              </CardContent>
            </Card>

            {/* Photos Card */}
            <Card className="hover:shadow-lg transition-all duration-300 animate-in fade-in slide-in-from-left-4 delay-150">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">Ảnh</CardTitle>
                <Button
                  variant="link"
                  size="sm"
                  className="cursor-target hover:scale-105 transition-transform duration-300"
                >
                  Xem tất cả
                </Button>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-2">
                  {photos.map((photo, index) => (
                    <div
                      key={index}
                      className="cursor-target aspect-square rounded-lg overflow-hidden group relative"
                    >
                      <img
                        src={photo}
                        alt={`Photo ${index + 1}`}
                        className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <ImageIcon className="h-6 w-6 text-white" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Center - Posts */}
          <div className="lg:col-span-2 space-y-4">
            {/* Create Post Card */}
            <Card className="hover:shadow-lg transition-all duration-300 animate-in fade-in slide-in-from-bottom-4">
              <CardContent className="pt-6">
                <div className="flex gap-3">
                  <Avatar className="cursor-target hover:scale-110 transition-transform duration-300">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <textarea
                    placeholder="Bạn đang nghĩ gì?"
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
                    className="cursor-target hover:scale-105 transition-transform duration-300"
                  >
                    Đăng
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Posts List */}
            {posts.map((post, index) => (
              <Card
                key={post.id}
                className="hover:shadow-lg transition-all duration-300 animate-in fade-in slide-in-from-bottom-4"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="pt-6">
                  {/* Post Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="cursor-target hover:scale-110 transition-transform duration-300">
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold cursor-target hover:text-primary transition-colors duration-300">
                          {user.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {post.timestamp}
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

                  {/* Post Content */}
                  <p className="mb-4">{post.content}</p>

                  {/* Post Image(s) */}
                  {post.image && (
                    <div className="rounded-lg overflow-hidden mb-4 group cursor-target">
                      <img
                        src={post.image}
                        alt="Post"
                        className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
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
                          onClick={() => openLightbox(post.images!, imgIdx)}
                          className={`relative rounded-lg overflow-hidden group cursor-target ${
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
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 aspect-square"
                          />
                          {post.images!.length > 3 && imgIdx === 2 && (
                            <div
                              className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-white hover:bg-black/70 transition-colors duration-300"
                              onClick={(e) => {
                                e.stopPropagation();
                                openLightbox(post.images!, 0);
                              }}
                            >
                              <span className="text-4xl font-bold">
                                +{post.images!.length - 3}
                              </span>
                              <span className="text-sm mt-2">Xem thêm</span>
                            </div>
                          )}
                          {post.images!.length > 5 && imgIdx === 4 && (
                            <div className="absolute inset-0 bg-black/70 flex items-center justify-center text-white text-2xl font-bold">
                              +{post.images!.length - 5}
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
                        onClick={() => handleToggleComments(post.id)}
                      >
                        {post.comments.length} bình luận
                      </span>
                      <span className="cursor-target hover:text-primary hover:underline transition-all duration-300">
                        {post.shares} chia sẻ
                      </span>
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
                      onClick={() => handleLikePost(post.id)}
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
                      onClick={() => handleToggleComments(post.id)}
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

                  {/* Comments Section - Always show top 2 comments */}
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
                              <AvatarFallback>
                                {comment.author.charAt(0)}
                              </AvatarFallback>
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
                          onClick={() => handleToggleComments(post.id)}
                          className="cursor-target w-full hover:bg-muted transition-all duration-300"
                        >
                          Xem thêm {post.comments.length - 2} bình luận
                        </Button>
                      )}

                      {post.showComments && post.comments.length > 2 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleToggleComments(post.id)}
                          className="cursor-target w-full hover:bg-muted transition-all duration-300"
                        >
                          Ẩn bớt bình luận
                        </Button>
                      )}

                      {/* Add Comment */}
                      <div className="flex gap-3 pt-2">
                        <Avatar className="h-10 w-10 cursor-target hover:scale-110 transition-transform duration-300">
                          <AvatarImage src={user.avatar} />
                          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 flex gap-2">
                          <input
                            type="text"
                            placeholder="Viết bình luận..."
                            value={newComment[post.id] || ""}
                            onChange={(e) =>
                              setNewComment({
                                ...newComment,
                                [post.id]: e.target.value,
                              })
                            }
                            onKeyPress={(e) => {
                              if (e.key === "Enter" && !e.shiftKey) {
                                e.preventDefault();
                                handleAddComment(post.id);
                              }
                            }}
                            className="cursor-target flex-1 rounded-full border border-input bg-muted px-4 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring hover:border-primary/50 transition-all duration-300"
                          />
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => handleAddComment(post.id)}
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
            ))}
          </div>
        </div>
      </div>

      {/* Image Lightbox Dialog */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-5xl w-full h-[90vh] p-0 bg-black/95 border-none">
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Close Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={closeLightbox}
              className="cursor-target absolute top-4 right-4 z-50 text-white hover:bg-white/20 rounded-full"
            >
              <X className="h-6 w-6" />
            </Button>

            {/* Previous Button */}
            {lightboxImages.length > 1 && (
              <Button
                variant="ghost"
                size="icon"
                onClick={prevImage}
                className="cursor-target absolute left-4 z-50 text-white hover:bg-white/20 rounded-full h-12 w-12"
              >
                <ChevronLeft className="h-8 w-8" />
              </Button>
            )}

            {/* Image */}
            <div className="relative w-full h-full flex items-center justify-center p-12">
              <img
                src={lightboxImages[currentImageIndex]}
                alt={`Image ${currentImageIndex + 1}`}
                className="max-w-full max-h-full object-contain"
              />
            </div>

            {/* Next Button */}
            {lightboxImages.length > 1 && (
              <Button
                variant="ghost"
                size="icon"
                onClick={nextImage}
                className="cursor-target absolute right-4 z-50 text-white hover:bg-white/20 rounded-full h-12 w-12"
              >
                <ChevronRight className="h-8 w-8" />
              </Button>
            )}

            {/* Image Counter */}
            {lightboxImages.length > 1 && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-sm">
                {currentImageIndex + 1} / {lightboxImages.length}
              </div>
            )}

            {/* Thumbnails */}
            {lightboxImages.length > 1 && (
              <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-2 max-w-full overflow-x-auto px-4 py-2">
                {lightboxImages.map((img, idx) => (
                  <div
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`cursor-target relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 transition-all duration-300 ${
                      idx === currentImageIndex
                        ? "ring-2 ring-white scale-110"
                        : "opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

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

export default function ProfilePage() {
  const { user } = useAuth();
  const [newPost, setNewPost] = useState("");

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

  const posts = [
    {
      id: 1,
      content:
        "Vừa hoàn thành dự án React mới! Rất hào hứng với những gì mình đã học được 🚀",
      image:
        "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800",
      likes: 24,
      comments: 5,
      shares: 2,
      timestamp: "2 giờ trước",
    },
    {
      id: 2,
      content: "Chia sẻ một số tips về TypeScript cho các bạn mới bắt đầu...",
      likes: 48,
      comments: 12,
      shares: 8,
      timestamp: "1 ngày trước",
    },
  ];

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
      <div className="relative h-72 md:h-96 bg-gradient-to-r from-primary/20 via-purple-500/20 to-pink-500/20">
        <div className="absolute bottom-4 right-4">
          <Button size="sm" variant="secondary">
            <ImageIcon className="h-4 w-4 mr-2" />
            Chỉnh sửa ảnh bìa
          </Button>
        </div>
      </div>

      {/* Profile Header */}
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="bg-background rounded-b-lg shadow-sm border-x border-b">
          <div className="relative -mt-20 px-6 pb-4">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div className="flex flex-col md:flex-row gap-4 items-center md:items-end">
                {/* Avatar */}
                <div className="relative">
                  <Avatar className="h-40 w-40 border-4 border-background shadow-lg">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback className="text-4xl bg-primary text-primary-foreground">
                      {user.name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <Button
                    size="icon"
                    variant="secondary"
                    className="absolute bottom-0 right-0 rounded-full"
                  >
                    <ImageIcon className="h-4 w-4" />
                  </Button>
                </div>

                {/* Name & Title */}
                <div className="text-center md:text-left mb-4">
                  <h1 className="text-3xl font-bold">{user.name}</h1>
                  <p className="text-muted-foreground">Full Stack Developer</p>
                  <p className="text-sm text-muted-foreground flex items-center justify-center md:justify-start gap-1 mt-1">
                    <Users className="h-4 w-4" />
                    <span>245 người theo dõi</span>
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button>
                  <UserPlus className="h-4 w-4 mr-2" />
                  Theo dõi
                </Button>
                <Button variant="outline">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Nhắn tin
                </Button>
                <Button variant="outline" size="icon">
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
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Giới thiệu</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Briefcase className="h-4 w-4" />
                  <span>Full Stack Developer</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>Đà Nẵng, Việt Nam</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>Tham gia tháng 1, 2024</span>
                </div>
                <Button variant="outline" className="w-full mt-4" size="sm">
                  Chỉnh sửa chi tiết
                </Button>
              </CardContent>
            </Card>

            {/* Photos Card */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">Ảnh</CardTitle>
                <Button variant="link" size="sm">
                  Xem tất cả
                </Button>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-2">
                  {photos.map((photo, index) => (
                    <div
                      key={index}
                      className="aspect-square rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity"
                    >
                      <img
                        src={photo}
                        alt={`Photo ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Center - Posts */}
          <div className="lg:col-span-2 space-y-4">
            {/* Create Post Card */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex gap-3">
                  <Avatar>
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <textarea
                    placeholder="Bạn đang nghĩ gì?"
                    value={newPost}
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                      setNewPost(e.target.value)
                    }
                    className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>
                <Separator className="my-4" />
                <div className="flex justify-between items-center">
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">
                      <ImageIcon className="h-4 w-4 mr-2 text-green-600" />
                      Ảnh
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Video className="h-4 w-4 mr-2 text-red-600" />
                      Video
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Smile className="h-4 w-4 mr-2 text-yellow-600" />
                      Cảm xúc
                    </Button>
                  </div>
                  <Button size="sm">Đăng</Button>
                </div>
              </CardContent>
            </Card>

            {/* Posts List */}
            {posts.map((post) => (
              <Card key={post.id}>
                <CardContent className="pt-6">
                  {/* Post Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{user.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {post.timestamp}
                        </p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* Post Content */}
                  <p className="mb-4">{post.content}</p>

                  {/* Post Image */}
                  {post.image && (
                    <div className="rounded-lg overflow-hidden mb-4">
                      <img
                        src={post.image}
                        alt="Post"
                        className="w-full h-auto"
                      />
                    </div>
                  )}

                  {/* Post Stats */}
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-1">
                        <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
                          <ThumbsUp className="h-3 w-3 text-white fill-white" />
                        </div>
                        <div className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center">
                          <Heart className="h-3 w-3 text-white fill-white" />
                        </div>
                      </div>
                      <span>{post.likes}</span>
                    </div>
                    <div className="flex gap-3">
                      <span>{post.comments} bình luận</span>
                      <span>{post.shares} chia sẻ</span>
                    </div>
                  </div>

                  <Separator />

                  {/* Post Actions */}
                  <div className="flex justify-around pt-2">
                    <Button variant="ghost" className="flex-1">
                      <ThumbsUp className="h-4 w-4 mr-2" />
                      Thích
                    </Button>
                    <Button variant="ghost" className="flex-1">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Bình luận
                    </Button>
                    <Button variant="ghost" className="flex-1">
                      <Share2 className="h-4 w-4 mr-2" />
                      Chia sẻ
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

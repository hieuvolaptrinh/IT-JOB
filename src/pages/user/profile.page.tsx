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
import { MapPin, Briefcase, Calendar, Mail, Edit } from "lucide-react";
import Link from "next/link";
import Routes from "@/routes";

export default function ProfilePage() {
  const { user } = useAuth();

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

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      {/* Cover Image */}
      <div className="relative h-48 md:h-64 bg-gradient-to-r from-primary/20 via-purple-500/20 to-pink-500/20 rounded-t-2xl" />

      {/* Profile Header */}
      <Card className="relative -mt-20 mx-4">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            {/* Avatar */}
            <Avatar className="h-32 w-32 border-4 border-background">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback className="text-3xl bg-primary text-primary-foreground">
                {user.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            {/* Info */}
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-3xl font-bold">{user.name}</h1>
                  <p className="text-muted-foreground mt-1">
                    Full Stack Developer
                  </p>
                </div>
                <Button asChild variant="outline" size="sm">
                  <Link href={Routes.profileEdit}>
                    <Edit className="h-4 w-4 mr-2" />
                    Chỉnh sửa
                  </Link>
                </Button>
              </div>

              <div className="flex flex-wrap gap-4 mt-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  <span>Tp. Hồ Chí Minh</span>
                </div>
                <div className="flex items-center gap-1">
                  <Briefcase className="h-4 w-4" />
                  <span>3 năm kinh nghiệm</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>Tham gia tháng 1/2024</span>
                </div>
                <div className="flex items-center gap-1">
                  <Mail className="h-4 w-4" />
                  <span>{user.email}</span>
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <Badge variant="secondary">React</Badge>
                <Badge variant="secondary">Next.js</Badge>
                <Badge variant="secondary">TypeScript</Badge>
                <Badge variant="secondary">Node.js</Badge>
              </div>
            </div>
          </div>

          <Separator className="my-6" />

          {/* Bio */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Giới thiệu</h2>
            <p className="text-muted-foreground leading-relaxed">
              Là một Full Stack Developer với hơn 3 năm kinh nghiệm trong việc
              phát triển ứng dụng web hiện đại. Đam mê công nghệ mới và luôn học
              hỏi để cải thiện kỹ năng. Có kinh nghiệm làm việc với React,
              Next.js, Node.js và các công nghệ liên quan.
            </p>
          </div>

          <Separator className="my-6" />

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-primary">12</p>
              <p className="text-sm text-muted-foreground">Bài đăng</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">245</p>
              <p className="text-sm text-muted-foreground">Người theo dõi</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">189</p>
              <p className="text-sm text-muted-foreground">Đang theo dõi</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Activity Section */}
      <div className="mt-6 space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Hoạt động gần đây</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-center py-8">
              Chưa có hoạt động nào
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

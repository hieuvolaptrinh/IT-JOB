"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/shadcn/card";
import { Button } from "@/components/ui/shadcn/button";
import { Input } from "@/components/ui/shadcn/input";
import { Label } from "@/components/ui/shadcn/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/shadcn/tabs";
import { Badge } from "@/components/ui/shadcn/badge";
import { 
  Building2, 
  MapPin,
  Users,
  Globe,
  Mail,
  Phone,
  Calendar,
  Edit,
  Save,
  Upload,
  Camera,
  Briefcase,
  Star,
  TrendingUp
} from "lucide-react";
import { cn } from "@/lib/utils";

const HRCompanyInfo = () => {
  const [isEditing, setIsEditing] = useState(false);

  // Hard-coded company data
  const [companyData, setCompanyData] = useState({
    name: "TechVision Solutions",
    tagline: "Innovating the Future of Technology",
    industry: "Information Technology",
    companySize: "500-1000 employees",
    founded: "2015",
    website: "https://techvision.com",
    email: "hr@techvision.com",
    phone: "+84 28 1234 5678",
    address: "123 Nguyen Hue Street, District 1",
    city: "Ho Chi Minh City",
    country: "Vietnam",
    description: "TechVision Solutions is a leading technology company specializing in software development, cloud solutions, and digital transformation services. We help businesses leverage cutting-edge technology to achieve their goals.",
    logo: "https://api.dicebear.com/7.x/initials/svg?seed=TechVision",
    coverImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=400&fit=crop",
    benefits: [
      "Competitive salary and bonuses",
      "Health insurance",
      "Flexible working hours",
      "Remote work options",
      "Professional development",
      "Team building activities"
    ],
    stats: {
      totalJobs: 24,
      activeJobs: 18,
      totalApplications: 456,
      hiredCandidates: 89,
      rating: 4.7
    }
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold font-mono bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            Thông Tin Công Ty
          </h1>
          <p className="text-muted-foreground text-lg">
            Quản lý hồ sơ và thông tin công ty của bạn
          </p>
        </div>
        <Button 
          onClick={() => setIsEditing(!isEditing)}
          className={cn(
            "gap-2 cursor-target",
            isEditing 
              ? "bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
              : "bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700"
          )}
        >
          {isEditing ? (
            <>
              <Save className="h-4 w-4" />
              Lưu Thay Đổi
            </>
          ) : (
            <>
              <Edit className="h-4 w-4" />
              Chỉnh Sửa
            </>
          )}
        </Button>
      </div>

      {/* Cover Image & Logo */}
      <Card className="overflow-hidden cursor-target">
        <div className="relative h-64 bg-gradient-to-r from-blue-500 to-cyan-500">
          <img 
            src={companyData.coverImage} 
            alt="Cover" 
            className="w-full h-full object-cover"
          />
          {isEditing && (
            <Button 
              variant="secondary" 
              size="sm" 
              className="absolute top-4 right-4 gap-2 cursor-target"
            >
              <Camera className="h-4 w-4" />
              Đổi Ảnh Bìa
            </Button>
          )}
        </div>
        <CardContent className="relative pt-16 pb-6">
          <div className="absolute -top-16 left-6">
            <div className="relative">
              <div className="w-32 h-32 rounded-2xl bg-white p-2 shadow-xl ring-4 ring-background">
                <img 
                  src={companyData.logo} 
                  alt={companyData.name}
                  className="w-full h-full rounded-xl object-cover"
                />
              </div>
              {isEditing && (
                <Button 
                  size="sm" 
                  className="absolute -bottom-2 -right-2 h-8 w-8 p-0 rounded-full cursor-target"
                >
                  <Upload className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
          <div className="ml-40 space-y-2">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-3xl font-bold">{companyData.name}</h2>
                <p className="text-muted-foreground mt-1">{companyData.tagline}</p>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 fill-yellow-500 text-yellow-500" />
                <span className="text-2xl font-bold">{companyData.stats.rating}</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              <Badge variant="outline" className="gap-1">
                <Building2 className="h-3 w-3" />
                {companyData.industry}
              </Badge>
              <Badge variant="outline" className="gap-1">
                <Users className="h-3 w-3" />
                {companyData.companySize}
              </Badge>
              <Badge variant="outline" className="gap-1">
                <Calendar className="h-3 w-3" />
                Founded {companyData.founded}
              </Badge>
              <Badge variant="outline" className="gap-1">
                <MapPin className="h-3 w-3" />
                {companyData.city}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="cursor-target hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tổng Công Việc</p>
                <p className="text-3xl font-bold text-blue-600">{companyData.stats.totalJobs}</p>
              </div>
              <Briefcase className="h-10 w-10 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="cursor-target hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Đang Tuyển</p>
                <p className="text-3xl font-bold text-green-600">{companyData.stats.activeJobs}</p>
              </div>
              <TrendingUp className="h-10 w-10 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="cursor-target hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Đơn Ứng Tuyển</p>
                <p className="text-3xl font-bold text-purple-600">{companyData.stats.totalApplications}</p>
              </div>
              <Users className="h-10 w-10 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="cursor-target hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Đã Tuyển</p>
                <p className="text-3xl font-bold text-orange-600">{companyData.stats.hiredCandidates}</p>
              </div>
              <Star className="h-10 w-10 text-orange-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="cursor-target hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tỷ Lệ Thành Công</p>
                <p className="text-3xl font-bold text-cyan-600">
                  {Math.round((companyData.stats.hiredCandidates / companyData.stats.totalApplications) * 100)}%
                </p>
              </div>
              <TrendingUp className="h-10 w-10 text-cyan-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Information */}
      <Tabs defaultValue="basic" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="basic" className="cursor-target">Thông Tin Cơ Bản</TabsTrigger>
          <TabsTrigger value="contact" className="cursor-target">Thông Tin Liên Hệ</TabsTrigger>
          <TabsTrigger value="benefits" className="cursor-target">Phúc Lợi & Văn Hóa</TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Tổng Quan Công Ty</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="companyName">Tên Công Ty</Label>
                <Input 
                  id="companyName" 
                  value={companyData.name} 
                  disabled={!isEditing}
                  className="cursor-target"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tagline">Khẩu Hiệu</Label>
                <Input 
                  id="tagline" 
                  value={companyData.tagline} 
                  disabled={!isEditing}
                  className="cursor-target"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="industry">Ngành Nghề</Label>
                  <Input 
                    id="industry" 
                    value={companyData.industry} 
                    disabled={!isEditing}
                    className="cursor-target"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="size">Quy Mô Công Ty</Label>
                  <Input 
                    id="size" 
                    value={companyData.companySize} 
                    disabled={!isEditing}
                    className="cursor-target"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Mô Tả</Label>
                <textarea 
                  id="description"
                  value={companyData.description}
                  disabled={!isEditing}
                  rows={5}
                  className="w-full px-3 py-2 border rounded-md cursor-target"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contact" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Thông Tin Liên Hệ</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="website">Website</Label>
                <div className="flex gap-2">
                  <Globe className="h-5 w-5 text-muted-foreground mt-2" />
                  <Input 
                    id="website" 
                    value={companyData.website} 
                    disabled={!isEditing}
                    className="cursor-target"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="flex gap-2">
                  <Mail className="h-5 w-5 text-muted-foreground mt-2" />
                  <Input 
                    id="email" 
                    value={companyData.email} 
                    disabled={!isEditing}
                    className="cursor-target"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Số Điện Thoại</Label>
                <div className="flex gap-2">
                  <Phone className="h-5 w-5 text-muted-foreground mt-2" />
                  <Input 
                    id="phone" 
                    value={companyData.phone} 
                    disabled={!isEditing}
                    className="cursor-target"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Địa Chỉ</Label>
                <div className="flex gap-2">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-2" />
                  <Input 
                    id="address" 
                    value={companyData.address} 
                    disabled={!isEditing}
                    className="cursor-target"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">Thành Phố</Label>
                  <Input 
                    id="city" 
                    value={companyData.city} 
                    disabled={!isEditing}
                    className="cursor-target"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="country">Quốc Gia</Label>
                  <Input 
                    id="country" 
                    value={companyData.country} 
                    disabled={!isEditing}
                    className="cursor-target"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="benefits" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Phúc Lợi Nhân Viên</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {companyData.benefits.map((benefit, index) => (
                  <div 
                    key={index} 
                    className="flex items-center gap-3 p-4 rounded-lg border hover:bg-muted/50 transition-colors cursor-target"
                  >
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold">
                      {index + 1}
                    </div>
                    <p className="font-medium">{benefit}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default HRCompanyInfo;

"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/shadcn/card";
import { Badge } from "@/components/ui/shadcn/badge";
import { Button } from "@/components/ui/shadcn/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/shadcn/tabs";
import { Separator } from "@/components/ui/shadcn/separator";
import {
  Building2,
  MapPin,
  Users,
  Calendar,
  Globe,
  Mail,
  Phone,
  Facebook,
  Linkedin,
  Briefcase,
  DollarSign,
  Clock,
  Heart,
  Share2,
  Star,
  ChevronRight,
  MessageSquare,
} from "lucide-react";
import { Company, CompanyJob, Review } from "@/types/company.type";

interface CompanyDetailPageProps {
  company: Company;
}

const CompanyDetailPage = ({ company }: CompanyDetailPageProps) => {
  const [isFollowing, setIsFollowing] = useState(company.isFollowing || false);
  const [selectedJobLevel, setSelectedJobLevel] = useState<string>("all");
  const [visibleReviews, setVisibleReviews] = useState(3);

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  const handleLoadMoreReviews = () => {
    setVisibleReviews((prev) => prev + 3);
  };

  const filteredJobs =
    selectedJobLevel === "all"
      ? company.jobs
      : company.jobs?.filter((job) => job.level === selectedJobLevel);

  return (
    <div className="min-h-screen bg-background">
      {/* Cover & Header */}
      <div className="relative">
        {/* Cover Image */}
        <div className="relative w-full h-64 md:h-80 bg-gradient-to-br from-primary/20 via-primary/10 to-background">
          {company.coverUrl && (
            <Image
              src={company.coverUrl}
              alt={`${company.name} cover`}
              fill
              className="object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        </div>

        {/* Company Header */}
        <div className="max-w-7xl mx-auto px-4 -mt-20 relative z-10">
          <Card className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row gap-6">
              {/* Logo */}
              <div className="relative w-32 h-32 flex-shrink-0 rounded-xl overflow-hidden bg-background border-4 border-background shadow-lg">
                <Image
                  src={company.logoUrl}
                  alt={company.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <h1 className="text-3xl md:text-4xl font-bold mb-2">
                      {company.name}
                    </h1>
                    <div className="flex flex-wrap items-center gap-3">
                      <Badge variant="default" className="cursor-target">
                        {company.type}
                      </Badge>
                      {company.rating && (
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-semibold">
                            {company.rating}
                          </span>
                          <span className="text-muted-foreground">
                            ({company.reviews} đánh giá)
                          </span>
                        </div>
                      )}
                      {company.followers && (
                        <div className="text-sm text-muted-foreground">
                          {company.followers.toLocaleString()} người theo dõi
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button
                      variant={isFollowing ? "outline" : "default"}
                      onClick={handleFollow}
                      className="cursor-target"
                    >
                      <Heart
                        className={`h-4 w-4 mr-2 ${
                          isFollowing ? "fill-current" : ""
                        }`}
                      />
                      {isFollowing ? "Đang theo dõi" : "Theo dõi"}
                    </Button>
                    <Button variant="outline" className="cursor-target">
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Quick Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>{company.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span>{company.size} nhân sự</span>
                  </div>
                  {company.foundedAt && (
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>Thành lập {company.foundedAt}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-sm font-medium text-primary">
                    <Briefcase className="h-4 w-4" />
                    <span>{company.openJobsCount} vị trí tuyển dụng</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  Giới thiệu công ty
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-sm max-w-none text-muted-foreground whitespace-pre-line">
                  {company.description}
                </div>
              </CardContent>
            </Card>

            {/* Tech Stack */}
            <Card>
              <CardHeader>
                <CardTitle>Công nghệ sử dụng</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {company.techStack.map((tech, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="text-sm py-1.5 px-3 cursor-target"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Locations */}
            {company.locations && company.locations.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Địa điểm làm việc
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {company.locations.map((location) => (
                      <div
                        key={location.id}
                        className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-target"
                      >
                        <MapPin className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <div className="font-medium flex items-center gap-2">
                            {location.city}
                            {location.isPrimary && (
                              <Badge variant="default" className="text-xs">
                                Văn phòng chính
                              </Badge>
                            )}
                          </div>
                          <div className="text-sm text-muted-foreground mt-1">
                            {location.address}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Jobs */}
            <Card id="jobs">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Briefcase className="h-5 w-5" />
                    Vị trí đang tuyển dụng ({company.openJobsCount})
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                {/* Job Filter */}
                <div className="mb-6">
                  <Tabs defaultValue="all" onValueChange={setSelectedJobLevel}>
                    <TabsList>
                      <TabsTrigger value="all" className="cursor-target">
                        Tất cả
                      </TabsTrigger>
                      <TabsTrigger value="Junior" className="cursor-target">
                        Junior
                      </TabsTrigger>
                      <TabsTrigger value="Mid" className="cursor-target">
                        Middle
                      </TabsTrigger>
                      <TabsTrigger value="Senior" className="cursor-target">
                        Senior
                      </TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>

                {/* Job List */}
                {filteredJobs && filteredJobs.length > 0 ? (
                  <div className="space-y-4">
                    {filteredJobs.map((job) => (
                      <JobCard
                        key={job.id}
                        job={job}
                        companyName={company.name}
                        companyLogo={company.logoUrl}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    Không có vị trí tuyển dụng phù hợp
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Contact Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Thông tin liên hệ</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {company.website && (
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm hover:text-primary transition-colors cursor-target group"
                  >
                    <Globe className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                    <span className="line-clamp-1">{company.website}</span>
                  </a>
                )}
                {company.email && (
                  <a
                    href={`mailto:${company.email}`}
                    className="flex items-center gap-3 text-sm hover:text-primary transition-colors cursor-target group"
                  >
                    <Mail className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                    <span>{company.email}</span>
                  </a>
                )}
                {company.phone && (
                  <a
                    href={`tel:${company.phone}`}
                    className="flex items-center gap-3 text-sm hover:text-primary transition-colors cursor-target group"
                  >
                    <Phone className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                    <span>{company.phone}</span>
                  </a>
                )}
                {company.facebook && (
                  <a
                    href={company.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm hover:text-primary transition-colors cursor-target group"
                  >
                    <Facebook className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                    <span>Facebook</span>
                  </a>
                )}
                {company.linkedin && (
                  <a
                    href={company.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm hover:text-primary transition-colors cursor-target group"
                  >
                    <Linkedin className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                    <span>LinkedIn</span>
                  </a>
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardContent className="pt-6">
                <Button
                  className="w-full mb-3 cursor-target"
                  onClick={() => {
                    document
                      .getElementById("jobs")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <Briefcase className="h-4 w-4 mr-2" />
                  Xem tất cả việc làm
                </Button>
                <Button variant="outline" className="w-full cursor-target">
                  <Share2 className="h-4 w-4 mr-2" />
                  Chia sẻ công ty
                </Button>
              </CardContent>
            </Card>

            {/* Company Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Thống kê</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Vị trí tuyển dụng
                  </span>
                  <span className="font-semibold">{company.openJobsCount}</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Người theo dõi
                  </span>
                  <span className="font-semibold">
                    {company.followers?.toLocaleString()}
                  </span>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Đánh giá
                  </span>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{company.rating}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Reviews */}
            <Card id="reviews">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <MessageSquare className="h-5 w-5" />
                  Đánh giá ({company.reviews || 0})
                </CardTitle>
              </CardHeader>
              <CardContent>
                {company.reviewList && company.reviewList.length > 0 ? (
                  <div className="space-y-6">
                    {company.reviewList
                      .slice(0, visibleReviews)
                      .map((review) => (
                        <div key={review.id} className="flex gap-3">
                          <div className="relative w-8 h-8 flex-shrink-0 rounded-full overflow-hidden bg-muted">
                            <Image
                              src={
                                review.userAvatar ||
                                "https://github.com/shadcn.png"
                              }
                              alt={review.userName}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <h4 className="font-semibold text-sm">
                                {review.userName}
                              </h4>
                              <span className="text-xs text-muted-foreground">
                                {new Date(review.createdAt).toLocaleDateString(
                                  "vi-VN"
                                )}
                              </span>
                            </div>
                            <div className="flex items-center gap-0.5 mb-1">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-3 w-3 ${
                                    i < review.rating
                                      ? "fill-yellow-400 text-yellow-400"
                                      : "text-muted-foreground/30"
                                  }`}
                                />
                              ))}
                            </div>
                            <p className="text-sm text-muted-foreground line-clamp-3">
                              {review.comment}
                            </p>
                          </div>
                        </div>
                      ))}

                    {company.reviewList.length > visibleReviews && (
                      <Button
                        variant="outline"
                        className="w-full text-sm"
                        onClick={handleLoadMoreReviews}
                      >
                        Xem thêm đánh giá
                      </Button>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground text-sm">
                    Chưa có đánh giá nào
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

// Job Card Component
const JobCard = ({
  job,
  companyName,
  companyLogo,
}: {
  job: CompanyJob;
  companyName: string;
  companyLogo: string;
}) => {
  return (
    <Link href={`/jobs/${job.slug}`} className="block group cursor-target">
      <Card className="hover:shadow-md hover:border-primary/50 transition-all duration-300">
        <CardContent className="p-4">
          <div className="flex items-start gap-4">
            {/* Company Logo */}
            <div className="relative w-12 h-12 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
              <Image
                src={companyLogo}
                alt={companyName}
                fill
                className="object-cover"
              />
            </div>

            {/* Job Info */}
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-base mb-1 group-hover:text-primary transition-colors line-clamp-1">
                {job.title}
              </h3>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground mb-3">
                <div className="flex items-center gap-1">
                  <DollarSign className="h-3.5 w-3.5" />
                  <span>{job.salary}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{job.workType}</span>
                </div>
                {job.applications && (
                  <div className="flex items-center gap-1">
                    <Users className="h-3.5 w-3.5" />
                    <span>{job.applications} ứng viên</span>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  <Badge variant="outline" className="text-xs">
                    {job.level}
                  </Badge>
                  {job.techStack.slice(0, 3).map((tech, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                  {job.techStack.length > 3 && (
                    <Badge variant="secondary" className="text-xs">
                      +{job.techStack.length - 3}
                    </Badge>
                  )}
                </div>

                <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default CompanyDetailPage;

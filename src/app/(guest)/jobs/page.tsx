import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  Clock,
  DollarSign,
  Users,
  Calendar,
  Bookmark,
  Eye,
} from "lucide-react";
import Image from "next/image";

// Mock data - Trong thực tế sẽ fetch từ API
const jobsList = [
  {
    id: "1",
    title: "Flutter Mobile Apps Developer (Android, iOS, Dart)",
    company: "CÔNG TY TNHH L.C.S",
    logo: "/logo-company.jpg",
    location: "Đà Nẵng",
    salary: "15 - 25 triệu VND",
    type: "Full-time",
    level: "Middle",
    postedDate: "2 ngày trước",
    applications: 24,
    skills: ["Flutter", "Dart", "Firebase", "REST API"],
    description:
      "Chúng tôi đang tìm kiếm một Flutter Mobile Apps Developer có kinh nghiệm...",
  },
  {
    id: "2",
    title: "Senior React.js Developer",
    company: "TechViet Solutions",
    logo: "/logo-company.jpg",
    location: "Hà Nội",
    salary: "20 - 35 triệu VND",
    type: "Full-time",
    level: "Senior",
    postedDate: "1 ngày trước",
    applications: 18,
    skills: ["React", "TypeScript", "Node.js", "MongoDB"],
    description: "Cơ hội làm việc với team frontend hàng đầu...",
  },
  {
    id: "3",
    title: "DevOps Engineer",
    company: "CloudTech Vietnam",
    logo: "/logo-company.jpg",
    location: "TP.HCM",
    salary: "25 - 40 triệu VND",
    type: "Full-time",
    level: "Senior",
    postedDate: "3 ngày trước",
    applications: 31,
    skills: ["AWS", "Docker", "Kubernetes", "CI/CD"],
    description: "Tham gia xây dựng hạ tầng cloud scalable...",
  },
];

const JobsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Việc làm IT</h1>
          <p className="text-muted-foreground">
            Khám phá những cơ hội nghề nghiệp tuyệt vời trong lĩnh vực công nghệ
          </p>
        </div>

        {/* Filter Section */}
        <div className="mb-6 flex flex-wrap gap-2">
          <Badge variant="secondary" className="cursor-target">
            Tất cả
          </Badge>
          <Badge variant="outline" className="cursor-target">
            Frontend
          </Badge>
          <Badge variant="outline" className="cursor-target">
            Backend
          </Badge>
          <Badge variant="outline" className="cursor-target">
            Mobile
          </Badge>
          <Badge variant="outline" className="cursor-target">
            DevOps
          </Badge>
          <Badge variant="outline" className="cursor-target">
            Full-stack
          </Badge>
        </div>

        {/* Jobs List */}
        <div className="space-y-6">
          {jobsList.map((job) => (
            <Card
              key={job.id}
              className="hover:shadow-lg transition-all duration-300 border-l-4 border-l-primary/20 hover:border-l-primary"
            >
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Company Logo */}
                  <div className="flex-shrink-0">
                    <Image
                      src={job.logo}
                      alt={job.company}
                      width={80}
                      height={80}
                      className="cursor-target rounded-lg shadow-md"
                    />
                  </div>

                  {/* Job Information */}
                  <div className="flex-1 space-y-3">
                    <div>
                      <Link
                        href={`/jobs/${job.id}`}
                        className="cursor-target group"
                      >
                        <h2 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors leading-tight">
                          {job.title}
                        </h2>
                      </Link>
                      <p className="text-muted-foreground">{job.company}</p>
                    </div>

                    {/* Job Meta */}
                    <div className="flex flex-wrap gap-3">
                      <Badge
                        variant="secondary"
                        className="cursor-target text-xs"
                      >
                        <MapPin className="cursor-target h-3 w-3 mr-1" />
                        {job.location}
                      </Badge>
                      <Badge
                        variant="secondary"
                        className="cursor-target text-xs"
                      >
                        <DollarSign className="cursor-target h-3 w-3 mr-1" />
                        {job.salary}
                      </Badge>
                      <Badge
                        variant="secondary"
                        className="cursor-target text-xs"
                      >
                        <Clock className="cursor-target h-3 w-3 mr-1" />
                        {job.type}
                      </Badge>
                      <Badge
                        variant="secondary"
                        className="cursor-target text-xs"
                      >
                        <Users className="cursor-target h-3 w-3 mr-1" />
                        {job.level}
                      </Badge>
                    </div>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-2">
                      {job.skills.map((skill, index) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="cursor-target text-xs hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {job.description}
                    </p>

                    {/* Footer */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="cursor-target h-3 w-3" />
                          <span>{job.postedDate}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="cursor-target h-3 w-3" />
                          <span>{job.applications} ứng viên</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col gap-2 lg:w-40">
                    <Link href={`/jobs/${job.id}`}>
                      <Button className="cursor-target w-full" size="sm">
                        <Eye className="cursor-target h-4 w-4 mr-2" />
                        Xem chi tiết
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      className="cursor-target w-full"
                      size="sm"
                    >
                      <Bookmark className="cursor-target h-4 w-4 mr-2" />
                      Lưu việc
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <Button variant="outline" className="cursor-target">
            Xem thêm việc làm
          </Button>
        </div>
      </div>
    </div>
  );
};

export default JobsPage;

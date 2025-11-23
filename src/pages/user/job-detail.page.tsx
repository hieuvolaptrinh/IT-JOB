import CompanyJobInfo from "@/sections/user/job/company-job-info.section";
import JobDescription from "@/sections/user/job/job-description.section";
import JobRequirements from "@/sections/user/job/job-requirements.section";
import JobBenefits from "@/sections/user/job/job-benefits.section";
import CompanyInfo from "@/sections/user/job/company-info.section";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/shadcn/tabs";

type Props = {
  jobId: string;
};

// Mock API
const getJobData = async (jobId: string) => {
  return {
    id: jobId,
    title: "Flutter Mobile Apps Developer (Android, iOS, Dart)",
    company: "CÔNG TY TNHH L.C.S",
    location: "Đà Nẵng",
    salary: "15 - 25 triệu VND",
    type: "Full-time",
    level: "Middle",
    postedDate: "2 ngày trước",
    applications: 24,
    description: {
      overview:
        "Chúng tôi đang tìm kiếm một Flutter Mobile Apps Developer tài năng...",
      responsibilities: [
        "Phát triển & duy trì ứng dụng Flutter",
        "Thiết kế UI/UX",
      ],
      teamWork: ["Làm việc với PM", "Tham gia sprint"],
      impact: ["Ứng dụng hàng triệu người dùng"],
    },
    requirements: {
      technical: ["Flutter/Dart", "Android Studio", "REST API"],
      experience: ["2 năm kinh nghiệm trở lên"],
      education: ["Cử nhân CNTT"],
      soft: ["Giải quyết vấn đề", "Làm việc nhóm"],
    },
    benefits: {
      salary: ["15–25 triệu", "Thưởng quý"],
      welfare: ["BHYT", "Du lịch"],
      growth: ["Đào tạo", "Hội thảo công nghệ"],
      environment: ["Văn phòng hiện đại"],
    },
    companyInfo: {
      name: "CÔNG TY TNHH L.C.S",
      logo: "/logo-company.jpg",
      size: "50-100",
      founded: "2015",
      industry: "Công nghệ",
      website: "https://lcs.com.vn",
      location: "Đà Nẵng",
      email: "hr@lcs.com.vn",
      phone: "+84 236 123 4567",
      description: "Chúng tôi là công ty phát triển mobile/web hàng đầu.",
    },
  };
};

export default async function JobDetailPage({ jobId }: Props) {
  const jobData = await getJobData(jobId);

  const jobHeaderData = {
    title: jobData.title,
    company: jobData.company,
    logo: jobData.companyInfo.logo,
    location: jobData.location,
    salary: jobData.salary,
    type: jobData.type,
    level: jobData.level,
    postedDate: jobData.postedDate,
    applications: jobData.applications,
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Job Header */}
        <CompanyJobInfo job={jobHeaderData} />

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="description" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="description">Mô tả công việc</TabsTrigger>
                <TabsTrigger value="requirements">Yêu cầu</TabsTrigger>
                <TabsTrigger value="benefits">Quyền lợi</TabsTrigger>
              </TabsList>

              <TabsContent value="description">
                <JobDescription description={jobData.description} />
              </TabsContent>

              <TabsContent value="requirements">
                <JobRequirements requirements={jobData.requirements} />
              </TabsContent>

              <TabsContent value="benefits">
                <JobBenefits benefits={jobData.benefits} />
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-1">
            <CompanyInfo company={jobData.companyInfo} />
          </div>
        </div>
      </div>
    </div>
  );
}

import CompanyJobInfo from "@/components/custom/jobs/company.job.info";
import JobDescription from "@/components/custom/jobs/job.description";
import JobRequirements from "@/components/custom/jobs/job.requirements";
import JobBenefits from "@/components/custom/jobs/job.benefits";
import CompanyInfo from "@/components/custom/jobs/company.info";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Props = {
  params: Promise<{ id: string }>;
  // SEARCH PARAMS
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

// Mock data - In real app, this would come from API/database
const getJobData = async (jobId: string) => {
  // Simulate API call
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
        "Chúng tôi đang tìm kiếm một Flutter Mobile Apps Developer tài năng và đam mê để gia nhập đội ngũ phát triển di động của chúng tôi. Bạn sẽ chịu trách nhiệm thiết kế, phát triển và duy trì các ứng dụng di động chất lượng cao cho cả Android và iOS, sử dụng Flutter framework.",
      responsibilities: [
        "Phát triển và duy trì ứng dụng mobile sử dụng Flutter/Dart",
        "Thiết kế UI/UX responsive và tương tác mượt mà",
        "Tích hợp APIs và xử lý dữ liệu real-time",
        "Tối ưu hóa hiệu suất ứng dụng cho cả Android và iOS",
      ],
      teamWork: [
        "Làm việc chặt chẽ với Product Manager và Designer",
        "Tham gia daily standups và sprint planning",
      ],
      impact: [
        "Ứng dụng được hàng triệu người dùng sử dụng",
        "Tác động trực tiếp đến trải nghiệm khách hàng",
      ],
    },
    requirements: {
      technical: [
        "Flutter/Dart programming",
        "Android Studio & Xcode",
        "REST API integration",
        "State management (Provider, Bloc)",
      ],
      experience: [
        "2+ years Flutter development",
        "Mobile app deployment experience",
      ],
      education: [
        "Bachelor's in Computer Science",
        "Mobile Development certification",
      ],
      soft: [
        "Problem-solving skills",
        "Team collaboration",
        "English communication",
      ],
    },
    benefits: {
      salary: [
        "Lương cạnh tranh: 15-25 triệu VND",
        "Thưởng hiệu suất hàng quý",
      ],
      welfare: ["Bảo hiểm sức khỏe cao cấp", "Du lịch công ty hàng năm"],
      growth: ["Đào tạo kỹ năng chuyên môn", "Tham gia hội thảo công nghệ"],
      environment: ["Văn phòng hiện đại, thoáng mát", "Team trẻ, năng động"],
    },
    companyInfo: {
      name: "CÔNG TY TNHH L.C.S",
      logo: "/logo-company.jpg",
      size: "50-100 nhân viên",
      founded: "2015",
      industry: "Công nghệ thông tin",
      website: "https://lcs.com.vn",
      location: "Đà Nẵng, Việt Nam",
      email: "hr@lcs.com.vn",
      phone: "+84 236 123 4567",
      description:
        "Chúng tôi là công ty công nghệ hàng đầu chuyên phát triển các giải pháp di động và web cho doanh nghiệp.",
    },
  };
};

const JobDetail = async ({ params }: Props) => {
  const jobId = (await params).id;

  // In real app: const job = await fetch(`/api/jobs/${jobId}`).then(res => res.json());
  const jobData = await getJobData(jobId);

  // Prepare job header data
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
          {/* Left Content - Job Details */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="description" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="description" className="cursor-target">
                  Mô tả công việc
                </TabsTrigger>
                <TabsTrigger value="requirements" className="cursor-target">
                  Yêu cầu
                </TabsTrigger>
                <TabsTrigger value="benefits" className="cursor-target">
                  Quyền lợi
                </TabsTrigger>
              </TabsList>

              <TabsContent value="description" className="space-y-6">
                <JobDescription description={jobData.description} />
              </TabsContent>

              <TabsContent value="requirements" className="space-y-6">
                <JobRequirements requirements={jobData.requirements} />
              </TabsContent>

              <TabsContent value="benefits" className="space-y-6">
                <JobBenefits benefits={jobData.benefits} />
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Sidebar - Company Info */}
          <div className="lg:col-span-1">
            <CompanyInfo company={jobData.companyInfo} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;

"use client";
import AnimatedList from "@/components/ui/react.bits/AnimatedList";
import SectionTitle from "@/components/ui/customs/section-title";

const fresherJobs = [
  "Việc làm Fresher Java",
  "Việc làm Fresher Javascript",
  "Việc làm Fresher PHP",
  "Việc làm Fresher Python",
  "Việc làm Fresher ReactJS",
  "Việc làm Fresher NodeJS",
  "Việc làm Fresher C/C++",
];

const industryJobs = [
  "Việc làm IT ngành Viễn thông",
  "Việc làm IT ngành Game / Giải trí",
  "Việc làm IT ngành Fintech",
  "Việc làm IT ngành Phần cứng",
  "Việc làm IT ngành Phần mềm",
  "Việc làm IT ngành Quảng cáo truyền thông",
  "Việc làm IT ngành Dịch vụ IT",
];

const companies = [
  "Công ty ngành Product",
  "Công ty ngành Ngân hàng",
  "Công ty ngành Viễn thông",
  "Công ty ngành Game / Giải trí",
  "Công ty ngành Quảng Cáo Truyền Thông",
  "Công ty ngành Dịch vụ IT",
  "Công ty ngành Fintech",
];

export default function JobLists() {
  return (
    <div className=" mx-auto p-6 ">
      <SectionTitle 
        title="Tìm Kiếm Nhanh" 
        subtitle="Các danh mục việc làm và công ty được tìm kiếm nhiều nhất"
        className="mb-10"
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-1 justify-items-center">
        <AnimatedList
          title="TOP Việc làm cho Fresher"
          items={fresherJobs}
          onItemSelect={(item) => console.log("Chọn:", item)}
        />
        <AnimatedList
          title="TOP Việc làm theo ngành nghề"
          items={industryJobs}
          onItemSelect={(item) => console.log("Chọn:", item)}
        />
        <AnimatedList
          title="TOP Công ty theo ngành nghề"
          items={companies}
          onItemSelect={(item) => console.log("Chọn:", item)}
        />
      </div>
    </div>
  );
}

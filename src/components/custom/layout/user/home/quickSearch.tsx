"use client";
import AnimatedList from "@/components/custom/react.bits/AnimatedList";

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
      <div className=" text-center sm:text-left mb-10">
        <h2 className="text-3xl font-extrabold relative inline-block">
          <span className="bg-gradient-to-r from-red-400 to-yellow-400 bg-clip-text text-transparent">
            Tìm kiếm nhanh
          </span>
          <span className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-red-400 to-yellow-400 rounded-full opacity-30"></span>
        </h2>
      </div>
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

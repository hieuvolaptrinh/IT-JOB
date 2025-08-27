"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { MoveLeft, MoveRight } from "lucide-react";
import Image from "next/image";
import { X } from "lucide-react";
import { useState } from "react";

const jobs = [
  {
    icon: "https://www.itjobs.com.vn/Upload/Employer/CyberLogitec-Vietnam-logo.jpg",
    company: "CyberLogitec Vietnam Co., Ltd.",
    title: "Business Analyst (Senior)",
    location: "Quận Tân Bình, Hồ Chí Minh",
    tags: ["Agile", "Business Analyst"],
  },
  {
    icon: "https://www.itjobs.com.vn/Upload/Employer/CyberLogitec-Vietnam-logo.jpg",
    company: "CÔNG TY TNHH XT SOLUTION",
    title: "Senior Back-end Developer",
    location: "Quận Bình Thạnh, Hồ Chí Minh",
    tags: ["NodeJS", "NoSQL", "Restful Api", "TypeScript"],
  },
  {
    icon: "https://www.itjobs.com.vn/Upload/Employer/CyberLogitec-Vietnam-logo.jpg",
    company: "CÔNG TY TNHH AIRQUAY VINA",
    title: "[Ha Noi] Full-Stack Developer (IT FIELD)",
    location: "Quận Nam Từ Liêm, Hà Nội",
    tags: ["JavaScript", "Full-Stack", "ReactJS"],
  },
  {
    icon: "https://www.itjobs.com.vn/Upload/Employer/CyberLogitec-Vietnam-logo.jpg",
    company: "Trung tâm Công nghệ thông tin BIDV",
    title: "Chuyên viên Quản trị mạng truyền thông",
    location: "Quận Cầu Giấy, Hà Nội",
    tags: ["Cisco", "Network", "IT Security"],
  },
  {
    icon: "https://www.itjobs.com.vn/Upload/Employer/CyberLogitec-Vietnam-logo.jpg",
    company: "BIDV - Trung tâm Phát triển ngân hàng số",
    title: "Chuyên viên Kiểm soát chất lượng phần mềm",
    location: "Quận Hai Bà Trưng, Hà Nội",
    tags: ["QC", "Tester", "Automation Tester", "Manual Test"],
  },
  {
    icon: "https://www.itjobs.com.vn/Upload/Employer/CyberLogitec-Vietnam-logo.jpg",
    company: "DTS Software Viet Nam",
    title: "BUSINESS ANALYST (BA)",
    location: "Quận Ba Đình, Hà Nội",
    tags: ["Business Analyst"],
  },
  {
    icon: "https://www.itjobs.com.vn/Upload/Employer/CyberLogitec-Vietnam-logo.jpg",
    company: "BIDV - Ban Quản lý & Phát triển Corebanking",
    title: "Chuyên viên Phát triển API và Tích hợp",
    location: "Quận Hai Bà Trưng, Hà Nội",
    tags: ["Java", "SQL", "Git", "Java EE", "API"],
  },
  {
    icon: "https://www.itjobs.com.vn/Upload/Employer/CyberLogitec-Vietnam-logo.jpg",
    company: "LG CNS Việt Nam",
    title: "Back-End Developer (Java, SQL)",
    location: "Quận Nam Từ Liêm, Hà Nội",
    tags: ["Java", "SQL", "Back-End", "Spring", "API"],
  },
  {
    icon: "https://www.itjobs.com.vn/Upload/Employer/CyberLogitec-Vietnam-logo.jpg",
    company: "Ngân hàng TMCP An Bình (ABBANK)",
    title: "Data analyst (Python, SQL)",
    location: "Quận Đống Đa, Hà Nội",
    tags: ["SQL", "Data Analytics", "Data Warehouse"],
  },
  {
    icon: "https://www.itjobs.com.vn/Upload/Employer/CyberLogitec-Vietnam-logo.jpg",
    company: "CyberLogitec Vietnam Co., Ltd.",
    title: "Business Analyst (Senior)",
    location: "Quận Tân Bình, Hồ Chí Minh",
    tags: ["Agile", "Business Analyst"],
  },
  {
    icon: "https://www.itjobs.com.vn/Upload/Employer/CyberLogitec-Vietnam-logo.jpg",
    company: "CÔNG TY TNHH XT SOLUTION",
    title: "Senior Back-end Developer",
    location: "Quận Bình Thạnh, Hồ Chí Minh",
    tags: ["NodeJS", "NoSQL", "Restful Api", "TypeScript"],
  },
  {
    icon: "https://www.itjobs.com.vn/Upload/Employer/CyberLogitec-Vietnam-logo.jpg",
    company: "CÔNG TY TNHH AIRQUAY VINA",
    title: "[Ha Noi] Full-Stack Developer (IT FIELD)",
    location: "Quận Nam Từ Liêm, Hà Nội",
    tags: ["JavaScript", "Full-Stack", "ReactJS"],
  },
  {
    icon: "https://www.itjobs.com.vn/Upload/Employer/CyberLogitec-Vietnam-logo.jpg",
    company: "Trung tâm Công nghệ thông tin BIDV",
    title: "Chuyên viên Quản trị mạng truyền thông",
    location: "Quận Cầu Giấy, Hà Nội",
    tags: ["Cisco", "Network", "IT Security"],
  },
  {
    icon: "https://www.itjobs.com.vn/Upload/Employer/CyberLogitec-Vietnam-logo.jpg",
    company: "BIDV - Trung tâm Phát triển ngân hàng số",
    title: "Chuyên viên Kiểm soát chất lượng phần mềm",
    location: "Quận Hai Bà Trưng, Hà Nội",
    tags: ["QC", "Tester", "Automation Tester", "Manual Test"],
  },
  {
    icon: "https://www.itjobs.com.vn/Upload/Employer/CyberLogitec-Vietnam-logo.jpg",
    company: "DTS Software Viet Nam",
    title: "BUSINESS ANALYST (BA)",
    location: "Quận Ba Đình, Hà Nội",
    tags: ["Business Analyst"],
  },
  {
    icon: "https://www.itjobs.com.vn/Upload/Employer/CyberLogitec-Vietnam-logo.jpg",
    company: "BIDV - Ban Quản lý & Phát triển Corebanking",
    title: "Chuyên viên Phát triển API và Tích hợp",
    location: "Quận Hai Bà Trưng, Hà Nội",
    tags: ["Java", "SQL", "Git", "Java EE", "API"],
  },
  {
    icon: "https://www.itjobs.com.vn/Upload/Employer/CyberLogitec-Vietnam-logo.jpg",
    company: "LG CNS Việt Nam",
    title: "Back-End Developer (Java, SQL)",
    location: "Quận Nam Từ Liêm, Hà Nội",
    tags: ["Java", "SQL", "Back-End", "Spring", "API"],
  },
  {
    icon: "https://www.itjobs.com.vn/Upload/Employer/CyberLogitec-Vietnam-logo.jpg",
    company: "Ngân hàng TMCP An Bình (ABBANK)",
    title: "Data analyst (Python, SQL)",
    location: "Quận Đống Đa, Hà Nội",
    tags: ["SQL", "Data Analytics", "Data Warehouse"],
  },
  {
    icon: "https://www.itjobs.com.vn/Upload/Employer/CyberLogitec-Vietnam-logo.jpg",
    company: "CyberLogitec Vietnam Co., Ltd.",
    title: "Business Analyst (Senior)",
    location: "Quận Tân Bình, Hồ Chí Minh",
    tags: ["Agile", "Business Analyst"],
  },
  {
    icon: "https://www.itjobs.com.vn/Upload/Employer/CyberLogitec-Vietnam-logo.jpg",
    company: "CÔNG TY TNHH XT SOLUTION",
    title: "Senior Back-end Developer",
    location: "Quận Bình Thạnh, Hồ Chí Minh",
    tags: ["NodeJS", "NoSQL", "Restful Api", "TypeScript"],
  },
  {
    icon: "https://www.itjobs.com.vn/Upload/Employer/CyberLogitec-Vietnam-logo.jpg",
    company: "CÔNG TY TNHH AIRQUAY VINA",
    title: "[Ha Noi] Full-Stack Developer (IT FIELD)",
    location: "Quận Nam Từ Liêm, Hà Nội",
    tags: ["JavaScript", "Full-Stack", "ReactJS"],
  },
  {
    icon: "https://www.itjobs.com.vn/Upload/Employer/CyberLogitec-Vietnam-logo.jpg",
    company: "Trung tâm Công nghệ thông tin BIDV",
    title: "Chuyên viên Quản trị mạng truyền thông",
    location: "Quận Cầu Giấy, Hà Nội",
    tags: ["Cisco", "Network", "IT Security"],
  },
  {
    icon: "https://www.itjobs.com.vn/Upload/Employer/CyberLogitec-Vietnam-logo.jpg",
    company: "BIDV - Trung tâm Phát triển ngân hàng số",
    title: "Chuyên viên Kiểm soát chất lượng phần mềm",
    location: "Quận Hai Bà Trưng, Hà Nội",
    tags: ["QC", "Tester", "Automation Tester", "Manual Test"],
  },
  {
    icon: "https://www.itjobs.com.vn/Upload/Employer/CyberLogitec-Vietnam-logo.jpg",
    company: "DTS Software Viet Nam",
    title: "BUSINESS ANALYST (BA)",
    location: "Quận Ba Đình, Hà Nội",
    tags: ["Business Analyst"],
  },
  {
    icon: "https://www.itjobs.com.vn/Upload/Employer/CyberLogitec-Vietnam-logo.jpg",
    company: "BIDV - Ban Quản lý & Phát triển Corebanking",
    title: "Chuyên viên Phát triển API và Tích hợp",
    location: "Quận Hai Bà Trưng, Hà Nội",
    tags: ["Java", "SQL", "Git", "Java EE", "API"],
  },
  {
    icon: "https://www.itjobs.com.vn/Upload/Employer/CyberLogitec-Vietnam-logo.jpg",
    company: "LG CNS Việt Nam",
    title: "Back-End Developer (Java, SQL)",
    location: "Quận Nam Từ Liêm, Hà Nội",
    tags: ["Java", "SQL", "Back-End", "Spring", "API"],
  },
  {
    icon: "https://www.itjobs.com.vn/Upload/Employer/CyberLogitec-Vietnam-logo.jpg",
    company: "Ngân hàng TMCP An Bình (ABBANK)",
    title: "Data analyst (Python, SQL)",
    location: "Quận Đống Đa, Hà Nội",
    tags: ["SQL", "Data Analytics", "Data Warehouse"],
  },
];

// chia mảng jobs thành từng nhóm 9
const chunkArray = (arr: any, size: any) => {
  const res = [];
  for (let i = 0; i < arr.length; i += size) {
    res.push(arr.slice(i, i + size));
  }
  return res;
};

export default function NewestJob() {
  const jobChunks = chunkArray(jobs, 9);
  const [showBanner, setShowBanner] = useState(true);

  return (
    <div>
      <div className="mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
        <div className="text-center sm:text-left">
          <h2 className="text-2xl sm:text-3xl font-extrabold relative inline-block">
            <span className="bg-gradient-to-r from-red-400 to-yellow-400 bg-clip-text text-transparent">
              Công việc mới nhất
            </span>
            <span className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-red-400 to-yellow-400 rounded-full opacity-30"></span>
          </h2>
        </div>
        <div className="pr-0 sm:pr-5 cursor-pointer group text-center sm:text-right">
          <span className="flex items-center justify-center sm:justify-end gap-1 bg-gradient-to-r from-red-400 to-yellow-400 bg-clip-text text-transparent transition-transform group-hover:translate-x-1">
            Xem tất cả
            <MoveRight
              color="orange"
              className="w-4 h-4 opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
            />
          </span>
        </div>
      </div>

      <Swiper
        modules={[Navigation, Pagination]}
        slidesPerView={1}
        navigation={{
          nextEl: ".custom-next-2",
          prevEl: ".custom-prev-2",
        }}
        pagination={{
          el: ".custom-pagination-2",
          clickable: true,
        }}
        breakpoints={{
          640: { slidesPerView: 1 }, // mobile
          768: { slidesPerView: 1 }, // tablet
          1024: { slidesPerView: 1 }, // desktop vẫn 1 slide (vì mỗi slide chứa 9 job)
        }}
      >
        {jobChunks.map((chunk, i) => (
          <SwiperSlide key={i}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-6">
              {chunk.map((job: any, j: any) => (
                <div
                  key={j}
                  className="p-4 border rounded-xl bg-card flex gap-4 items-center cursor-pointer 
              shadow-sm hover:shadow-xl hover:shadow-red-400/30 
              transition-all duration-300 ease-in-out"
                >
                  <div>
                    <img
                      src={job.icon}
                      alt={job.company}
                      className="w-16 h-16 object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="font-bold">{job.title}</h3>
                    <p>{job.company}</p>
                    <p className="text-sm text-gray-500">{job.location}</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {job.tags.map((tag: any, t: any) => (
                        <span
                          key={t}
                          className="text-xs px-2 py-1 bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-200 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="flex items-center justify-center gap-4 mt-2 w-fit mx-auto">
        <button className="custom-prev-2 bg-card  shadow p-2 rounded-full hover:scale-105 cursor-pointer">
          <MoveLeft className="w-6 h-6" />
        </button>

        {/* Pagination dots sẽ render vào đây */}
        <div className="custom-pagination-2 flex gap-2" />

        <button className="custom-next-2 bg-card  shadow p-2 rounded-full hover:scale-105 cursor-pointer">
          <MoveRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}

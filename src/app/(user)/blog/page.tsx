"use client";

import MainContent from "@/components/custom/layout/user/blog/Maincontent/mainContent";
import RightSidebar from "@/components/custom/layout/user/blog/RightSidebar/rightSidebar";
import LeftSidebar from "@/components/custom/layout/user/blog/LeftSidebar/leftSidebar";

const jobs = [
  { id: 1, title: "Frontend Intern (ReactJS)", company: "Tech Startup VN" },
  { id: 2, title: "Java Backend Fresher", company: "Enterprise JSC" },
  { id: 3, title: "DevOps Engineer", company: "Cloud Services VN" },
  { id: 4, title: "Frontend Intern (ReactJS)", company: "Tech Startup VN" },
  { id: 5, title: "Java Backend Fresher", company: "Enterprise JSC" },
  { id: 6, title: "DevOps Engineer", company: "Cloud Services VN" },
  { id: 7, title: "Frontend Intern (ReactJS)", company: "Tech Startup VN" },
  { id: 8, title: "Java Backend Fresher", company: "Enterprise JSC" },
  { id: 9, title: "DevOps Engineer", company: "Cloud Services VN" },
];

const followList = [
  { id: 1, name: "Tech Startup VN", logo: "/logo-company.jpg" },
  { id: 2, name: "Enterprise JSC", logo: "/logo-company.jpg" },
  { id: 3, name: "Nguyễn Văn C", logo: "/logo-company.jpg" },
  { id: 4, name: "Tech Startup VN", logo: "/logo-company.jpg" },
  { id: 5, name: "Enterprise JSC", logo: "/logo-company.jpg" },
  { id: 6, name: "Nguyễn Văn C", logo: "/logo-company.jpg" },
];

const posts = [
  {
    id: 1,
    author: "Nguyễn Văn A",
    role: "Frontend Developer",
    avatar:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRH87TKQrWcl19xly2VNs0CjBzy8eaKNM-ZpA&s",
    title: "Làm thế nào để trở thành Fresher Frontend?",
    content:
      "Mình muốn chia sẻ hành trình học ReactJS và Next.js để apply vào các công ty startup IT.",
    image: "/logo-company.jpg",
    likes: 12,
    comments: 5,
    company: "Tech Startup VN",
  },
  {
    id: 2,
    author: "Trần Thị B",
    role: "Backend Developer",
    avatar:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRH87TKQrWcl19xly2VNs0CjBzy8eaKNM-ZpA&s",
    title: "Tips phỏng vấn Backend (Java + Spring Boot)",
    content:
      "Để chuẩn bị tốt cho vòng phỏng vấn backend, bạn nên nắm chắc về OOP, database, REST API và cơ chế authentication.",
    image: "/logo-company.jpg",
    likes: 20,
    comments: 8,
    company: "Enterprise JSC",
  },
  {
    id: 3,
    author: "Nguyễn Văn A",
    role: "Frontend Developer",
    avatar:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRH87TKQrWcl19xly2VNs0CjBzy8eaKNM-ZpA&s",
    title: "Làm thế nào để trở thành Fresher Frontend?",
    content:
      "Mình muốn chia sẻ hành trình học ReactJS và Next.js để apply vào các công ty startup IT.",
    image: "/logo-company.jpg",
    likes: 12,
    comments: 5,
    company: "Tech Startup VN",
  },
  {
    id: 4,
    author: "Trần Thị B",
    role: "Backend Developer",
    avatar:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRH87TKQrWcl19xly2VNs0CjBzy8eaKNM-ZpA&s",
    title: "Tips phỏng vấn Backend (Java + Spring Boot)",
    content:
      "Để chuẩn bị tốt cho vòng phỏng vấn backend, bạn nên nắm chắc về OOP, database, REST API và cơ chế authentication.",
    image: "/logo-company.jpg",
    likes: 20,
    comments: 8,
    company: "Enterprise JSC",
  },
  {
    id: 5,
    author: "Nguyễn Văn A",
    role: "Frontend Developer",
    avatar:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRH87TKQrWcl19xly2VNs0CjBzy8eaKNM-ZpA&s",
    title: "Làm thế nào để trở thành Fresher Frontend?",
    content:
      "Mình muốn chia sẻ hành trình học ReactJS và Next.js để apply vào các công ty startup IT.",
    image: "/logo-company.jpg",
    likes: 12,
    comments: 5,
    company: "Tech Startup VN",
  },
  {
    id: 6,
    author: "Trần Thị B",
    role: "Backend Developer",
    avatar:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRH87TKQrWcl19xly2VNs0CjBzy8eaKNM-ZpA&s",
    title: "Tips phỏng vấn Backend (Java + Spring Boot)",
    content:
      "Để chuẩn bị tốt cho vòng phỏng vấn backend, bạn nên nắm chắc về OOP, database, REST API và cơ chế authentication.",
    image: "/logo-company.jpg",
    likes: 20,
    comments: 8,
    company: "Enterprise JSC",
  },
];

const companyPosts = [
  {
    id: 1,
    company: "VNG Corporation",
    companyLogo: "/logo-company.jpg",
    title: "Chia sẻ về cách tối ưu microservices trong hệ thống lớn",
    author: "Nguyễn Văn A",
    date: "25/08/2025",
  },
  {
    id: 2,
    company: "FPT Software",
    companyLogo: "/logo-company.jpg",
    title: "Kinh nghiệm triển khai CI/CD với GitLab",
    author: "Trần Thị B",
    date: "24/08/2025",
  },
  {
    id: 3,
    company: "VNG Corporation",
    companyLogo: "/logo-company.jpg",
    title: "Chia sẻ về cách tối ưu microservices trong hệ thống lớn",
    author: "Nguyễn Văn A",
    date: "25/08/2025",
  },
  {
    id: 4,
    company: "FPT Software",
    companyLogo: "/logo-company.jpg",
    title: "Kinh nghiệm triển khai CI/CD với GitLab",
    author: "Trần Thị B",
    date: "24/08/2025",
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 mt-20">
      {/* GRID LAYOUT */}
      <div
        className="
          max-w-7xl mx-auto 
          grid grid-cols-1 
          md:grid-cols-12 gap-6
          px-2 md:px-6 py-6
        "
      >
        {/* LEFT SIDEBAR */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-22">
            <LeftSidebar jobs={jobs} companyPosts={companyPosts} />
          </div>
        </aside>

        {/* FEED */}
        <main className="col-span-1 md:col-span-8 lg:col-span-6">
          <MainContent posts={posts} />
        </main>

        {/* RIGHT SIDEBAR */}
        <aside className="hidden md:block md:col-span-4 lg:col-span-3">
          <div className="sticky top-22">
            <RightSidebar followList={followList} />
          </div>
        </aside>
      </div>
    </div>
  );
}

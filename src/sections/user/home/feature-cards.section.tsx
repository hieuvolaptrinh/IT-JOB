"use client";

import { Card, CardContent } from "@/components/ui/shadcn/card";
import {
  ArrowRight,
  FileText,
  Smile,
  GraduationCap,
  MessageSquare,
} from "lucide-react";

const items = [
  {
    title: "Tạo CV",
    desc: "Tạo CV ấn tượng chỉ với thao tác dễ dàng",
    link: "Tạo ngay",
    icon: <FileText className="w-7 h-7 text-orange-500" />,
  },
  {
    title: "Chuẩn hóa CV",
    desc: "Chuyển CV hiện có thành CV chuẩn Developer",
    link: "Chuẩn hóa ngay",
    icon: (
      <div className="relative">
        <FileText className="w-7 h-7 text-orange-500" />
        <span className="absolute -top-2 left-5 bg-red-500 text-white text-[7px] font-bold px-2 py-0.5 rounded-full">
          MỚI
        </span>
      </div>
    ),
  },
  {
    title: "Trắc nghiệm tính cách",
    desc: "Khám phá sự phù hợp của bạn với công việc IT",
    link: "Kiểm tra",
    icon: <Smile className="w-7 h-7 text-orange-500" />,
  },
  {
    title: "Việc làm Fresher",
    desc: "Đa dạng cơ hội việc làm IT cho Fresher",
    link: "Khám phá",
    icon: <GraduationCap className="w-7 h-7 text-orange-500" />,
  },
  {
    title: "Câu hỏi phỏng vấn",
    desc: "Sẵn sàng cho buổi phỏng vấn của bạn",
    link: "Xem thêm",
    icon: <MessageSquare className="w-7 h-7 text-orange-500" />,
  },
];

export default function FeatureCards(props?: any) {
  return (
    <Card className="w-full max-w-7xl mx-auto shadow-md rounded-2xl text-sm">
      <CardContent className="p-6 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {items.map((item, idx) => (
            <div key={idx} className="flex flex-col gap-3 cursor-target">
              <div>{item.icon}</div>
              <h3 className="text-[15px] font-semibold">{item.title}</h3>
              <p className="text-gray-600 text-sm flex-1">{item.desc}</p>
              <a
                href="#"
                className="text-red-600 font-semibold inline-flex items-center gap-1 hover:underline"
              >
                {item.link} <ArrowRight size={16} />
              </a>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

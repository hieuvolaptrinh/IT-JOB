"use client";

import { useSearchParams } from "next/navigation";
import ApplicationForm from "@/components/forms/application.form";

export default function ApplyPage() {
  const searchParams = useSearchParams();
  
  const jobId = searchParams?.get("jobId");
  const jobTitle = searchParams?.get("jobTitle") || "Vị trí tuyển dụng";
  const companyName = searchParams?.get("companyName") || "Công ty";

  if (!jobId) {
    return (
      <div className="mt-12 container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-red-600">Không tìm thấy công việc</h1>
        <p className="mt-2 text-gray-600">Vui lòng chọn công việc để ứng tuyển</p>
      </div>
    );
  }

  return (
    <div className="mt-12 container mx-auto px-4 py-8">
      <ApplicationForm
        jobId={parseInt(jobId)}
        jobTitle={decodeURIComponent(jobTitle)}
        companyName={decodeURIComponent(companyName)}
      />
    </div>
  );
}

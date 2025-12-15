import { SearchJob } from "@/apis/search.api";
import { Building2, Calendar } from "lucide-react";
import Link from "next/link";
import { Badge } from "../ui/shadcn/badge";

export function JobCard({ job }: { job: SearchJob }) {
  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      "full-time": "Toàn thời gian",
      "part-time": "Bán thời gian",
      "contract": "Hợp đồng",
      "internship": "Thực tập",
    };
    return labels[type] || type;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  return (
    <Link href={`/jobs/${job.id}`}>
      <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all p-5 border border-gray-100 hover:border-blue-200 h-full">
        <div className="flex gap-4 mb-3">
          {/* Company Logo */}
          <div className="flex-shrink-0">
            <div className="w-16 h-16 bg-white border rounded-lg p-2 flex items-center justify-center">
              <img
                src={job.company.avatar}
                alt={job.company.name}
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Job Info */}
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-bold text-gray-900 mb-1 hover:text-blue-600 transition-colors line-clamp-1">
              {job.title}
            </h3>
            
            <div className="flex items-center gap-2 text-gray-600 text-sm">
              <Building2 className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">{job.company.name}</span>
            </div>
          </div>
        </div>

        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {job.description}
        </p>

        <div className="flex items-center justify-between pt-3 border-t">
          <div className="flex items-center gap-3">
            <Badge className="bg-blue-100 text-blue-800 border-blue-200 text-xs">
              {getTypeLabel(job.type)}
            </Badge>
            
            <div className="flex items-center gap-1 text-xs text-gray-600">
              <Calendar className="w-3 h-3" />
              <span>{formatDate(job.deadline)}</span>
            </div>
          </div>

          {job.skills && job.skills.length > 0 && (
            <div className="flex gap-1.5">
              {job.skills.slice(0, 2).map((skill) => (
                <span
                  key={typeof skill === 'string' ? skill : skill.id}
                  className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded"
                >
                  {typeof skill === 'string' ? skill : skill.name}
                </span>
              ))}
              {job.skills.length > 2 && (
                <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded">
                  +{job.skills.length - 2}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
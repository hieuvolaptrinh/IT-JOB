import Link from "next/link";
import { Button } from "../ui/shadcn/button";
import { Briefcase, MapPin } from "lucide-react";
import { SearchCompany } from "@/apis/search.api";

export function CompanyCard({ company }: { company: SearchCompany }) {
  return (
    <Link href={`/companies/${company.id}`}>
      <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all p-5 border border-gray-100 hover:border-blue-200 h-full">
        <div className="flex gap-4 mb-3">
          {/* Company Logo */}
          <div className="flex-shrink-0">
            <div className="w-16 h-16 bg-white border rounded-lg p-2 flex items-center justify-center">
              <img
                src={company.avatar}
                alt={company.name}
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Company Info */}
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-bold text-gray-900 mb-1 hover:text-blue-600 transition-colors line-clamp-1">
              {company.name}
            </h3>
            
            <div className="flex items-center gap-2 text-gray-600 text-sm">
              <MapPin className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">{company.address}</span>
            </div>
          </div>
        </div>

        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {company.description}
        </p>

        <div className="flex items-center justify-between pt-3 border-t">
          <div className="flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-gray-900">
              {company.jobCount} việc làm
            </span>
          </div>
          <Button variant="outline" size="sm" className="text-blue-600 border-blue-600 hover:bg-blue-50 h-8 text-xs">
            Xem chi tiết
          </Button>
        </div>
      </div>
    </Link>
  );
}
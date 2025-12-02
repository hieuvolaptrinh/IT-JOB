"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/shadcn/card";
import { Badge } from "@/components/ui/shadcn/badge";
import { Button } from "@/components/ui/shadcn/button";
import { Briefcase, MapPin, Clock } from "lucide-react";

const appliedJobs = [
  {
    id: 1,
    title: "Senior Frontend Developer",
    company: "Tech Corp",
    location: "Tp. Hồ Chí Minh",
    appliedDate: "2024-01-15",
    status: "reviewing",
  },
  {
    id: 2,
    title: "Full Stack Developer",
    company: "Startup XYZ",
    location: "Hà Nội",
    appliedDate: "2024-01-10",
    status: "interview",
  },
];

const statusColors: Record<string, string> = {
  reviewing: "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400",
  interview: "bg-blue-500/10 text-blue-700 dark:text-blue-400",
  rejected: "bg-red-500/10 text-red-700 dark:text-red-400",
  accepted: "bg-green-500/10 text-green-700 dark:text-green-400",
};

const statusText: Record<string, string> = {
  reviewing: "Đang xem xét",
  interview: "Mời phỏng vấn",
  rejected: "Đã từ chối",
  accepted: "Đã chấp nhận",
};

export default function AppliedJobsPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Việc đã ứng tuyển</h1>

        <div className="space-y-4">
          {appliedJobs.map((job) => (
            <Card key={job.id}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex gap-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Briefcase className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{job.title}</h3>
                      <p className="text-muted-foreground">{job.company}</p>
                      <div className="flex gap-4 mt-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {job.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          Ứng tuyển: {job.appliedDate}
                        </div>
                      </div>
                    </div>
                  </div>
                  <Badge className={statusColors[job.status]}>
                    {statusText[job.status]}
                  </Badge>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button variant="outline" size="sm">
                    Xem chi tiết
                  </Button>
                  <Button variant="ghost" size="sm">
                    Rút ứng tuyển
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

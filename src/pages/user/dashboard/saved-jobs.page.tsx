"use client";

import { Card, CardContent } from "@/components/ui/shadcn/card";
import { Button } from "@/components/ui/shadcn/button";
import { Badge } from "@/components/ui/shadcn/badge";
import { Briefcase, MapPin, DollarSign, Bookmark } from "lucide-react";

const savedJobs = [
  {
    id: 1,
    title: "Backend Developer",
    company: "Innovation Ltd",
    location: "Tp. Hồ Chí Minh",
    salary: "15-25 triệu",
    type: "Full-time",
  },
  {
    id: 2,
    title: "DevOps Engineer",
    company: "Cloud Systems",
    location: "Remote",
    salary: "20-30 triệu",
    type: "Remote",
  },
];

export default function SavedJobsPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Việc đã lưu</h1>

        <div className="space-y-4">
          {savedJobs.map((job) => (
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
                          <DollarSign className="h-4 w-4" />
                          {job.salary}
                        </div>
                      </div>
                      <Badge variant="secondary" className="mt-2">
                        {job.type}
                      </Badge>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon">
                    <Bookmark className="h-5 w-5 fill-current" />
                  </Button>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button size="sm">Ứng tuyển ngay</Button>
                  <Button variant="outline" size="sm">
                    Xem chi tiết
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

"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/shadcn/card";
import { Badge } from "@/components/ui/shadcn/badge";
import { Button } from "@/components/ui/shadcn/button";
import { Input } from "@/components/ui/shadcn/input";
import { 
  Briefcase, 
  Search, 
  Filter, 
  Plus,
  MapPin,
  DollarSign,
  Users,
  Calendar,
  Eye,
  Edit,
  Trash2,
  TrendingUp
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Job {
  id: number;
  title: string;
  department: string;
  location: string;
  salary: string;
  status: "open" | "draft" | "closed";
  applicants: number;
  datePosted: string;
  views: number;
}

const JobsManagement = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "open" | "draft" | "closed">("all");

  const jobs: Job[] = [
    {
      id: 1,
      title: "Senior Full Stack Developer",
      department: "Engineering",
      location: "Ho Chi Minh City",
      salary: "$80k - $120k",
      status: "open",
      applicants: 45,
      datePosted: "2025-01-20",
      views: 1250
    },
    {
      id: 2,
      title: "Product Designer (UI/UX)",
      department: "Design",
      location: "Remote",
      salary: "$60k - $90k",
      status: "open",
      applicants: 32,
      datePosted: "2025-01-25",
      views: 890
    },
    {
      id: 3,
      title: "DevOps Engineer",
      department: "Engineering",
      location: "Hanoi",
      salary: "$70k - $100k",
      status: "closed",
      applicants: 28,
      datePosted: "2025-01-15",
      views: 650
    },
    {
      id: 4,
      title: "Marketing Manager",
      department: "Marketing",
      location: "Ho Chi Minh City",
      salary: "$50k - $75k",
      status: "draft",
      applicants: 0,
      datePosted: "2025-01-28",
      views: 0
    },
    {
      id: 5,
      title: "Data Scientist",
      department: "Data",
      location: "Remote",
      salary: "$90k - $130k",
      status: "open",
      applicants: 67,
      datePosted: "2025-01-18",
      views: 1580
    },
  ];

  const getStatusColor = (status: Job["status"]) => {
    switch (status) {
      case "open":
        return "bg-green-100 text-green-700 hover:bg-green-200";
      case "draft":
        return "bg-yellow-100 text-yellow-700 hover:bg-yellow-200";
      case "closed":
        return "bg-gray-100 text-gray-700 hover:bg-gray-200";
    }
  };

  const stats = [
    { label: "Total Jobs", value: jobs.length, icon: Briefcase, color: "text-blue-600" },
    { label: "Open Positions", value: jobs.filter(j => j.status === "open").length, icon: TrendingUp, color: "text-green-600" },
    { label: "Total Applicants", value: jobs.reduce((sum, j) => sum + j.applicants, 0), icon: Users, color: "text-purple-600" },
    { label: "Total Views", value: jobs.reduce((sum, j) => sum + j.views, 0), icon: Eye, color: "text-orange-600" },
  ];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.department.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === "all" || job.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold font-mono bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Jobs Management
          </h1>
          <p className="text-muted-foreground text-lg">
            Manage all job postings and track applications
          </p>
        </div>
        <Button className="gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
          <Plus className="h-4 w-4" />
          Post New Job
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wide">
                    {stat.label}
                  </p>
                  <p className="text-3xl font-bold mt-2">{stat.value}</p>
                </div>
                <stat.icon className={cn("h-10 w-10", stat.color)} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search and Filter */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search jobs by title or department..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={filterStatus === "all" ? "default" : "outline"}
                onClick={() => setFilterStatus("all")}
                className="gap-2"
              >
                <Filter className="h-4 w-4" />
                All
              </Button>
              <Button
                variant={filterStatus === "open" ? "default" : "outline"}
                onClick={() => setFilterStatus("open")}
              >
                Open
              </Button>
              <Button
                variant={filterStatus === "draft" ? "default" : "outline"}
                onClick={() => setFilterStatus("draft")}
              >
                Draft
              </Button>
              <Button
                variant={filterStatus === "closed" ? "default" : "outline"}
                onClick={() => setFilterStatus("closed")}
              >
                Closed
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Jobs List */}
      <div className="space-y-4">
        {filteredJobs.map((job) => (
          <Card key={job.id} className="hover:shadow-lg transition-all duration-300 group">
            <CardContent className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="p-3 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 text-white">
                      <Briefcase className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                        {job.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {job.department}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <DollarSign className="h-4 w-4" />
                      <span>{job.salary}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="h-4 w-4" />
                      <span>{job.applicants} applicants</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Eye className="h-4 w-4" />
                      <span>{job.views} views</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(job.datePosted).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-3">
                  <Badge className={cn("font-mono", getStatusColor(job.status))}>
                    {job.status.toUpperCase()}
                  </Badge>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="gap-2">
                      <Eye className="h-4 w-4" />
                      View
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2">
                      <Edit className="h-4 w-4" />
                      Edit
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2 text-red-600 hover:text-red-700">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredJobs.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Briefcase className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No jobs found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filter criteria
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default JobsManagement;

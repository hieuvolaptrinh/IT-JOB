"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/shadcn/card";
import { Badge } from "@/components/ui/shadcn/badge";
import { Button } from "@/components/ui/shadcn/button";
import { Input } from "@/components/ui/shadcn/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/shadcn/avatar";
import { 
  Building2, 
  Search, 
  Filter, 
  Plus,
  MapPin,
  Users,
  Briefcase,
  Calendar,
  Globe,
  Mail,
  Phone,
  Edit,
  Trash2,
  Eye,
  Star,
  TrendingUp,
  CheckCircle,
  XCircle,
  Clock
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Company {
  id: number;
  name: string;
  logo: string;
  industry: string;
  location: string;
  size: string;
  website: string;
  email: string;
  phone: string;
  status: "active" | "pending" | "suspended";
  jobsPosted: number;
  totalApplications: number;
  joinDate: string;
  rating: number;
  verified: boolean;
  description: string;
}

const CompanyManagement = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | Company["status"]>("all");

  const companies: Company[] = [
    {
      id: 1,
      name: "VNG Corporation",
      logo: "https://api.dicebear.com/7.x/initials/svg?seed=VNG",
      industry: "Technology",
      location: "Ho Chi Minh City",
      size: "1000-5000",
      website: "https://vng.com.vn",
      email: "hr@vng.com.vn",
      phone: "+84 28 1234 5678",
      status: "active",
      jobsPosted: 24,
      totalApplications: 456,
      joinDate: "2024-01-15",
      rating: 4.8,
      verified: true,
      description: "Leading technology company in Vietnam"
    },
    {
      id: 2,
      name: "FPT Software",
      logo: "https://api.dicebear.com/7.x/initials/svg?seed=FPT",
      industry: "Software Development",
      location: "Hanoi",
      size: "5000+",
      website: "https://fpt-software.com",
      email: "careers@fpt.com",
      phone: "+84 24 7300 8866",
      status: "active",
      jobsPosted: 18,
      totalApplications: 342,
      joinDate: "2024-02-20",
      rating: 4.6,
      verified: true,
      description: "Global IT services and outsourcing company"
    },
    {
      id: 3,
      name: "Grab Vietnam",
      logo: "https://api.dicebear.com/7.x/initials/svg?seed=Grab",
      industry: "Transportation & Logistics",
      location: "Ho Chi Minh City",
      size: "500-1000",
      website: "https://grab.com",
      email: "jobs@grab.com",
      phone: "+84 28 9876 5432",
      status: "active",
      jobsPosted: 15,
      totalApplications: 289,
      joinDate: "2024-03-10",
      rating: 4.7,
      verified: true,
      description: "Southeast Asia's leading superapp"
    },
    {
      id: 4,
      name: "Shopee Vietnam",
      logo: "https://api.dicebear.com/7.x/initials/svg?seed=Shopee",
      industry: "E-commerce",
      location: "Ho Chi Minh City",
      size: "1000-5000",
      website: "https://shopee.vn",
      email: "recruitment@shopee.vn",
      phone: "+84 28 3636 6060",
      status: "active",
      jobsPosted: 12,
      totalApplications: 234,
      joinDate: "2024-04-05",
      rating: 4.5,
      verified: true,
      description: "Leading e-commerce platform in Southeast Asia"
    },
    {
      id: 5,
      name: "TechStart Solutions",
      logo: "https://api.dicebear.com/7.x/initials/svg?seed=TechStart",
      industry: "IT Consulting",
      location: "Da Nang",
      size: "50-100",
      website: "https://techstart.vn",
      email: "info@techstart.vn",
      phone: "+84 236 3888 999",
      status: "pending",
      jobsPosted: 3,
      totalApplications: 45,
      joinDate: "2025-01-20",
      rating: 0,
      verified: false,
      description: "Innovative IT solutions for businesses"
    },
    {
      id: 6,
      name: "Digital Marketing Pro",
      logo: "https://api.dicebear.com/7.x/initials/svg?seed=DMP",
      industry: "Marketing",
      location: "Hanoi",
      size: "10-50",
      website: "https://dmpro.vn",
      email: "contact@dmpro.vn",
      phone: "+84 24 6666 7777",
      status: "suspended",
      jobsPosted: 0,
      totalApplications: 12,
      joinDate: "2024-11-15",
      rating: 3.2,
      verified: false,
      description: "Digital marketing agency"
    },
  ];

  const getStatusColor = (status: Company["status"]) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-700";
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "suspended":
        return "bg-red-100 text-red-700";
    }
  };

  const getStatusIcon = (status: Company["status"]) => {
    switch (status) {
      case "active":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case "suspended":
        return <XCircle className="h-4 w-4 text-red-500" />;
    }
  };

  const stats = [
    { 
      label: "Total Companies", 
      value: companies.length, 
      icon: Building2, 
      color: "text-blue-600",
      gradient: "from-blue-500 to-cyan-500"
    },
    { 
      label: "Active", 
      value: companies.filter(c => c.status === "active").length, 
      icon: CheckCircle, 
      color: "text-green-600",
      gradient: "from-green-500 to-emerald-500"
    },
    { 
      label: "Total Jobs", 
      value: companies.reduce((sum, c) => sum + c.jobsPosted, 0), 
      icon: Briefcase, 
      color: "text-purple-600",
      gradient: "from-purple-500 to-pink-500"
    },
    { 
      label: "Applications", 
      value: companies.reduce((sum, c) => sum + c.totalApplications, 0), 
      icon: Users, 
      color: "text-orange-600",
      gradient: "from-orange-500 to-red-500"
    },
  ];

  const filteredCompanies = companies.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         company.industry.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === "all" || company.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold font-mono bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
            Company Management
          </h1>
          <p className="text-muted-foreground text-lg">
            Manage all companies and their job postings
          </p>
        </div>
        <Button className="gap-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700">
          <Plus className="h-4 w-4" />
          Add Company
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="hover:shadow-lg transition-all duration-300 group overflow-hidden relative">
            <div className={cn("absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity bg-gradient-to-br", stat.gradient)} />
            <CardContent className="p-6 relative">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wide">
                    {stat.label}
                  </p>
                  <p className="text-3xl font-bold mt-2">{stat.value}</p>
                </div>
                <div className={cn("p-3 rounded-xl bg-gradient-to-br", stat.gradient, "bg-opacity-10")}>
                  <stat.icon className={cn("h-8 w-8 text-white")} />
                </div>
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
                placeholder="Search companies by name or industry..."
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
                variant={filterStatus === "active" ? "default" : "outline"}
                onClick={() => setFilterStatus("active")}
              >
                Active
              </Button>
              <Button
                variant={filterStatus === "pending" ? "default" : "outline"}
                onClick={() => setFilterStatus("pending")}
              >
                Pending
              </Button>
              <Button
                variant={filterStatus === "suspended" ? "default" : "outline"}
                onClick={() => setFilterStatus("suspended")}
              >
                Suspended
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Companies Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredCompanies.map((company) => (
          <Card key={company.id} className="hover:shadow-xl transition-all duration-300 group">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                {/* Company Logo */}
                <div className="relative flex-shrink-0">
                  <Avatar className="h-20 w-20 ring-2 ring-primary/10 group-hover:ring-primary/30 transition-all">
                    <AvatarImage src={company.logo} alt={company.name} />
                    <AvatarFallback className="text-lg font-bold">
                      {company.name.substring(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  {company.verified && (
                    <div className="absolute -bottom-1 -right-1 bg-blue-500 rounded-full p-1">
                      <CheckCircle className="h-4 w-4 text-white" />
                    </div>
                  )}
                </div>

                {/* Company Info */}
                <div className="flex-1 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                        {company.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {company.description}
                      </p>
                    </div>
                  </div>

                  {/* Status and Rating */}
                  <div className="flex items-center gap-3">
                    <Badge className={cn("font-mono text-xs", getStatusColor(company.status))}>
                      <span className="flex items-center gap-1">
                        {getStatusIcon(company.status)}
                        {company.status.toUpperCase()}
                      </span>
                    </Badge>
                    <Badge variant="outline" className="font-mono text-xs">
                      {company.industry}
                    </Badge>
                    {company.rating > 0 && (
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                        <span className="text-sm font-semibold">{company.rating}</span>
                      </div>
                    )}
                  </div>

                  {/* Company Details */}
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{company.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="h-4 w-4" />
                      <span>{company.size} employees</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Globe className="h-4 w-4" />
                      <a href={company.website} target="_blank" rel="noopener noreferrer" className="hover:text-primary truncate">
                        {company.website.replace('https://', '')}
                      </a>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>Joined {new Date(company.joinDate).toLocaleDateString()}</span>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="grid grid-cols-2 gap-2 text-sm pt-2 border-t">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Mail className="h-4 w-4" />
                      <span className="truncate">{company.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="h-4 w-4" />
                      <span>{company.phone}</span>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-6 pt-2 border-t">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-blue-600">{company.jobsPosted}</p>
                      <p className="text-xs text-muted-foreground">Jobs Posted</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-purple-600">{company.totalApplications}</p>
                      <p className="text-xs text-muted-foreground">Applications</p>
                    </div>
                    {company.totalApplications > 0 && (
                      <div className="text-center">
                        <p className="text-2xl font-bold text-green-600">
                          {Math.round(company.totalApplications / company.jobsPosted)}
                        </p>
                        <p className="text-xs text-muted-foreground">Avg/Job</p>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button variant="outline" size="sm" className="gap-2 flex-1">
                      <Eye className="h-4 w-4" />
                      View Profile
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2 flex-1">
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

      {filteredCompanies.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Building2 className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No companies found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filter criteria
            </p>
          </CardContent>
        </Card>
      )}

      {/* Top Performing Companies */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Top Performing Companies
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {companies
              .filter(c => c.status === "active")
              .sort((a, b) => b.totalApplications - a.totalApplications)
              .slice(0, 5)
              .map((company, index) => (
                <div
                  key={company.id}
                  className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 text-white font-bold text-sm">
                    {index + 1}
                  </div>
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={company.logo} alt={company.name} />
                    <AvatarFallback>{company.name.substring(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-semibold">{company.name}</p>
                    <p className="text-sm text-muted-foreground">{company.industry}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-primary">{company.totalApplications}</p>
                    <p className="text-xs text-muted-foreground">applications</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                    <span className="font-semibold">{company.rating}</span>
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CompanyManagement;

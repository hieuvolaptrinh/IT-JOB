"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/shadcn/card";
import { Badge } from "@/components/ui/shadcn/badge";
import { Button } from "@/components/ui/shadcn/button";
import { Input } from "@/components/ui/shadcn/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/shadcn/avatar";
import { 
  Users, 
  Search, 
  Filter, 
  UserPlus,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Shield,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  Clock,
  MoreHorizontal
} from "lucide-react";
import { cn } from "@/lib/utils";

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: "admin" | "hr" | "candidate" | "company";
  status: "active" | "inactive" | "pending";
  avatar: string;
  joinDate: string;
  location: string;
  jobsPosted?: number;
  applications?: number;
}

const UsersManagement = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRole, setFilterRole] = useState<"all" | User["role"]>("all");

  const users: User[] = [
    {
      id: 1,
      name: "Nguyen Van A",
      email: "nguyenvana@email.com",
      phone: "+84 912 345 678",
      role: "candidate",
      status: "active",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
      joinDate: "2025-01-15",
      location: "Ho Chi Minh City",
      applications: 5
    },
    {
      id: 2,
      name: "Tran Thi B",
      email: "tranthib@email.com",
      phone: "+84 913 456 789",
      role: "hr",
      status: "active",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka",
      joinDate: "2024-12-10",
      location: "Hanoi",
      jobsPosted: 12
    },
    {
      id: 3,
      name: "Le Van C",
      email: "levanc@company.com",
      phone: "+84 914 567 890",
      role: "admin",
      status: "active",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Max",
      joinDate: "2024-11-01",
      location: "Ho Chi Minh City"
    },
    {
      id: 4,
      name: "Pham Thi D",
      email: "phamthid@email.com",
      phone: "+84 915 678 901",
      role: "company",
      status: "active",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
      joinDate: "2025-01-20",
      location: "Da Nang",
      jobsPosted: 8
    },
    {
      id: 5,
      name: "Hoang Van E",
      email: "hoangvane@email.com",
      phone: "+84 916 789 012",
      role: "candidate",
      status: "pending",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
      joinDate: "2025-01-28",
      location: "Hanoi",
      applications: 2
    },
    {
      id: 6,
      name: "Nguyen Thi F",
      email: "nguyenthif@email.com",
      phone: "+84 917 890 123",
      role: "candidate",
      status: "active",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma",
      joinDate: "2025-01-10",
      location: "Ho Chi Minh City",
      applications: 8
    },
    {
      id: 7,
      name: "Tran Van G",
      email: "tranvang@company.com",
      phone: "+84 918 901 234",
      role: "company",
      status: "inactive",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Oliver",
      joinDate: "2024-10-15",
      location: "Hanoi",
      jobsPosted: 3
    },
  ];

  const getRoleColor = (role: User["role"]) => {
    switch (role) {
      case "admin":
        return "bg-red-100 text-red-700";
      case "hr":
        return "bg-blue-100 text-blue-700";
      case "company":
        return "bg-purple-100 text-purple-700";
      case "candidate":
        return "bg-green-100 text-green-700";
    }
  };

  const getStatusIcon = (status: User["status"]) => {
    switch (status) {
      case "active":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "inactive":
        return <XCircle className="h-4 w-4 text-red-500" />;
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />;
    }
  };

  const stats = [
    { label: "Total Users", value: users.length, icon: Users, color: "text-blue-600" },
    { label: "Active", value: users.filter(u => u.status === "active").length, icon: CheckCircle, color: "text-green-600" },
    { label: "Pending", value: users.filter(u => u.status === "pending").length, icon: Clock, color: "text-yellow-600" },
    { label: "Admins", value: users.filter(u => u.role === "admin").length, icon: Shield, color: "text-red-600" },
  ];

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterRole === "all" || user.role === filterRole;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold font-mono bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Users Management
          </h1>
          <p className="text-muted-foreground text-lg">
            Manage all platform users and their roles
          </p>
        </div>
        <Button className="gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 cursor-target">
          <UserPlus className="h-4 w-4" />
          Add New User
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow cursor-target">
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
                placeholder="Search users by name or email..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={filterRole === "all" ? "default" : "outline"}
                onClick={() => setFilterRole("all")}
                className="gap-2 cursor-target"
              >
                <Filter className="h-4 w-4" />
                All
              </Button>
              <Button
                variant={filterRole === "admin" ? "default" : "outline"}
                onClick={() => setFilterRole("admin")}
                className="cursor-target"
              >
                Admin
              </Button>
              <Button
                variant={filterRole === "hr" ? "default" : "outline"}
                onClick={() => setFilterRole("hr")}
                className="cursor-target"
              >
                HR
              </Button>
              <Button
                variant={filterRole === "company" ? "default" : "outline"}
                onClick={() => setFilterRole("company")}
                className="cursor-target"
              >
                Company
              </Button>
              <Button
                variant={filterRole === "candidate" ? "default" : "outline"}
                onClick={() => setFilterRole("candidate")}
                className="cursor-target"
              >
                Candidate
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Users</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-4 font-semibold">User</th>
                  <th className="text-left p-4 font-semibold">Contact</th>
                  <th className="text-left p-4 font-semibold">Role</th>
                  <th className="text-left p-4 font-semibold">Status</th>
                  <th className="text-left p-4 font-semibold">Location</th>
                  <th className="text-left p-4 font-semibold">Activity</th>
                  <th className="text-left p-4 font-semibold">Join Date</th>
                  <th className="text-right p-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b hover:bg-muted/50 transition-colors cursor-target">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 ring-2 ring-primary/10">
                          <AvatarImage src={user.avatar} alt={user.name} />
                          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{user.name}</p>
                          <p className="text-sm text-muted-foreground">ID: {user.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Mail className="h-3 w-3" />
                          <span className="truncate max-w-[200px]">{user.email}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Phone className="h-3 w-3" />
                          <span>{user.phone}</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge className={cn("font-mono text-xs", getRoleColor(user.role))}>
                        {user.role.toUpperCase()}
                      </Badge>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(user.status)}
                        <span className="text-sm capitalize">{user.status}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        <span>{user.location}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="text-sm">
                        {user.jobsPosted !== undefined && (
                          <span className="text-blue-600 font-semibold">{user.jobsPosted} jobs</span>
                        )}
                        {user.applications !== undefined && (
                          <span className="text-green-600 font-semibold">{user.applications} apps</span>
                        )}
                        {user.jobsPosted === undefined && user.applications === undefined && (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        <span>{new Date(user.joinDate).toLocaleDateString()}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 cursor-target">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-red-600 hover:text-red-700 cursor-target">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 cursor-target">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {filteredUsers.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No users found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filter criteria
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default UsersManagement;

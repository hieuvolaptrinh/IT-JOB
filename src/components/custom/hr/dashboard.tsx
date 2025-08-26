"use client";

import * as React from "react";
import {
  Users,
  Briefcase,
  Calendar,
  TrendingUp,
  Plus,
  FileText,
  UserPlus,
  Bell,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { hrStats, hrActivities } from "@/type/fake.data";

interface KPICardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  trend?: number;
  className?: string;
}

function KPICard({ title, value, icon, trend, className }: KPICardProps) {
  return (
    <Card className={className}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-sm font-mono text-muted-foreground uppercase tracking-wide">
              {title}
            </p>
            <p className="text-3xl font-bold font-mono">{value}</p>
            {trend && (
              <div className="flex items-center text-xs">
                <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
                <span className="text-green-500 font-mono">+{trend}%</span>
                <span className="text-muted-foreground ml-1">vs last week</span>
              </div>
            )}
          </div>
          <div className="text-primary/60">{icon}</div>
        </div>
      </CardContent>
    </Card>
  );
}

function ActivityFeed() {
  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));

    if (hours < 1) return "Just now";
    if (hours < 24) return `${hours}h ago`;
    return date.toLocaleDateString();
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "new_application":
        return <FileText className="h-4 w-4 text-blue-500" />;
      case "interview_scheduled":
        return <Calendar className="h-4 w-4 text-yellow-500" />;
      case "job_posted":
        return <Briefcase className="h-4 w-4 text-green-500" />;
      default:
        return <Bell className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-mono">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {hrActivities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
            >
              <div className="mt-0.5">{getActivityIcon(activity.type)}</div>
              <div className="flex-1 space-y-1">
                <p className="text-sm">{activity.message}</p>
                <p className="text-xs text-muted-foreground font-mono">
                  {formatTime(activity.timestamp)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function QuickActions() {
  const actions = [
    {
      label: "Post New Job",
      icon: <Plus className="h-4 w-4" />,
      variant: "default" as const,
      onClick: () => console.log("Post job"),
    },
    {
      label: "Create Pipeline",
      icon: <UserPlus className="h-4 w-4" />,
      variant: "outline" as const,
      onClick: () => console.log("Create pipeline"),
    },
    {
      label: "Schedule Interview",
      icon: <Calendar className="h-4 w-4" />,
      variant: "outline" as const,
      onClick: () => console.log("Schedule interview"),
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-mono">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-3">
          {actions.map((action, index) => (
            <Button
              key={index}
              variant={action.variant}
              onClick={action.onClick}
              className="justify-start font-mono"
            >
              {action.icon}
              {action.label}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export function HRDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold font-mono">HR Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of recruitment activities and metrics
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Open Jobs"
          value={hrStats.openJobs}
          icon={<Briefcase className="h-8 w-8" />}
          trend={12}
        />
        <KPICard
          title="New Candidates"
          value={hrStats.newCandidates}
          icon={<Users className="h-8 w-8" />}
          trend={8}
        />
        <KPICard
          title="Today's Interviews"
          value={hrStats.todayInterviews}
          icon={<Calendar className="h-8 w-8" />}
        />
        <KPICard
          title="Total Applications"
          value={hrStats.totalApplications}
          icon={<FileText className="h-8 w-8" />}
          trend={15}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Feed - Takes 2 columns on large screens */}
        <div className="lg:col-span-2">
          <ActivityFeed />
        </div>

        {/* Quick Actions - Takes 1 column on large screens */}
        <div className="lg:col-span-1">
          <QuickActions />
        </div>
      </div>
    </div>
  );
}

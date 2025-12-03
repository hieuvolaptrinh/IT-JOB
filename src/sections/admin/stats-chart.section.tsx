"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/shadcn/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/shadcn/tabs";
import { BarChart3, TrendingUp, Users, Briefcase } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChartData {
  label: string;
  value: number;
  color: string;
}

const StatsChart = () => {
  const applicationData: ChartData[] = [
    { label: "Mon", value: 45, color: "bg-blue-500" },
    { label: "Tue", value: 52, color: "bg-blue-500" },
    { label: "Wed", value: 38, color: "bg-blue-500" },
    { label: "Thu", value: 65, color: "bg-blue-500" },
    { label: "Fri", value: 72, color: "bg-blue-500" },
    { label: "Sat", value: 28, color: "bg-blue-500" },
    { label: "Sun", value: 15, color: "bg-blue-500" },
  ];

  const jobPostingData: ChartData[] = [
    { label: "Jan", value: 12, color: "bg-purple-500" },
    { label: "Feb", value: 19, color: "bg-purple-500" },
    { label: "Mar", value: 15, color: "bg-purple-500" },
    { label: "Apr", value: 25, color: "bg-purple-500" },
    { label: "May", value: 22, color: "bg-purple-500" },
    { label: "Jun", value: 30, color: "bg-purple-500" },
  ];

  const userGrowthData: ChartData[] = [
    { label: "Week 1", value: 120, color: "bg-green-500" },
    { label: "Week 2", value: 145, color: "bg-green-500" },
    { label: "Week 3", value: 132, color: "bg-green-500" },
    { label: "Week 4", value: 168, color: "bg-green-500" },
  ];

  const maxValue = Math.max(...applicationData.map(d => d.value));

  const BarChart = ({ data, maxVal }: { data: ChartData[], maxVal: number }) => (
    <div className="space-y-4">
      <div className="flex items-end justify-between gap-2 h-64">
        {data.map((item, index) => (
          <div key={index} className="flex-1 flex flex-col items-center gap-2">
            <div className="relative w-full flex items-end justify-center h-full group">
              <div
                className={cn(
                  "w-full rounded-t-lg transition-all duration-500 ease-out hover:opacity-80 relative overflow-hidden",
                  item.color
                )}
                style={{ height: `${(item.value / maxVal) * 100}%` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors" />
              </div>
              <div className="absolute -top-8 opacity-0 group-hover:opacity-100 transition-opacity bg-foreground text-background px-2 py-1 rounded text-xs font-bold">
                {item.value}
              </div>
            </div>
            <span className="text-xs font-medium text-muted-foreground">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-primary" />
          Statistics Overview
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="applications" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="applications" className="gap-2">
              <TrendingUp className="h-4 w-4" />
              Applications
            </TabsTrigger>
            <TabsTrigger value="jobs" className="gap-2">
              <Briefcase className="h-4 w-4" />
              Job Postings
            </TabsTrigger>
            <TabsTrigger value="users" className="gap-2">
              <Users className="h-4 w-4" />
              User Growth
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="applications" className="mt-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Weekly Applications</h3>
                  <p className="text-sm text-muted-foreground">Last 7 days performance</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-500">315</p>
                  <p className="text-xs text-muted-foreground">Total this week</p>
                </div>
              </div>
              <BarChart data={applicationData} maxVal={maxValue} />
            </div>
          </TabsContent>
          
          <TabsContent value="jobs" className="mt-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Monthly Job Postings</h3>
                  <p className="text-sm text-muted-foreground">Last 6 months</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-purple-500">123</p>
                  <p className="text-xs text-muted-foreground">Total jobs posted</p>
                </div>
              </div>
              <BarChart data={jobPostingData} maxVal={Math.max(...jobPostingData.map(d => d.value))} />
            </div>
          </TabsContent>
          
          <TabsContent value="users" className="mt-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">User Growth</h3>
                  <p className="text-sm text-muted-foreground">Last 4 weeks</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-500">565</p>
                  <p className="text-xs text-muted-foreground">New users this month</p>
                </div>
              </div>
              <BarChart data={userGrowthData} maxVal={Math.max(...userGrowthData.map(d => d.value))} />
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default StatsChart;

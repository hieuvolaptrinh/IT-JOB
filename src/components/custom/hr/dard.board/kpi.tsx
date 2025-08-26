import { Card, CardContent } from "@/components/ui/card";
import { Briefcase, Users, Calendar, FileText, TrendingUp } from "lucide-react";

const kpiData = [
  {
    title: "Open Jobs",
    value: 24,
    icon: <Briefcase className="h-8 w-8" />,
    trend: 12,
  },
  {
    title: "New Candidates",
    value: 156,
    icon: <Users className="h-8 w-8" />,
    trend: 8,
  },
  {
    title: "Today's Interviews",
    value: 7,
    icon: <Calendar className="h-8 w-8" />,
  },
  {
    title: "Total Applications",
    value: 342,
    icon: <FileText className="h-8 w-8" />,
    trend: 15,
  },
];

// Type definition for KPICard props
interface KPICardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  trend?: number;
  className?: string;
}

// KPICard component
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

// KPI component
const KPI = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {kpiData.map((kpi, index) => (
        <KPICard
          key={index}
          title={kpi.title}
          value={kpi.value}
          icon={kpi.icon}
          trend={kpi.trend}
        />
      ))}
    </div>
  );
};

export default KPI;

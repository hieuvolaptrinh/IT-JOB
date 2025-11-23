import KPICard from "@/components/cards/kpi.card";
import { Briefcase, Users, Calendar, FileText } from "lucide-react";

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

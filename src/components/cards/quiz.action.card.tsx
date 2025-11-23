import * as React from "react";
import { Calendar, Plus, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/shadcn/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/shadcn/card";

const QuickActions = () => {
  const actions = [
    {
      label: "Post New Job",
      icon: <Plus className="h-4 w-4" />,
      variant: "default" as const,
    },
    {
      label: "Create Pipeline",
      icon: <UserPlus className="h-4 w-4" />,
      variant: "outline" as const,
    },
    {
      label: "Schedule Interview",
      icon: <Calendar className="h-4 w-4" />,
      variant: "outline" as const,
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
};
export default QuickActions;

"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { hrJobs } from "@/type/fake.data";
import { DataTable } from "./data-table";

interface Job {
  id: number;
  title: string;
  department: string;
  location: string;
  salary: string;
  status: "open" | "draft" | "closed";
  applicants: number;
  datePosted: string;
  skills: string[];
}

export function JobsManagement() {
  const [jobs] = React.useState<Job[]>(hrJobs as Job[]);

  const getStatusBadge = (status: string) => {
    const variants = {
      open: "default",
      draft: "secondary",
      closed: "destructive",
    } as const;

    return (
      <Badge variant={variants[status as keyof typeof variants] || "secondary"}>
        {status.toUpperCase()}
      </Badge>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const renderSkills = (skills: string[]) => (
    <div className="flex flex-wrap gap-1">
      {skills.slice(0, 2).map((skill) => (
        <Badge key={skill} variant="outline" className="text-xs">
          {skill}
        </Badge>
      ))}
      {skills.length > 2 && (
        <Badge variant="outline" className="text-xs">
          +{skills.length - 2}
        </Badge>
      )}
    </div>
  );

  const columns = [
    {
      key: "title" as keyof Job,
      header: "Job Title",
      sortable: true,
      render: (value: string, row: Job) => (
        <div className="space-y-1">
          <div className="font-medium">{value}</div>
          <div className="text-sm text-muted-foreground font-mono">
            {row.department}
          </div>
        </div>
      ),
    },
    {
      key: "location" as keyof Job,
      header: "Location",
      sortable: true,
    },
    {
      key: "salary" as keyof Job,
      header: "Salary",
      sortable: false,
      render: (value: string) => (
        <span className="font-mono text-sm">{value}</span>
      ),
    },
    {
      key: "status" as keyof Job,
      header: "Status",
      sortable: true,
      render: (value: string) => getStatusBadge(value),
    },
    {
      key: "applicants" as keyof Job,
      header: "Applicants",
      sortable: true,
      render: (value: number) => (
        <span className="font-mono font-bold">{value}</span>
      ),
    },
    {
      key: "skills" as keyof Job,
      header: "Skills",
      sortable: false,
      render: (value: string[]) => renderSkills(value),
    },
    {
      key: "datePosted" as keyof Job,
      header: "Posted",
      sortable: true,
      render: (value: string) => (
        <span className="font-mono text-sm">{formatDate(value)}</span>
      ),
    },
  ];

  const filterOptions = [
    { value: "open", label: "Open" },
    { value: "draft", label: "Draft" },
    { value: "closed", label: "Closed" },
  ];

  const handleRowAction = (action: string, job: Job) => {
    switch (action) {
      case "view":
        console.log("View job:", job);
        break;
      case "edit":
        console.log("Edit job:", job);
        break;
      case "delete":
        console.log("Delete job:", job);
        break;
      default:
        break;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold font-mono">Jobs Management</h1>
          <p className="text-muted-foreground">
            Manage all job postings and track applications
          </p>
        </div>
        <Button className="font-mono">Post New Job</Button>
      </div>

      {/* Jobs Table */}
      <DataTable
        data={jobs}
        columns={columns}
        searchKey="title"
        filterKey="status"
        filterOptions={filterOptions}
        onRowAction={handleRowAction}
      />
    </div>
  );
}

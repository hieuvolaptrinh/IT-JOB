"use client";
import { Badge } from "@/components/ui/shadcn/badge";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/shadcn/avatar";
import { Button } from "@/components/ui/shadcn/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/shadcn/dialog";
import { User } from "lucide-react";
import { hrCandidates } from "@/types/test.type";
import { DataTable } from "@/components/cards/data-table.card";
import { Candidate } from "@/types/test.type";
import CandidateProfile from "@/sections/hr/candidate.profile.section";

const getStatusBadge = (status: string) => {
  const statusColors = {
    applied: "bg-blue-500",
    phone_screen: "bg-yellow-500",
    technical: "bg-purple-500",
    onsite: "bg-orange-500",
    offer: "bg-green-500",
    hired: "bg-emerald-600",
    rejected: "bg-red-500",
  } as const;

  return (
    <Badge
      variant="secondary"
      className={`${
        statusColors[status as keyof typeof statusColors] || "bg-gray-500"
      } text-white`}
    >
      {status.replace("_", " ").toUpperCase()}
    </Badge>
  );
};

function CandidatesManagement() {
  const renderSkills = (skills: string[]) => (
    <div className="flex flex-wrap gap-1">
      {skills.slice(0, 3).map((skill) => (
        <Badge key={skill} variant="outline" className="text-xs font-mono">
          {skill}
        </Badge>
      ))}
      {skills.length > 3 && (
        <Badge variant="outline" className="text-xs font-mono">
          +{skills.length - 3}
        </Badge>
      )}
    </div>
  );

  const columns = [
    {
      key: "name" as keyof Candidate,
      header: "Candidate",
      sortable: true,
      render: (value: string, row: Candidate) => (
        <div className="flex items-center space-x-3">
          <Avatar className="h-8 w-8">
            <AvatarImage src={row.avatar} alt={value} />
            <AvatarFallback className="text-xs">
              {value
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="font-medium">{value}</div>
            <div className="text-sm text-muted-foreground font-mono">
              {row.position}
            </div>
          </div>
        </div>
      ),
    },
    {
      key: "experience" as keyof Candidate,
      header: "Experience",
      sortable: true,
      render: (value: string) => (
        <span className="font-mono text-sm">{value}</span>
      ),
    },
    {
      key: "skills" as keyof Candidate,
      header: "Skills",
      sortable: false,
      render: (value: string[]) => renderSkills(value),
    },
    {
      key: "status" as keyof Candidate,
      header: "Status",
      sortable: true,
      render: (value: string) => getStatusBadge(value),
    },
    {
      key: "dateApplied" as keyof Candidate,
      header: "Applied",
      sortable: true,
      render: (value: string) => (
        <span className="font-mono text-sm">
          {new Date(value).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          })}
        </span>
      ),
    },
    {
      key: "actions" as keyof Candidate,
      header: "Actions",
      sortable: false,
      render: (_: any, row: Candidate) => (
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="ghost" size="sm" className="font-mono">
              <User className="h-4 w-4" />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="font-mono">Candidate Profile</DialogTitle>
            </DialogHeader>
            <CandidateProfile candidate={row} />
          </DialogContent>
        </Dialog>
      ),
    },
  ];

  const filterOptions = [
    { value: "applied", label: "Applied" },
    { value: "phone_screen", label: "Phone Screen" },
    { value: "technical", label: "Technical" },
    { value: "onsite", label: "Onsite" },
    { value: "offer", label: "Offer" },
    { value: "hired", label: "Hired" },
    { value: "rejected", label: "Rejected" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold font-mono">Candidates</h1>
          <p className="text-muted-foreground">
            Manage candidates and track their application progress
          </p>
        </div>
        <Button className="font-mono">Add Candidate</Button>
      </div>

      <DataTable
        data={hrCandidates}
        columns={columns}
        searchKey="name"
        filterKey="status"
        filterOptions={filterOptions}
        onRowAction={(e) => {
          console.log("Chưa code", e);
        }}
      />
    </div>
  );
}

export default CandidatesManagement;

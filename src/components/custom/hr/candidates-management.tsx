"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Star, Phone, Mail, FileText, Calendar, User } from "lucide-react";
import { hrCandidates } from "@/type/fake.data";
import { DataTable } from "./data-table";

interface Candidate {
  id: number;
  name: string;
  email: string;
  phone: string;
  position: string;
  experience: string;
  skills: string[];
  status: string;
  dateApplied: string;
  rating: number;
  avatar: string;
  resume: string;
  notes: string;
}

function CandidateProfile({ candidate }: { candidate: Candidate }) {
  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${
              star <= rating ? "text-yellow-400 fill-current" : "text-gray-300"
            }`}
          />
        ))}
        <span className="ml-2 text-sm font-mono">{rating}/5</span>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start space-x-4">
        <Avatar className="h-20 w-20">
          <AvatarImage src={candidate.avatar} alt={candidate.name} />
          <AvatarFallback className="text-lg">
            {candidate.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 space-y-2">
          <h3 className="text-xl font-bold">{candidate.name}</h3>
          <p className="text-muted-foreground">{candidate.position}</p>
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-1">
              <Mail className="h-4 w-4" />
              <span className="font-mono">{candidate.email}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Phone className="h-4 w-4" />
              <span className="font-mono">{candidate.phone}</span>
            </div>
          </div>
          {renderStars(candidate.rating)}
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Basic Info */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-mono">BASIC INFO</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Experience:</span>
              <span className="text-sm font-mono">{candidate.experience}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Applied:</span>
              <span className="text-sm font-mono">
                {new Date(candidate.dateApplied).toLocaleDateString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Status:</span>
              <Badge variant="outline">
                {candidate.status.replace("_", " ").toUpperCase()}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Skills */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-mono">SKILLS</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {candidate.skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="font-mono">
                  {skill}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Notes */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-mono">NOTES</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm">{candidate.notes}</p>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex flex-wrap gap-3">
        <Button size="sm" className="font-mono">
          <Calendar className="h-4 w-4 mr-2" />
          Schedule Interview
        </Button>
        <Button variant="outline" size="sm" className="font-mono">
          <FileText className="h-4 w-4 mr-2" />
          View Resume
        </Button>
        <Button variant="outline" size="sm" className="font-mono">
          Move to Next Stage
        </Button>
        <Button variant="destructive" size="sm" className="font-mono">
          Reject
        </Button>
      </div>
    </div>
  );
}

export function CandidatesManagement() {
  const [candidates] = React.useState<Candidate[]>(hrCandidates as Candidate[]);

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
      key: "rating" as keyof Candidate,
      header: "Rating",
      sortable: true,
      render: (value: number) => (
        <div className="flex items-center space-x-1">
          <Star className="h-4 w-4 text-yellow-400 fill-current" />
          <span className="font-mono font-bold">{value}</span>
        </div>
      ),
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

  const handleRowAction = (action: string, candidate: Candidate) => {
    switch (action) {
      case "view":
        console.log("View candidate:", candidate);
        break;
      case "edit":
        console.log("Edit candidate:", candidate);
        break;
      case "delete":
        console.log("Delete candidate:", candidate);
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
          <h1 className="text-3xl font-bold font-mono">Candidates</h1>
          <p className="text-muted-foreground">
            Manage candidates and track their application progress
          </p>
        </div>
        <Button className="font-mono">Add Candidate</Button>
      </div>

      {/* Candidates Table */}
      <DataTable
        data={candidates}
        columns={columns}
        searchKey="name"
        filterKey="status"
        filterOptions={filterOptions}
        onRowAction={handleRowAction}
      />
    </div>
  );
}

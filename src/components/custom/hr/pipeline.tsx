"use client";

import * as React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Star, Calendar, Phone, Mail } from "lucide-react";
import { hrCandidates, hrPipelineStages } from "@/type/fake.data";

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

interface PipelineStage {
  id: string;
  name: string;
  color: string;
}

function CandidateCard({
  candidate,
  onStatusChange,
}: {
  candidate: Candidate;
  onStatusChange: (candidateId: number, newStatus: string) => void;
}) {
  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-3 w-3 ${
              star <= rating ? "text-yellow-400 fill-current" : "text-gray-300"
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <Card className="mb-3 cursor-move hover:shadow-md transition-shadow border-l-4 border-l-primary/20">
      <CardContent className="p-4">
        <div className="space-y-3">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={candidate.avatar} alt={candidate.name} />
                <AvatarFallback className="text-xs">
                  {candidate.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <h4 className="font-medium text-sm">{candidate.name}</h4>
                <p className="text-xs text-muted-foreground font-mono">
                  {candidate.position}
                </p>
              </div>
            </div>
            {renderStars(candidate.rating)}
          </div>

          {/* Skills */}
          <div className="flex flex-wrap gap-1">
            {candidate.skills.slice(0, 2).map((skill) => (
              <Badge
                key={skill}
                variant="outline"
                className="text-xs font-mono"
              >
                {skill}
              </Badge>
            ))}
            {candidate.skills.length > 2 && (
              <Badge variant="outline" className="text-xs font-mono">
                +{candidate.skills.length - 2}
              </Badge>
            )}
          </div>

          {/* Contact Info */}
          <div className="space-y-1 text-xs text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Mail className="h-3 w-3" />
              <span className="font-mono truncate">{candidate.email}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Phone className="h-3 w-3" />
              <span className="font-mono">{candidate.phone}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-between items-center pt-2 border-t">
            <div className="text-xs font-mono text-muted-foreground">
              {candidate.experience}
            </div>
            <div className="flex space-x-1">
              <Button size="sm" variant="ghost" className="h-6 px-2 text-xs">
                <Calendar className="h-3 w-3" />
              </Button>
              <Select
                value={candidate.status}
                onValueChange={(value) => onStatusChange(candidate.id, value)}
              >
                <SelectTrigger className="h-6 w-6 p-0 border-none">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {hrPipelineStages.map((stage) => (
                    <SelectItem key={stage.id} value={stage.id}>
                      {stage.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function PipelineColumn({
  stage,
  candidates,
  onStatusChange,
}: {
  stage: PipelineStage;
  candidates: Candidate[];
  onStatusChange: (candidateId: number, newStatus: string) => void;
}) {
  return (
    <div className="flex-1 min-w-[280px]">
      <Card className="h-full">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${stage.color}`} />
              <span className="text-sm font-mono font-bold">{stage.name}</span>
            </div>
            <Badge variant="secondary" className="font-mono">
              {candidates.length}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-3 max-h-[600px] overflow-y-auto">
            {candidates.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <p className="text-sm font-mono">No candidates</p>
              </div>
            ) : (
              candidates.map((candidate) => (
                <CandidateCard
                  key={candidate.id}
                  candidate={candidate}
                  onStatusChange={onStatusChange}
                />
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function HRPipeline() {
  const [candidates, setCandidates] = React.useState<Candidate[]>(
    hrCandidates as Candidate[]
  );
  const [stages] = React.useState<PipelineStage[]>(hrPipelineStages);

  const handleStatusChange = (candidateId: number, newStatus: string) => {
    setCandidates((prev) =>
      prev.map((candidate) =>
        candidate.id === candidateId
          ? { ...candidate, status: newStatus }
          : candidate
      )
    );
  };

  const getCandidatesByStage = (stageId: string) => {
    return candidates.filter((candidate) => candidate.status === stageId);
  };

  const totalCandidates = candidates.length;
  const activeStages = stages.filter(
    (stage) => getCandidatesByStage(stage.id).length > 0
  ).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold font-mono">
              Recruitment Pipeline
            </h1>
            <p className="text-muted-foreground">
              Track candidates through the hiring process
            </p>
          </div>
          <Button className="font-mono">Add Candidate</Button>
        </div>

        {/* Pipeline Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <div className="text-2xl font-bold font-mono">
                  {totalCandidates}
                </div>
                <div className="text-sm text-muted-foreground">
                  Total Candidates
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <div className="text-2xl font-bold font-mono">
                  {activeStages}
                </div>
                <div className="text-sm text-muted-foreground">
                  Active Stages
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <div className="text-2xl font-bold font-mono">
                  {getCandidatesByStage("offer").length}
                </div>
                <div className="text-sm text-muted-foreground">
                  Pending Offers
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <div className="text-2xl font-bold font-mono">
                  {getCandidatesByStage("hired").length}
                </div>
                <div className="text-sm text-muted-foreground">Hired</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Pipeline Board */}
      <div className="overflow-x-auto">
        <div className="flex space-x-4 pb-4 min-w-max">
          {stages.map((stage) => (
            <PipelineColumn
              key={stage.id}
              stage={stage}
              candidates={getCandidatesByStage(stage.id)}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

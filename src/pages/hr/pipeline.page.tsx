"use client";

import * as React from "react";
import { Button } from "@/components/ui/shadcn/button";
import { Card, CardContent } from "@/components/ui/shadcn/card";
import { hrCandidates, hrPipelineStages } from "@/types/test.type";
import { Candidate, PipelineStage } from "@/types/test.type";
import PipelineColumn from "@/components/cards/pipeline.column.card";

function HRPipeline() {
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

export default HRPipeline;

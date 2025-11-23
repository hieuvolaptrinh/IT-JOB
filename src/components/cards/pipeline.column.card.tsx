import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/shadcn/avatar";
import { Badge } from "@/components/ui/shadcn/badge";
import { Button } from "@/components/ui/shadcn/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/shadcn/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/shadcn/select";
import { Calendar, Phone, Mail } from "lucide-react";
import { hrPipelineStages } from "@/types/fake.data";
import { Candidate, PipelineStage } from "@/types/test.type";
const PipelineColumn = ({
  stage,
  candidates,
  onStatusChange,
}: {
  stage: PipelineStage;
  candidates: Candidate[];
  onStatusChange: (candidateId: number, newStatus: string) => void;
}) => {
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
                <>
                  <Card className="mb-3 cursor-move hover:shadow-md transition-shadow border-l-4 border-l-primary/20">
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        {/* Header */}
                        <div className="flex items-start justify-between">
                          <div className="flex items-center space-x-2">
                            <Avatar className="h-8 w-8">
                              <AvatarImage
                                src={candidate.avatar}
                                alt={candidate.name}
                              />
                              <AvatarFallback className="text-xs">
                                {candidate.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <h4 className="font-medium text-sm">
                                {candidate.name}
                              </h4>
                              <p className="text-xs text-muted-foreground font-mono">
                                {candidate.position}
                              </p>
                            </div>
                          </div>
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
                            <Badge
                              variant="outline"
                              className="text-xs font-mono"
                            >
                              +{candidate.skills.length - 2}
                            </Badge>
                          )}
                        </div>

                        {/* Contact Info */}
                        <div className="space-y-1 text-xs text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Mail className="h-3 w-3" />
                            <span className="font-mono truncate">
                              {candidate.email}
                            </span>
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
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-6 px-2 text-xs"
                            >
                              <Calendar className="h-3 w-3" />
                            </Button>
                            <Select
                              value={candidate.status}
                              onValueChange={(value) =>
                                onStatusChange(candidate.id, value)
                              }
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
                  ;
                </>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
export default PipelineColumn;

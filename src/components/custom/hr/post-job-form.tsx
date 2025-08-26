"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, X, Save, Send } from "lucide-react";

interface JobFormData {
  title: string;
  department: string;
  location: string;
  type: string;
  salaryMin: string;
  salaryMax: string;
  description: string;
  requirements: string;
  benefits?: string;
  skills: string[];
  experience: string;
  remote: boolean;
}

interface JobPreviewProps {
  data: Partial<JobFormData>;
}

function JobPreview({ data }: JobPreviewProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-mono">Job Preview</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <h3 className="text-xl font-bold">{data.title || "Job Title"}</h3>
          <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
            <span>{data.department || "Department"}</span>
            <span>•</span>
            <span>{data.location || "Location"}</span>
            <span>•</span>
            <span>{data.type || "Job Type"}</span>
            {data.remote && (
              <>
                <span>•</span>
                <Badge variant="secondary">Remote</Badge>
              </>
            )}
          </div>
        </div>

        {(data.salaryMin || data.salaryMax) && (
          <div className="p-3 bg-muted rounded-lg">
            <div className="text-sm text-muted-foreground">Salary Range</div>
            <div className="font-mono font-bold">
              ${data.salaryMin || "min"} - ${data.salaryMax || "max"}
            </div>
          </div>
        )}

        {data.skills && data.skills.length > 0 && (
          <div className="space-y-2">
            <div className="text-sm font-semibold">Required Skills</div>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill, index) => (
                <Badge key={index} variant="outline">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {data.description && (
          <div className="space-y-2">
            <div className="text-sm font-semibold">Description</div>
            <div className="text-sm whitespace-pre-wrap bg-muted p-3 rounded-lg">
              {data.description}
            </div>
          </div>
        )}

        {data.requirements && (
          <div className="space-y-2">
            <div className="text-sm font-semibold">Requirements</div>
            <div className="text-sm whitespace-pre-wrap bg-muted p-3 rounded-lg">
              {data.requirements}
            </div>
          </div>
        )}

        {data.benefits && (
          <div className="space-y-2">
            <div className="text-sm font-semibold">Benefits</div>
            <div className="text-sm whitespace-pre-wrap bg-muted p-3 rounded-lg">
              {data.benefits}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function PostJobForm() {
  const [formData, setFormData] = React.useState<JobFormData>({
    title: "",
    department: "",
    location: "",
    type: "",
    salaryMin: "",
    salaryMax: "",
    description: "",
    requirements: "",
    benefits: "",
    skills: [],
    experience: "",
    remote: false,
  });

  const [newSkill, setNewSkill] = React.useState("");

  const updateField = (field: keyof JobFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const addSkill = () => {
    if (newSkill.trim() && !formData.skills.includes(newSkill.trim())) {
      updateField("skills", [...formData.skills, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const removeSkill = (skillToRemove: string) => {
    updateField(
      "skills",
      formData.skills.filter((skill) => skill !== skillToRemove)
    );
  };

  const onSubmit = (action: "draft" | "publish") => {
    console.log("Job data:", { ...formData, status: action });
    // Handle form submission
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold font-mono">Post New Job</h1>
        <p className="text-muted-foreground">
          Create and publish a new job posting
        </p>
      </div>

      <Tabs defaultValue="form" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="form" className="font-mono">
            Job Form
          </TabsTrigger>
          <TabsTrigger value="preview" className="font-mono">
            Preview
          </TabsTrigger>
        </TabsList>

        <TabsContent value="form" className="space-y-6">
          <div className="space-y-6">
            {/* Basic Information */}
            <Card>
              <CardHeader>
                <CardTitle className="font-mono">Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-mono font-medium">
                      Job Title
                    </label>
                    <Input
                      placeholder="e.g. Senior Software Engineer"
                      value={formData.title}
                      onChange={(e) => updateField("title", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-mono font-medium">
                      Department
                    </label>
                    <Select
                      value={formData.department}
                      onValueChange={(value) =>
                        updateField("department", value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="engineering">Engineering</SelectItem>
                        <SelectItem value="design">Design</SelectItem>
                        <SelectItem value="product">Product</SelectItem>
                        <SelectItem value="marketing">Marketing</SelectItem>
                        <SelectItem value="sales">Sales</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-mono font-medium">
                      Location
                    </label>
                    <Input
                      placeholder="e.g. Ho Chi Minh City"
                      value={formData.location}
                      onChange={(e) => updateField("location", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-mono font-medium">
                      Job Type
                    </label>
                    <Select
                      value={formData.type}
                      onValueChange={(value) => updateField("type", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select job type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="full-time">Full-time</SelectItem>
                        <SelectItem value="part-time">Part-time</SelectItem>
                        <SelectItem value="contract">Contract</SelectItem>
                        <SelectItem value="internship">Internship</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-mono font-medium">
                      Min Salary ($)
                    </label>
                    <Input
                      placeholder="50000"
                      value={formData.salaryMin}
                      onChange={(e) => updateField("salaryMin", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-mono font-medium">
                      Max Salary ($)
                    </label>
                    <Input
                      placeholder="80000"
                      value={formData.salaryMax}
                      onChange={(e) => updateField("salaryMax", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-mono font-medium">
                      Experience Level
                    </label>
                    <Select
                      value={formData.experience}
                      onValueChange={(value) =>
                        updateField("experience", value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select experience level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="entry">
                          Entry Level (0-2 years)
                        </SelectItem>
                        <SelectItem value="mid">
                          Mid Level (3-5 years)
                        </SelectItem>
                        <SelectItem value="senior">
                          Senior Level (5+ years)
                        </SelectItem>
                        <SelectItem value="lead">
                          Lead/Manager (7+ years)
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center space-x-2 pt-6">
                    <Checkbox
                      id="remote"
                      checked={formData.remote}
                      onCheckedChange={(checked) =>
                        updateField("remote", !!checked)
                      }
                    />
                    <label
                      htmlFor="remote"
                      className="text-sm font-mono font-medium"
                    >
                      Remote Work Available
                    </label>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Skills */}
            <Card>
              <CardHeader>
                <CardTitle className="font-mono">Required Skills</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex space-x-2">
                  <Input
                    placeholder="Add a skill..."
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyPress={(e) =>
                      e.key === "Enter" && (e.preventDefault(), addSkill())
                    }
                    className="flex-1"
                  />
                  <Button type="button" onClick={addSkill} size="sm">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>

                {formData.skills.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {formData.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="flex items-center gap-1"
                      >
                        {skill}
                        <button
                          type="button"
                          onClick={() => removeSkill(skill)}
                          className="ml-1 rounded-full outline-none ring-offset-background focus:ring-2 focus:ring-ring focus:ring-offset-2"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Job Details */}
            <Card>
              <CardHeader>
                <CardTitle className="font-mono">Job Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-mono font-medium">
                    Job Description
                  </label>
                  <textarea
                    placeholder="Describe the role, responsibilities, and what makes this position exciting..."
                    className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    value={formData.description}
                    onChange={(e) => updateField("description", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-mono font-medium">
                    Requirements
                  </label>
                  <textarea
                    placeholder="List the required qualifications, skills, and experience..."
                    className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    value={formData.requirements}
                    onChange={(e) =>
                      updateField("requirements", e.target.value)
                    }
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-mono font-medium">
                    Benefits (Optional)
                  </label>
                  <textarea
                    placeholder="Describe the benefits, perks, and compensation package..."
                    className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    value={formData.benefits}
                    onChange={(e) => updateField("benefits", e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-4">
              <Button
                variant="outline"
                onClick={() => onSubmit("draft")}
                className="font-mono"
              >
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button onClick={() => onSubmit("publish")} className="font-mono">
                <Send className="h-4 w-4 mr-2" />
                Publish Job
              </Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="preview">
          <JobPreview data={formData} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

export interface Candidate {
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

export interface NavigationItem {
  href: string;
  icon: any;
  label: string;
  badge?: number;
}
export interface Job {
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
export interface KPICardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  trend?: number;
  className?: string;
}
export interface Candidate {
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

export interface PipelineStage {
  id: string;
  name: string;
  color: string;
}

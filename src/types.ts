export type MemberId = "krishna" | "biju" | "sharmila";

export interface Member {
  id: MemberId;
  name: string;
  role: string;
  avatarInit: string;
  avatarColor: string; // CSS gradient or class name
  isAdmin: boolean;
  accessibleCompanies: string[]; // List of company IDs they can access
}

export type EntityType = "all" | "personal" | "ggenwin_kidz" | "irisello" | "client_work";

export interface Entity {
  id: string;
  name: string;
  type: EntityType;
  color: string;
}

export interface KPI {
  id: string;
  title: string;
  value: string;
  subvalue?: string;
  delta: {
    type: "up" | "down";
    text: string;
  };
  foot: string;
  sparkline: number[];
  companyId?: string;
  ownerMemberId?: MemberId;
  allowedMemberIds?: MemberId[];
}

export interface ScheduleEvent {
  id: string;
  time: string;
  title: string;
  duration: string;
  entityId: string;
  entityTag: string;
  tagClass: "gk" | "ir" | "cl" | "pers";
  ownerMemberId: MemberId;
  allowedMemberIds?: MemberId[];
  color: string;
}

export interface ApprovalItem {
  id: string;
  icon: string;
  title: string;
  meta: string;
  companyId: string;
  ownerMemberId: MemberId;
  allowedMemberIds?: MemberId[];
  status: "pending" | "approved" | "rejected";
  type: "carousel" | "reel" | "post" | "payroll";
  scheduledTime?: string;
}

export interface HealthScore {
  title: string;
  score: number;
  maxScore: number;
  color: string;
  ownerMemberId?: MemberId;
  allowedMemberIds?: MemberId[];
}

export interface ProgressMetric {
  title: string;
  value: string;
  percentage: number;
  color?: string;
  ownerMemberId?: MemberId;
  allowedMemberIds?: MemberId[];
  companyId?: string;
}

export interface Habit {
  id: string;
  name: string;
  time: string;
  streak: number;
  consistency: number;
  category: "fitness" | "guitar" | "journal" | "reading" | "career" | "spiritual";
  history: boolean[]; // last 14 days
  weeklyHistory: number[]; // last 26 weeks consistency percentages (0-4 scale or 0-100)
  ownerMemberId: MemberId;
  allowedMemberIds?: MemberId[];
}

export interface Document {
  id: string;
  icon: string;
  name: string;
  category: "identity" | "insurance" | "property" | "education" | "medical" | "business";
  meta: string;
  driveLink: string;
  expiryDays?: number;
  expiryDate?: string;
  expiryStatus?: "ok" | "warn" | "danger" | "none";
  companyId?: string;
  ownerMemberId: MemberId;
  allowedMemberIds?: MemberId[];
}

export interface KanbanTask {
  id: string;
  title: string;
  column: "backlog" | "todo" | "progress" | "review" | "done";
  companyId: string;
  companyTag: string;
  tagColor: string;
  dueText: string;
  isOverdue?: boolean;
  ownerMemberId: MemberId;
  assignee: string;
  assigneeColor: string;
}

export interface ProjectCard {
  id: string;
  name: string;
  progress: number;
  risk: "low" | "medium" | "high";
  budget: string;
  deadline: string;
  companyId: string;
  ownerMemberId: MemberId;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  loadPercentage: number;
  avatarColor: string;
  companyIds: string[];
}

export interface Course {
  id: string;
  title: string;
  provider: string;
  category: "cat" | "cs" | "ca" | "ai";
  progress: number;
  hoursLogged: number;
  statusText: string;
  statusColor?: string;
  ownerMemberId: MemberId;
}

export interface JobMatch {
  id: string;
  title: string;
  company: string;
  location: string;
  fitScore: number;
  tags: string[];
  salary: string;
  postedText: string;
  source: string;
  ownerMemberId: MemberId;
}

export interface InterviewPrepQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

import { jobs } from "@/drizzle/schema";
import {
  Search,
  LucideIcon,
  LayoutDashboard,
  User,
  Plus,
  Briefcase,
  Bookmark,
  CreditCard,
  Building,
  Settings,
  LogOut,
} from "lucide-react";

export const SESSION_LIFETIME = 30 * 24 * 60 * 60; // 30 days in seconds
export const SESSION_REFRESH_TIME = SESSION_LIFETIME / 2;

export const SALARY_CURRENCY = ['USD', 'EUR', 'GBP', 'JPY', 'AUD', 'CAD', 'CHF', 'CNY', 'INR'] as const;
export const SALARY_PERIOD = ['hourly', 'daily', 'weekly', 'monthly', 'yearly'] as const;
export const JOB_TYPE = ["remote", "hybrid", "onsite"] as const;
export const WORK_TYPE = ['full-time', 'part-time', 'contract', 'temporary', 'internship', 'freelance'] as const;
export const JOB_LEVEL = ["entry", "mid", "senior", "lead", "manager", "director", "executive"] as const;

export const MIN_EDUCATION = ["none", "high school", "undergraduate", "masters", "phd"] as const;

export const toMySQLDateTime = (date: Date) => {
  return date.toISOString().slice(0, 19).replace("T", " ");
};




// ? navItems:
export interface NavItem {
  name: string;
  href: string;
  icon: LucideIcon;
  exact?: boolean;
  badge?: number | "dynamic"

}

export const applicantBase = "/dashboard";


export const applicantNavItems: NavItem[] = [
  { name: "Home", icon: LayoutDashboard, href: applicantBase, exact: true },
  { name: "Find Jobs", icon: Search, href: applicantBase + "/jobs" },
  { name: "Applied", icon: Briefcase, href: applicantBase + "/applications", badge: "dynamic" },
  { name: "Saved Jobs", icon: Bookmark, href: applicantBase + "/saved-jobs", badge: "dynamic" },
  { name: "Settings", icon: Settings, href: applicantBase + "/settings", badge: "dynamic" },
];


export const employertBase = "/employer-dashboard";

export const employerNavItems: NavItem[] = [
  { name: "Overview", icon: LayoutDashboard, href: employertBase, exact: true },
  { name: "Employers Profile", icon: User, href: employertBase + "/profile" },
  { name: "Post a Job", icon: Plus, href: employertBase + "/jobs/create" },
  { name: "My Jobs", icon: Briefcase, href: employertBase + "/jobs" },
  // { name: "Saved Candidate", icon: Bookmark, href:employertBase },
  // { name: "Plans & Billing", icon: CreditCard, href: employertBase },
  // { name: "All Companies", icon: Building , href: employertBase },
  { name: "Settings", icon: Settings, href: employertBase + "/settings" },
];

export const JOB_TYPE_VALUES = ["remote", "hybrid", "onsite"] as const;
export const JOB_LEVEL_VALUES = [
  "entry",
  "mid",
  "senior",
  "lead",
  "manager",
  "director",
  "executive",
] as const;

export const WORK_TYPE_VALUES = [
  "full-time",
  "part-time",
  "contract",
  "temporary",
  "internship",
  "freelance",
] as const;

export type JobTypeEnum = (typeof JOB_TYPE)[number];
export type JobLevelEnum = (typeof JOB_LEVEL)[number];
export type WorkTypeEnum = (typeof WORK_TYPE)[number];


export function parseEnum<T extends readonly string[]>(
  value: string | string[] | undefined,
  allowed: T
): T[number] | undefined {
  if (typeof value !== "string") return undefined;
  return allowed.includes(value) ? (value as T[number]) : undefined;
}
"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  MapPin,
  Briefcase,
  Calendar,
  Building2,
  DollarSign,
  GraduationCap,
  Clock,
} from "lucide-react";
import type { JobType } from "../server/applicant.actions";
import Image from "next/image";


const fetchJobById = async (
  jobId: string
): Promise<{
  status: "SUCCESS";
  data: JobType;
}> => {
  const res = await fetch(`/api/jobs/${jobId}`);
  
  const data = await res.json();

  if (!res.ok) {
    return data; 
  }
  return data
};


const GetDetailedJob = ({ jobId }: { jobId: string }) => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["job", jobId],
    queryFn: () => fetchJobById(jobId),
  });

  /* ================= STATES ================= */

  if (isLoading) {
    return (
      <div className="text-center text-muted-foreground py-10">
        Loading job details...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center text-destructive py-10">
        {(error as Error).message}
      </div>
    );
  }

  if (!data?.data) {
    return (
      <div className="text-center text-muted-foreground py-10">
        Job not found
      </div>
    );
  }

  const { jobs, employers,users } = data.data;

  /* ================= UI ================= */

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* LEFT CONTENT */}
      <div className="lg:col-span-2 space-y-6">
        {/* Job Header */}
        <JobHeader jobs={jobs} employers={employers} users={users} />
  
        {/* Job Details */}
        <JobDetails jobs={jobs} />
        
        {/* Company Info */}
        <CompanyInfo employers={employers} users={users} />
      </div>
  
      {/* RIGHT SIDEBAR */}
      <div className="lg:col-span-1">
        <JobOverview jobs={jobs} />
      </div>
    </div>
  </div>
  
  );
};

export default GetDetailedJob;


const JobHeader = ({ jobs, employers, users }: any) => (
  <Card>
    <CardContent className="flex items-start gap-4 p-6">
      {/* Logo */}
      <div className="relative h-14 w-14 shrink-0 rounded-md overflow-hidden border bg-muted">
        {users?.avatarUrl ? (
          <Image src={users.avatarUrl} alt="logo" fill className="object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center font-bold">
            {employers?.name?.[0]}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 space-y-1">
        <h1 className="text-2xl font-bold">{jobs.title}</h1>

        <p className="text-sm text-muted-foreground">
          {employers?.name} · {jobs.location}
        </p>

        <div className="flex gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Briefcase className="h-3 w-3" />
            {jobs.jobType}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {jobs.workType}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            Posted {new Date(jobs.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>

      {/* CTA */}
      <button className="rounded-md bg-black px-5 py-2 text-sm text-white hover:opacity-90">
        Apply Now
      </button>
    </CardContent>
  </Card>
);


const JobDetails = ({ jobs }: any) => (
  <Card>
    <CardContent className="p-6 space-y-6">
      <section>
        <h2 className="text-lg font-semibold mb-2">About the Role</h2>
        <div
          className="prose prose-sm dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: jobs.description }}
        />
      </section>

      {jobs.experience && (
        <section>
          <h2 className="text-lg font-semibold mb-2">Experience</h2>
          <p className="text-sm text-muted-foreground">{jobs.experience}</p>
        </section>
      )}

      {jobs.minEducation && (
        <div className="flex items-center gap-2 text-sm">
          <GraduationCap className="h-4 w-4" />
          {jobs.minEducation}
        </div>
      )}
    </CardContent>
  </Card>
);


const JobOverview = ({ jobs }: any) => (
  <Card className="sticky top-6">
    <CardHeader>
      <CardTitle className="text-base">Job Overview</CardTitle>
    </CardHeader>

    <CardContent className="space-y-4 text-sm">
      <OverviewItem label="Salary">
        {jobs.minSalary} - {jobs.maxSalary} {jobs.salaryCurrency}
      </OverviewItem>

      <OverviewItem label="Job Type">{jobs.jobType}</OverviewItem>
      <OverviewItem label="Work Type">{jobs.workType}</OverviewItem>
      <OverviewItem label="Experience">{jobs.jobLevel}</OverviewItem>
      <OverviewItem label="Education">{jobs.minEducation}</OverviewItem>
    </CardContent>
  </Card>
);

const OverviewItem = ({ label, children }: any) => (
  <div className="flex justify-between">
    <span className="text-muted-foreground">{label}</span>
    <span className="font-medium">{children}</span>
  </div>
);



const CompanyInfo = ({ employers, users }: any) => (
  <Card>
    <CardContent className="p-6 space-y-4">
      <h2 className="text-lg font-semibold">About the Company</h2>

      <div className="flex items-center gap-3">
        <div className="relative h-12 w-12 rounded-full overflow-hidden bg-muted">
          {users?.avatarUrl && (
            <Image src={users.avatarUrl} alt="company" fill />
          )}
        </div>
        <div>
          <p className="font-medium">{employers.name}</p>
          <p className="text-xs text-muted-foreground">
            {employers.organizationType}
          </p>
        </div>
      </div>

      <div
        className="prose prose-sm dark:prose-invert max-w-none"
        dangerouslySetInnerHTML={{ __html: employers.description }}
      />

      {employers.websiteUrl && (
        <a
          href={employers.websiteUrl}
          target="_blank"
          className="text-sm underline"
        >
          Visit Website
        </a>
      )}
    </CardContent>
  </Card>
);

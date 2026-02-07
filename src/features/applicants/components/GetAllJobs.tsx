"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { JobCard } from "@/features/employers/jobs/components/JobCard";
import type { JobFilterParams, JobType } from "../server/applicant.actions";
import JobFilter from "./JobFilter";

const fetchJobs = async (filters:JobFilterParams): Promise<{
  status: "SUCCESS";
  data: JobType[];
}> => {
  const query = new URLSearchParams(
    Object.entries(filters).filter(([, v]) => v)
  ).toString();

  const res = await fetch(`/api/jobs?${query}`);

  if (!res.ok) {
    throw new Error("Failed to fetch jobs");
  }

  return res.json();
};

const GetAllJobs = ({filters}: {filters: JobFilterParams}) => {
  const {
    data,
    isLoading,
    isFetching, 
    isError,
    error,
  } = useQuery({
    queryKey: ["jobs", filters],
    queryFn: ()=> fetchJobs(filters),
    placeholderData: (previousData) => previousData,
  });







  /* ================= UI ================= */

  return (
    <>
      <JobFilter />
  
      {isFetching && (
        <div className="text-center text-muted-foreground py-4">
          Updating jobs...
        </div>
      )}
  
      {isError && (
        <div className="text-center text-destructive py-10">
          {(error as Error).message}
        </div>
      )}
  
      {!data?.data || data.data.length === 0 ? (
        <div className="text-center text-muted-foreground py-10">
          No jobs available
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.data.map((job) => (
            <JobCard key={job.jobs.id} job={job} />
          ))}
        </div>
      )}
    </>
  );
  
};

export default GetAllJobs;

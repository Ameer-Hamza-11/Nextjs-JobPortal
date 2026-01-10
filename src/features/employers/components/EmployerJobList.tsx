"use client";

import { deleteEmployerJobAction, getEmployerJobsAction, job } from "@/features/servers/jobs.action";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

import { useRouter } from "next/navigation";
import EmployerJobCard from "./EmployerJobCard";
import { Briefcase, Loader2 } from "lucide-react";

const EmployerJobList = () => {
  const [jobData, setJobData] = useState<job[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter()

  useEffect(() => {
    const fetchAllJobs = async () => {
      setIsLoading(true);
      try {
        const res = await getEmployerJobsAction();
        if (res.status === "SUCCESS" && res.data) {
          setJobData(res.data);
        } else if (res.status === "ERROR") {
          toast.error(res.message);
        }
      } catch {
        toast.error("An unexpected error occurred");
      } finally {
        setIsLoading(false);
      }
    };
    fetchAllJobs();
  }, []);

  const handleDelete = async (jobId: number) => {
    try {
      const res = await deleteEmployerJobAction(jobId);
  
      if (res.status === "SUCCESS") {
        setJobData((prev) => prev.filter((job) => job.id !== jobId));
        toast.success(res.message);
      } else {
        toast.error(res.message);
      }
    } catch {
      toast.error("Failed to delete job");
    }
  };

  const handleEdit = (jobId: number) => {
    router.push(`/employer-dashboard/jobslist/${jobId}/edit`)
    console.log("Edit job:", jobId);
  };

  /* ================= Loading ================= */
  if (isLoading) {
    return (
      <div className="flex justify-center py-10">
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  /* ================= Empty ================= */
  if (!jobData.length) {
    return (
      <div className="border rounded-xl p-8 text-center text-muted-foreground">
        <Briefcase className="w-8 h-8 mx-auto mb-2" />
        <p>No job posts yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {jobData.map((job) => (
 <EmployerJobCard key={job.id} job={job}  onDelete={handleDelete} onEdit={handleEdit} />
      ))}
    </div>
  );
};

export default EmployerJobList;

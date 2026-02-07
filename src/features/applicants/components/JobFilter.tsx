"use client";

import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { JobType } from "../server/applicant.actions";
import { JOB_LEVEL, JOB_TYPE, WORK_TYPE } from "@/config/constant";
import { X } from "lucide-react";
import { fa } from "zod/v4/locales";

const JobFilter = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [jobType, setJobType] = useState(searchParams.get("jobType") || "");
  const [jobLevel, setJobLevel] = useState(searchParams.get("jobLevel") || "");
  const [workType, setWorkType] = useState(searchParams.get("workType") || "");

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      applyFilters({ search: search });

    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [search]);

  const applyFilters = (newParams: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());
    console.log(params);

    Object.entries(newParams).forEach(([key, value]) => {
      const actualValue = value?.trim();
      if (!actualValue || actualValue === "all") {
        params.delete(key);
      } else {
        params.set(key, actualValue);
      }
    });

    router.push(`?${params.toString()}`, { scroll: false });
  };

  const clearFilter = () => {
    setSearch("");
    setJobType("");
    setJobLevel("");
    setWorkType("");

    const pathname = "/dashboard/jobs";
    router.push(pathname);
  };

  return (
    <div className="bg-background border rounded-xl p-4 flex flex-col gap-4">
      {/* Search */}
      <Input
        placeholder="Search jobs by title or keyword..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex gap-4">
          {/* Job Type */}
          <Select
            value={jobType}
            onValueChange={(val) => {
              setJobType(val);
              applyFilters({ jobType: val });
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Job Type" />
            </SelectTrigger>
            <SelectContent>
              {JOB_TYPE.map((item) => (
                <SelectItem key={item} value={item} className="capitalize">
                  {item.replace(/-/g, " ")}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Job Level */}
          <Select
            value={jobLevel}
            onValueChange={(val) => {
              setJobLevel(val);
              applyFilters({ jobLevel: val });
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Job Level" />
            </SelectTrigger>
            <SelectContent>
              {JOB_LEVEL.map((item) => (
                <SelectItem key={item} value={item} className="capitalize">
                  {item.replace(/-/g, " ")}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Work Type */}
          <Select
            value={workType}
            onValueChange={(val) => {
              setWorkType(val);
              applyFilters({ workType: val });
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Work Type" />
            </SelectTrigger>
            <SelectContent>
              {WORK_TYPE.map((item) => (
                <SelectItem key={item} value={item} className="capitalize">
                  {item.replace(/-/g, " ")}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {(search || jobType || jobLevel || workType) && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilter}
            className="ml-auto text-red-500 hover:text-red-600 hover:bg-red-50"
          >
            <X className="h-4 w-4" />
            Reset Filters
          </Button>
        )}
      </div>
    </div>
  );
};

export default JobFilter;

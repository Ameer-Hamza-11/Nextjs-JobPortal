"use client";

import React from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Briefcase, Clock, Calendar } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { formatDistanceToNow } from "date-fns";
import { JobType } from "@/features/applicants/server/applicant.actions";

export const JobCard = ({ job }: { job: JobType }) => {
    const { jobs, employers, users } = job;
  
    return (
      <Card className="h-full flex flex-col border bg-background hover:shadow-lg transition">
        {/* HEADER */}
        <CardHeader className="space-y-3">
          <div className="flex items-center gap-3">
            <Image
              src={users.avatarUrl ?? "/default-company.png"}
              alt="Company Logo"
              width={40}
              height={40}
              className="rounded-md object-cover"
            />
  
            <div>
              <CardTitle className="text-lg font-semibold line-clamp-2">
                {jobs.title}
              </CardTitle>
  
              <p className="text-xs text-muted-foreground">
                {employers.name ?? "Company"}
              </p>
            </div>
          </div>
  
          <div className="flex flex-wrap gap-2">
            {jobs.location && (
              <Badge variant="secondary" className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {jobs.location}
              </Badge>
            )}
  
            {jobs.jobType && <Badge variant="outline">{jobs.jobType}</Badge>}
            {jobs.workType && <Badge variant="outline">{jobs.workType}</Badge>}
          </div>
        </CardHeader>
  
        {/* CONTENT */}
        <CardContent className="flex flex-col flex-1 space-y-4">
          <p
            className="text-sm text-muted-foreground line-clamp-3"
            dangerouslySetInnerHTML={{ __html: jobs.description }}
          />
  
          {jobs.tags && (
            <div className="flex flex-wrap gap-2">
              {jobs.tags.split(",").map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag.trim()}
                </Badge>
              ))}
            </div>
          )}
  
          {/* FOOTER */}
          <div className="mt-auto space-y-4">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                Posted{" "}
                {formatDistanceToNow(new Date(jobs.createdAt), {
                  addSuffix: true,
                })}
              </span>
            </div>
  
            <div className="flex items-center justify-between">
              {jobs.minSalary && jobs.maxSalary && (
                <span className="text-sm font-medium">
                  {jobs.salaryCurrency}{" "}
                  {jobs.minSalary.toLocaleString()} –{" "}
                  {jobs.maxSalary.toLocaleString()}
                </span>
              )}
  
              <Button asChild size="sm">
                <Link href={`/dashboard/jobs/${jobs.id}`}>View Details</Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };
  
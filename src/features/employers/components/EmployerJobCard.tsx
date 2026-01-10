import React from "react";
import {
  Briefcase,
  MapPin,
  Calendar,
  BadgeDollarSign,
  Loader2,
  FileText,
  Trash2,
  Pencil,
} from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";
import { job } from "@/features/servers/jobs.action";


interface EmployerJobCardProps {
    job: job;
    onDelete: any;
    onEdit: any;
  }

const EmployerJobCard = ({
  job,
  onDelete,
  onEdit,
}: EmployerJobCardProps) => {
  return (
    <div>
      <div
        key={job.id}
        className="group rounded-xl border bg-background p-4 md:p-5 transition hover:bg-muted/30"
      >
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          {/* ===== Title & Meta ===== */}
          <div className="space-y-1">
            <h3 className="flex items-center gap-2 text-base font-semibold">
              <Briefcase className="h-4 w-4 text-muted-foreground" />
              {job.title}
            </h3>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              {job.location && (
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {job.location}
                </span>
              )}

              {job.createdAt && (
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {format(new Date(job.createdAt), "dd MMM yyyy")}
                </span>
              )}

              {job.minSalary && (
                <span className="flex items-center gap-1">
                  <BadgeDollarSign className="h-4 w-4" />
                  {job.minSalary}
                  {job.maxSalary && ` - ${job.maxSalary}`}
                </span>
              )}
            </div>
          </div>

          {/* ===== Actions ===== */}
          <div className="flex items-center gap-1">
            {/* Edit */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onEdit(job.id)}
              className="text-muted-foreground hover:text-foreground"
            >
              <Pencil className="h-4 w-4" />
            </Button>

            {/* Delete */}
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </AlertDialogTrigger>

              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete this job post?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. The job post will be
                    permanently removed.
                  </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => onDelete(job.id)}
                    className="bg-foreground text-background hover:bg-foreground/90"
                  >
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>

        {/* ===== Description ===== */}
        <div className="mt-3 text-sm text-muted-foreground line-clamp-3">
          {/* Tiptap HTML render */}
          <div
            className={cn(
              "prose prose-sm max-w-none",
              "prose-p:my-1 prose-ul:my-1 prose-li:my-0"
            )}
            dangerouslySetInnerHTML={{ __html: job.description }}
          />
        </div>

        {/* ===== Footer ===== */}
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          {job.tags && (
            <span className="flex items-center gap-1">
              <FileText className="w-3 h-3" />
              {job.tags}
            </span>
          )}

          {job.expireAt && (
            <span>
              Expires on {format(new Date(job.expireAt), "dd MMM yyyy")}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmployerJobCard;

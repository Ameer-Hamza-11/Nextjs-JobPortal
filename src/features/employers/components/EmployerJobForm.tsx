"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { jobsSchema, jobsSchemaType } from "../jobs/jobs.schema";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Briefcase,
  Globe,
  Loader,
  CalendarIcon,
  DollarSign,
  GraduationCap,
  FileText,
  User,
} from "lucide-react";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectContent,
} from "@/components/ui/select";
import {
  JOB_LEVEL,
  JOB_TYPE,
  MIN_EDUCATION,
  SALARY_CURRENCY,
  SALARY_PERIOD,
  WORK_TYPE,
} from "@/config/constant";
import Tiptap from "@/components/text-editor";
import {
  editEmployerJobAction,
  job,
  postEmployerJobAction,
} from "@/features/servers/jobs.action";
import { toast } from "sonner";

interface EmployerJobFormProps {
  initialData?: job;
  isEditMode?: boolean;
}

const EmployerJobForm = ({ initialData, isEditMode }: EmployerJobFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty, isSubmitting },
    control,
  } = useForm({
    resolver: zodResolver(jobsSchema),
    defaultValues: {
      title: initialData?.title ?? "",
      jobType: initialData?.jobType ?? undefined,
      workType: initialData?.workType ?? undefined,
      jobLevel: initialData?.jobLevel ?? undefined,
      location: initialData?.location ?? "",
      tags: initialData?.tags ?? "",
      minSalary: initialData?.minSalary ?? undefined,
      maxSalary: initialData?.maxSalary ?? undefined,
      salaryCurrency: initialData?.salaryCurrency ?? undefined,
      salaryPeriod: initialData?.salaryPeriod ?? undefined,
      minEducation: initialData?.minEducation ?? undefined,
      experience: initialData?.experience ?? "",
      description: initialData?.description ?? "",
      expireAt: initialData?.expireAt ? new Date(initialData.expireAt) : null,
    },
  });

  const isEdit = !!initialData;
  const handleFormSubmit = async (data: jobsSchemaType) => {
    if (isEdit) {
      const result = await editEmployerJobAction(initialData.id, data);
      result.status === "SUCCESS"
        ? toast.success(result.message)
        : toast.error(result.message);
    } else {
      const result = await postEmployerJobAction(data);
      result.status === "SUCCESS"
        ? toast.success(result.message)
        : toast.error(result.message);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-4 space-y-4">
      {/* ===== Heading ===== */}
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">
          {initialData ? "Edit Job" : "Post a Job"}
        </h1>
        <p className="text-sm text-muted-foreground">
          Fill in the details below to publish a job opening
        </p>
      </div>

      <form
        onSubmit={handleSubmit(handleFormSubmit)}
        className="border rounded-xl p-4 space-y-4"
      >
        {/* Job Title */}
        <div className="space-y-2">
          <Label>Job Title *</Label>
          <div className="relative">
            <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Frontend Developer"
              {...register("title")}
              className="pl-10"
            />
          </div>
          {errors.title && (
            <p className="text-sm text-destructive">{errors.title.message}</p>
          )}
        </div>

        {/* Job Meta */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { name: "jobType", label: "Job Type", data: JOB_TYPE },
            { name: "workType", label: "Work Type", data: WORK_TYPE },
            { name: "jobLevel", label: "Job Level", data: JOB_LEVEL },
          ].map(({ name, label, data }) => (
            <div key={name} className="space-y-2">
              <Label>{label} *</Label>
              <Controller
                name={name as any}
                control={control}
                render={({ field }) => (
                  <div className="relative">
                    <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground z-10" />
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger className="pl-10">
                        <SelectValue placeholder={`Select ${label}`} />
                      </SelectTrigger>
                      <SelectContent>
                        {data.map((item) => (
                          <SelectItem key={item} value={item}>
                            {item}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
              />
              {(errors as any)[name] && (
                <p className="text-sm text-destructive">
                  {(errors as any)[name]?.message}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Location + Tags */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {["location", "tags"].map((field) => (
            <div key={field} className="space-y-2">
              <Label>
                {field === "location" ? "Location" : "Tags"} (Optional)
              </Label>
              <div className="relative">
                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder={
                    field === "location" ? "Remote / Karachi" : "React, Next.js"
                  }
                  {...register(field as any)}
                  className="pl-10"
                />
              </div>
              {(errors as any)[field] && (
                <p className="text-sm text-destructive">
                  {(errors as any)[field]?.message}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Salary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {["minSalary", "maxSalary"].map((f) => (
            <div key={f} className="space-y-2">
              <Label>{f === "minSalary" ? "Min Salary" : "Max Salary"}</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="number"
                  placeholder="50000"
                  {...register(f as any, { valueAsNumber: true })}
                  className="pl-10"
                />
              </div>
              {(errors as any)[f] && (
                <p className="text-sm text-destructive">
                  {(errors as any)[f]?.message}
                </p>
              )}
            </div>
          ))}

          {/* Currency */}
          <div className="space-y-2">
            <Label>Currency *</Label>
            <Controller
              name="salaryCurrency"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Currency" />
                  </SelectTrigger>
                  <SelectContent>
                    {SALARY_CURRENCY.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.salaryCurrency && (
              <p className="text-sm text-destructive">
                {errors.salaryCurrency.message}
              </p>
            )}
          </div>

          {/* Period */}
          <div className="space-y-2">
            <Label>Salary Period *</Label>
            <Controller
              name="salaryPeriod"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Period" />
                  </SelectTrigger>
                  <SelectContent>
                    {SALARY_PERIOD.map((p) => (
                      <SelectItem key={p} value={p}>
                        {p}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.salaryPeriod && (
              <p className="text-sm text-destructive">
                {errors.salaryPeriod.message}
              </p>
            )}
          </div>
        </div>

        {/* Education + Expire */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Minimum Education</Label>
            <Controller
              name="minEducation"
              control={control}
              render={({ field }) => (
                <div className="relative">
                  <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground z-10" />
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="pl-10">
                      <SelectValue placeholder="Select Education" />
                    </SelectTrigger>
                    <SelectContent>
                      {MIN_EDUCATION.map((e) => (
                        <SelectItem key={e} value={e}>
                          {e}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            />
          </div>

          <div className="space-y-2">
            <Label>Expire Date</Label>
            <Controller
              name="expireAt"
              control={control}
              render={({ field }) => (
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {field.value ? format(field.value, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="p-0">
                    <Calendar
                      mode="single"
                      selected={field.value ?? undefined}
                      onSelect={field.onChange}
                    />
                  </PopoverContent>
                </Popover>
              )}
            />
          </div>
        </div>

        {/* Experience */}
        <div className="space-y-2">
          <Label>Experience Required</Label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="2+ years"
              {...register("experience")}
              className="pl-10"
            />
          </div>
          {errors.experience && (
            <p className="text-sm text-destructive">
              {errors.experience.message}
            </p>
          )}
        </div>

        {/* Description */}
        <Controller
          name="description"
          control={control}
          render={({ field, fieldState }) => (
            <div className="space-y-2">
              <Label>Company Description *</Label>
              <Tiptap content={field.value} onChange={field.onChange} />
              {fieldState.error && (
                <p className="text-sm text-destructive">
                  {fieldState.error.message}
                </p>
              )}
            </div>
          )}
        />

        {/* Submit */}
        <div className="flex items-center gap-4">
          <Button type="submit" disabled={isSubmitting || !isDirty}>
            {isSubmitting && <Loader className="w-4 h-4 mr-2 animate-spin" />}
            {!initialData && !isEditMode ? (
              <> {isSubmitting ? "Saving Changes..." : "Save Changes"}</>
            ) : (
              <> {isSubmitting ? "Updating Changes..." : "Update Changes"}</>
            )}
          </Button>
          {!isDirty && (
            <p className="text-sm text-muted-foreground">No changes to save</p>
          )}
        </div>
      </form>
    </div>
  );
};

export default EmployerJobForm;

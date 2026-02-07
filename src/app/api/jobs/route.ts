import { JOB_LEVEL_VALUES, JOB_TYPE_VALUES, parseEnum, WORK_TYPE_VALUES } from "@/config/constant";
import { getAllJobsAction, JobFilterParams } from "@/features/applicants/server/applicant.actions";
import { NextResponse } from "next/server";

export async function GET(req:Request) {
  const { searchParams } = new URL(req.url);

  const filters: JobFilterParams = {
    search: searchParams.get("search") ?? undefined,
    jobType: parseEnum(searchParams.get("jobType"), JOB_TYPE_VALUES),
    jobLevel: parseEnum(searchParams.get("jobLevel"), JOB_LEVEL_VALUES),
    workType: parseEnum(searchParams.get("workType"), WORK_TYPE_VALUES),
  };
  const res = await getAllJobsAction(filters);

  if (res.status === "ERROR") {
    return NextResponse.json(res, { status: 401 });
  }

  return NextResponse.json(res);
}
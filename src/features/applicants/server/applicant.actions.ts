"use server";

import { db } from "@/config/db";
import { employers, jobs, users } from "@/drizzle/schema";
import { getCurrentUser } from "@/features/auth/server/auth.queries";
import { and, desc, eq, gte, isNull, like, or, SQL } from "drizzle-orm";

/* ================= TYPES ================= */

export type JobType = {
  jobs: typeof jobs.$inferSelect;
  employers: typeof employers.$inferSelect;
  users: {
    id: number;
    avatarUrl: string | null;
  };
};
export type GetAllJobsActionResponse =
  | { status: "ERROR"; message: string }
  | { status: "SUCCESS"; data: JobType[] };

/* ================= ACTION ================= */

export type JobTypeEnum = typeof jobs.jobType.enumValues[number];
export type JobLevelEnum = typeof jobs.jobLevel.enumValues[number];
export type WorkTypeEnum = typeof jobs.workType.enumValues[number];


export interface JobFilterParams {
  search?: string;
  jobType?: JobTypeEnum;
  jobLevel?: JobLevelEnum;
  workType?: WorkTypeEnum;
}
export const getAllJobsAction = async (filters: JobFilterParams): Promise<GetAllJobsActionResponse> => {
  console.log("filter: ", filters);

  try {
    const user = await getCurrentUser();

    if (!user || user.role !== "applicant") {
      return { status: "ERROR", message: "Unauthorized" };
    }


    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const conditions: (SQL | undefined)[] = [
      isNull(jobs.deletedAt),
      or(isNull(jobs.expireAt), gte(jobs.expireAt, today))
    ]
    if (filters.jobType) {
      conditions.push(eq(jobs.jobType, filters.jobType));
    }
    
    if (filters.jobLevel) {
      conditions.push(eq(jobs.jobLevel, filters.jobLevel));
    }
    
    if (filters.workType) {
      conditions.push(eq(jobs.workType, filters.workType));
    }

    conditions.push(
      isNull(employers.deletedAt),
      eq(employers.isDeleted, false)
    );

    
    if (filters?.search) {
      const searchTerm = `%${filters.search}%`;

      conditions.push(
        or(
          like(jobs.title, searchTerm),
          like(employers.name, searchTerm),
          like(jobs.tags, searchTerm),
        )
      )

    }


    const allJobs = await db
      .select({
        jobs,
        employers,
        users: {
          id: users.id,
          avatarUrl: users.avatar_url,
        },
      })
      .from(jobs)
      .innerJoin(employers, eq(jobs.employerId, employers.id))
      .innerJoin(users, eq(employers.id, users.id))
      // .where(
      //   and(
      //     isNull(jobs.deletedAt),
      //     or(isNull(jobs.expireAt), gte(jobs.expireAt, today)),
      //     isNull(employers.deletedAt),
      //     eq(employers.isDeleted, false)
      //   )
      // );
      .where(and(...conditions))
      .orderBy(desc(jobs.createdAt))


    return { status: "SUCCESS", data: allJobs };
  } catch (error) {
    console.error(error);
    return {
      status: "ERROR",
      message: "Something went wrong, please try again",
    };
  }
};


export type GetDetailedJobsActionResponse =
  | { status: "ERROR"; message: string }
  | { status: "SUCCESS"; data: JobType };
export const getDetailedJobAction = async (jobId: number): Promise<GetDetailedJobsActionResponse> => {
  try {
    const user = await getCurrentUser();

    if (!user || user.role !== "applicant") {
      return { status: "ERROR", message: "Unauthorized" };
    }
    const [job] = await db
      .select({
        jobs,
        employers,
        users: {
          id: users.id,
          avatarUrl: users.avatar_url,
        },
      })
      .from(jobs)
      .innerJoin(employers, eq(jobs.employerId, employers.id))
      .innerJoin(users, eq(employers.id, users.id))
      .where(
        and(
          eq(jobs.id, jobId),
          isNull(jobs.deletedAt),
          isNull(employers.deletedAt),
          eq(employers.isDeleted, false)
        )
      )
    if (!job) {
      return {
        status: "ERROR",
        message: "Job Not Found",
      };
    }

    return { status: "SUCCESS", data: job };

  } catch (error) {
    console.error(error);
    return {
      status: "ERROR",
      message: "Something went wrong, please try again",
    };
  }

}
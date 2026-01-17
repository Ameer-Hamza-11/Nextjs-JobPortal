"use server"

import { db } from "@/config/db";
import { jobsSchema, jobsSchemaType } from "../employers/jobs/jobs.schema";
import { jobs } from "@/drizzle/schema";
import { toMySQLDateTime } from "@/config/constant";
import { getCurrentUser } from "../auth/server/auth.queries";
import { and, eq, InferSelectModel } from "drizzle-orm";

export const postEmployerJobAction = async (data: jobsSchemaType) => {
    try {
        const employer = await getCurrentUser();
        if (!employer || employer.role !== "employer") {
            return { status: "ERROR", message: "Unauthorized" };
        }

        const { data: validatedData, error } = jobsSchema.safeParse(data)
        if (error) return { status: 'ERROR', message: error.issues[0].message }
        const { title, jobType, jobLevel, workType, location, salaryCurrency, salaryPeriod, maxSalary, minSalary, minEducation, description, experience, tags, isFeatured, expireAt } = validatedData;


        await db.insert(jobs).values({
            title, jobType, jobLevel, workType, location, salaryCurrency, salaryPeriod, maxSalary, minSalary, minEducation, description, experience, tags, isFeatured: isFeatured ?? false, expireAt: expireAt ? toMySQLDateTime(expireAt) : null, employerId: employer?.id
        })

        return { status: 'SUCCESS', message: 'Job posted Successfully' };
    } catch (error) {
        console.log(error);

        return { status: 'ERROR', message: 'something went wrong, please try again' }

    }
}

export type job = InferSelectModel<typeof jobs> //? to get type of data directly from table (Drizzle Orm)
export type JobResponse =
    | { status: "SUCCESS", data: job[] }
    | { status: "ERROR", message: string }

export const getEmployerJobsAction = async (): Promise<JobResponse> => {
    try {
        const currentUser = await getCurrentUser()
        if (!currentUser || currentUser.role !== "employer") {
            return { status: "ERROR", message: "unauthorized" }
        }

        const allJobs = await db.select().from(jobs).where(eq(jobs.employerId, currentUser.id))


        return { status: "SUCCESS", data: allJobs }

    } catch (error) {
        return { status: "ERROR", message: "something went wrong, please try again" }
    }
}


export const deleteEmployerJobAction = async (jobId: number) => {
    try {
        const currentUser = await getCurrentUser()
        if (!currentUser || currentUser.role !== "employer") {
            return { status: "ERROR", message: "unauthorized" }
        }

        await db.delete(jobs).where(eq(jobs.id, jobId))

        return { status: 'SUCCESS', message: 'Job deleted successfully' }


    } catch (error) {
        return { status: "ERROR", message: "something went wrong, please try again" }

    }
}

export const getEmployerJobByIdAction = async (jobId: number) => {
    try {
        const currentUser = await getCurrentUser()
        if (!currentUser || currentUser.role !== "employer") {
            return { status: "ERROR", message: "unauthorized" }
        }

        const [job] = await db.select().from(jobs).where(and(eq(jobs.id, jobId), eq(jobs.employerId, currentUser.id))).limit(1)
        if (!job) {
            return { status: "ERROR", message: "Job not found" }
        }

        return { status: "SUCCESS", message: "Data Fetched Successfully", data: job }

    } catch (error) {
        return { status: "ERROR", message: "something went wrong, please try again", data: null }
    }
}


export const editEmployerJobAction = async (jobId: number, data: jobsSchemaType) => {
    try {
        const currentUser = await getCurrentUser()
        if (!currentUser || currentUser.role !== "employer") {
            return { status: "ERROR", message: "unauthorized" }
        }

        const { data: validatedData, error } = jobsSchema.safeParse(data)
        if (error) return { status: 'ERROR', message: error.issues[0].message }

        const { title, jobType, jobLevel, workType, location, salaryCurrency, salaryPeriod, maxSalary, minSalary, minEducation, description, experience, tags, isFeatured, expireAt } = validatedData;

        await db.update(jobs).set({
            title, jobType, jobLevel, workType, location, salaryCurrency, salaryPeriod, maxSalary, minSalary, minEducation, description, experience, tags, isFeatured: isFeatured ?? false, expireAt: expireAt ? toMySQLDateTime(expireAt) : null
        }).where(and(eq(jobs.id, jobId), eq(jobs.employerId, currentUser.id)))

        return { status: 'SUCCESS', message: 'Job updated Successfully' };

    } catch (error) {
        console.log(error);

        return { status: 'ERROR', message: 'something went wrong, please try again' }

    }
}
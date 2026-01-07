"use server"

import { db } from "@/config/db";
import { jobsSchema, jobsSchemaType } from "../employers/jobs/jobs.schema";
import { getCurrentEmployerProfile } from "./employer.queries";
import { jobs } from "@/drizzle/schema";
import { toMySQLDateTime } from "@/config/constant";

export const postEmployerJobAction = async (data: jobsSchemaType) => {
    try {
        const employer = await getCurrentEmployerProfile();
        if (!employer || employer.role !== "employer") {
            return { status: "ERROR", message: "Unauthorized" };
        }

        const { data: validatedData, error } = jobsSchema.safeParse(data)
        if (error) return { status: 'ERROR', message: error.issues[0].message }
        const { title, jobType, jobLevel, workType, location, salaryCurrency, salaryPeriod, maxSalary, minSalary, minEducation, description, experience, tags, isFeatured , expireAt } = validatedData;


       await db.insert(jobs).values({
            title, jobType, jobLevel, workType, location, salaryCurrency, salaryPeriod, maxSalary, minSalary, minEducation, description, experience, tags, isFeatured: isFeatured ?? false, expireAt: expireAt ? toMySQLDateTime(expireAt) : null, employerId: employer?.id
        })

        return { status: 'SUCCESS', message: 'Job posted Successfully' };
    } catch (error) {
        console.log(error);
        
        return { status: 'ERROR', message: 'something went wrong, please try again' }

    }
}
import { parseEnum } from '@/config/constant'
import { jobs } from '@/drizzle/schema'
import GetAllJobs from '@/features/applicants/components/GetAllJobs'
import JobFilter from '@/features/applicants/components/JobFilter'
import { JobFilterParams } from '@/features/applicants/server/applicant.actions'
import React from 'react'

interface PageProps{
  searchParams: Promise<{[key:string]: string | string[] | undefined}>
}


const Page = async ({searchParams}: PageProps) => {
  const resolvedParams = await searchParams;

  console.log("resolved Params:", resolvedParams);

  const filters: JobFilterParams = {
    search:
      typeof resolvedParams.search === "string"
        ? resolvedParams.search
        : undefined,
  
    jobType: parseEnum(
      resolvedParams.jobType,
      jobs.jobType.enumValues
    ),
  
    jobLevel: parseEnum(
      resolvedParams.jobLevel,
      jobs.jobLevel.enumValues
    ),
  
    workType: parseEnum(
      resolvedParams.workType,
      jobs.workType.enumValues
    ),
  };
  
  
  return (
    <div>
      
     <GetAllJobs filters={filters}/>
    </div>
  )
}

export default Page

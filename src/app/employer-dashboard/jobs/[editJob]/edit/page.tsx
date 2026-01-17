
import EmployerJobForm from "@/features/employers/components/EmployerJobForm";
import { getEmployerJobByIdAction } from "@/features/servers/jobs.action";
import { redirect } from "next/navigation";
import React from "react";

interface EditJobPageProps {
  params: {
    editJob: string;
  };
}

const page = async ({params}:EditJobPageProps ) => {
    const jobId = Number(params.editJob)
    if (Number.isNaN(jobId)) {
      redirect("/employer-dashboard/jobs")
    }


    const {status, data} = await getEmployerJobByIdAction(jobId)
    console.log({status, data});
    

    if (status === "ERROR" || !data) {
     redirect("/employer-dashboard/jobs")
    }


  return (
    <main className="flex flex-col gap-4">
      {/* <h1 className="text-2xl font-bold">edit Job</h1>
      <p>Editing Job ID is: {jobId} </p> */}
      <EmployerJobForm initialData={data} isEditMode={true} />
    </main>
  );
};

export default page;

import EditEmployerJob from "@/features/employers/components/EditEmployerJob";
import React from "react";

interface EditJobPageProps {
  params: {
    editJob: string;
  };
}

const page = ({params}:EditJobPageProps ) => {
    const jobId = Number(params.editJob)
    if (Number.isNaN(jobId)) {
       throw new Error("Invalid Job ID");
       
    }
  return (
    <main className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">edit Job</h1>
      <p>Editing Job ID is: {jobId} </p>
      <EditEmployerJob />
    </main>
  );
};

export default page;

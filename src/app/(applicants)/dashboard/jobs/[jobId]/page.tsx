import GetDetailedJob from "@/features/applicants/components/GetDetailedJob";
import React from "react";

const page = async ({ params }: { params: { jobId: string } }) => {
  const { jobId } = await params;


  return (
    <div>
      <GetDetailedJob jobId={jobId} />
    </div>
  );
};

export default page;

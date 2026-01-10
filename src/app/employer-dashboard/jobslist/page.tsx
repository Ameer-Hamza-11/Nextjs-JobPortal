import EmployerJobList from "@/features/employers/components/EmployerJobList";

const page = () => {


  


  return (
    <main className="max-w-6xl mx-auto px-4 py-6 space-y-4">
      <h1 className="text-2xl font-semibold">My Job Posts</h1>
      <EmployerJobList />
    </main>
  );
};

export default page;

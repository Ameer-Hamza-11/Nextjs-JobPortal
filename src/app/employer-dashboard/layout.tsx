

import { SidebarProvider } from "@/components/ui/sidebar";
import { getCurrentUser } from "@/features/auth/server/auth.queries";
// import EmployerNavbar from "@/features/employers/components/EmployerNavbar";
import EmployerSidebar from "@/features/employers/components/EmployerSidebar";
import { notFound, redirect } from "next/navigation";

export default async function EmployerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
const user = await getCurrentUser();

if (!user) redirect("/login");
if (user.role !== "employer") notFound()

  return (
    <div className="flex flex-col min-h-screen bg-background space-y-4">
          {/* <EmployerNavbar /> */}

      <SidebarProvider>
        <EmployerSidebar />
        <main className="container mx-auto mt-5 ml-70 mr-5 flex flex-col space-y-6 ">
          {children}
        </main>
      </SidebarProvider>
    </div>
  );
}

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../../globals.css";
import { Toaster } from "@/components/ui/sonner";
import { getCurrentUser } from "@/features/auth/server/auth.queries";
import { notFound, redirect } from "next/navigation";
import ApplicantSidebar from "@/features/applicants/components/ApplicantSidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Welcome to Job Portal",
  description: "developed by Ameer Hamza as an personal project", 
};

export default async function ApplicantLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const user = await getCurrentUser()
  if(!user){
    redirect("/login")
  }
  if(user.role !==  "applicant"){
    return notFound()
  }

  return (

      <div className="flex min-h-screen bg-background">
        <ApplicantSidebar/>
          <main className="container mx-auto mt-5 ml-70 mr-5">{children}</main>
          <Toaster richColors position="top-right"/>
      </div>
 
  );
}

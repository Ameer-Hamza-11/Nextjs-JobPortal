import { getCurrentUser } from "../auth/server/auth.queries";
import { db } from "@/config/db";
import { employers } from "@/drizzle/schema";
import { eq } from "drizzle-orm";

export const getCurrentEmployerProfile = async () => {
  const currentEmployer = await getCurrentUser();
  console.log("userdata", currentEmployer);

  if (!currentEmployer) {
    return null;
  }
  if (currentEmployer.role !== "employer") {
    return null;
  }
  const [employer] = await db
    .select()
    .from(employers)
    .where(eq(employers.id, currentEmployer.id));
  console.log("employer profile data:", employer);

  const isProfileCompleted =
    employer.name &&
    employer.description &&
    currentEmployer.avatarUrl &&
    employer.organizationType &&
    employer.yearOfEstablishment;

  return { ...currentEmployer, employerProfile: employer, isProfileCompleted };
};

import React from "react";
import EmployerSettingsForm from "@/features/employers/components/EmployerSettingForm";
import { getCurrentEmployerProfile } from "@/features/servers/employer.queries";
import { redirect } from "next/navigation";
import {
  employerProfileData,
  organizationTypeOptions,
  teamSizeOptions,
} from "@/features/employers/employer.schema";
const Page = async () => {
  const currentEmployer = await getCurrentEmployerProfile();
  if (!currentEmployer) return redirect("/login");
  console.log("current employer: ", currentEmployer.employerProfile);

  function safeEnumOptions<T extends readonly string[]>(
    value: string | null | undefined,
    options: T
  ) {
    return options.includes(value as any) ? (value as T[number]) : undefined;
  }

  return (
    <>
      <EmployerSettingsForm
        initialData={
          {
            name: currentEmployer.employerProfile.name || "",
            description: currentEmployer.employerProfile.description || "",
            organizationType: safeEnumOptions(
              currentEmployer.employerProfile.organizationType,
              organizationTypeOptions
            ),
            teamSize: safeEnumOptions(
              currentEmployer.employerProfile.teamSize,
              teamSizeOptions
            ),
            location: currentEmployer.employerProfile.location || "",
            websiteUrl: currentEmployer.employerProfile.websiteUrl || "",
            yearOfEstablishment:
              currentEmployer.employerProfile.yearOfEstablishment?.toString(),
            avatarUrl: currentEmployer.avatarUrl,
            bannerImageUrl: currentEmployer.employerProfile.bannerImageUrl,
          } as employerProfileData
        }
      />
    </>
  );
};

export default Page;

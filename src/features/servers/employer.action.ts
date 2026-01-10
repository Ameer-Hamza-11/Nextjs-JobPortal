'use server'

import { db } from "@/config/db";
import { getCurrentUser } from "../auth/server/auth.queries";
import { employers, users } from "@/drizzle/schema";
import { eq } from "drizzle-orm";
import { employerProfileData } from "../employers/employer.schema";


// const organizationTypeOptions = ["Development", "Business", "Design"] as const;
// type OrganizationType = (typeof organizationTypeOptions)[number];

// const teamSizeOptions = ["1-5", "6-20", "21-50", "50-100", "100+"] as const;
// type TeamSize = (typeof teamSizeOptions)[number];

// interface FormData {
//     name: string;
//     description: string;
//     yearOfEstablishment: string;
//     location: string;
//     websiteUrl: string;
//     organizationType: OrganizationType;
//     teamSize: TeamSize;
// }

export const updateEmployerProfileAction = async (data: employerProfileData) => {
    try {
        const currentUser = await getCurrentUser()

        if (!currentUser || currentUser.role !== 'employer') {
            return { status: 'ERROR', message: 'Unathorized' }
        }

        const {
            name,
            description,
            yearOfEstablishment,
            location,
            websiteUrl,
            organizationType,
            teamSize,
            avatarUrl,
            bannerImageUrl
        } = data;

        const updatedEmployer = await db.update(employers).set({
            name,
            description,
            yearOfEstablishment: yearOfEstablishment ? parseInt(yearOfEstablishment) : null,
            location,
            websiteUrl,
            organizationType,
            teamSize,
            bannerImageUrl
        }).where(eq(employers.id, currentUser.id))

        const updateImages = await db.update(users).set({ avatar_url: avatarUrl }).where(eq(users.id, currentUser.id))

        console.log('employer', updatedEmployer, updateImages);

        return { status: 'SUCCESS', message: 'Profile Updated Successfully' }

    } catch (error) {
        console.log(error);

        return { status: 'ERROR', message: 'something went wrong, please try again' }
    }
}



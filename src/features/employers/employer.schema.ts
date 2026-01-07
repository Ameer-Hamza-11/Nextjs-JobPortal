import { z } from 'zod'

export const organizationTypeOptions = [
    "Software Development",
    "Web Development",
    "Mobile App Development",
    "UI/UX Design",
    "Graphic Design",
    "Business Consulting",
    "Digital Marketing",
    "E-Commerce",
    "Data Analytics",
    "Artificial Intelligence",
    "Cyber Security",
    "Cloud Services",
    "Blockchain",
    "Human Resources",
    "Finance & Accounting",
    "Education & Training",
    "Health & Wellness",
    "Manufacturing",
    "Real Estate",
    "Logistics & Supply Chain",
    "Media & Entertainment",
    "Others"
] as const;

export const teamSizeOptions = ["1-5", "6-20", "21-50", "50-100", "100+"] as const;

export const employerProfileSchema = z.object({
    name: z
        .string()
        .trim()
        .min(3, 'Company name must be min 3 characters')
        .max(255, 'Company name must be max 255 characters'),

    description: z
        .string()
        .trim()
        .min(10, 'Description must be min 10 characters')
        .max(2000, 'Description must be max 2000 characters'),
    organizationType: z.enum(organizationTypeOptions, {
        error: 'please select a valid organization type'
    }),
    teamSize: z.enum(teamSizeOptions, {
        error: 'please select a valid team size option'
    }),

    yearOfEstablishment: z
        .string()
        .trim()
        .regex(/^\d{4}$/, "Year must be a 4-digit number")
        .refine(
            (year) => {
                const yearNum = parseInt(year)
                const currentYear = new Date().getFullYear()
                return yearNum >= 1800 && yearNum <= currentYear
            }
        ),

    websiteUrl: z.
        url('please enter a valid URL (e.g. https://example.com)')
        .trim()
        .max(500, 'Website URL must be max 500 characters')
        .optional()
        .or(z.literal("")),

    location: z.
        string()
        .trim()
        .min(2, 'location must be min 2 characters')
        .max(255, 'location  must be max 255 characters').optional().or(z.literal(""))
        .optional()
        .or(z.literal("")),
    avatarUrl: z.string().optional().or(z.literal("")),
    bannerImageUrl: z.string().optional().or(z.literal("")),

})



export type employerProfileData = z.infer<typeof employerProfileSchema>;
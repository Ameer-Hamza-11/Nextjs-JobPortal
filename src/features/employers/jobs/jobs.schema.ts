import { JOB_LEVEL, JOB_TYPE, MIN_EDUCATION, SALARY_CURRENCY, SALARY_PERIOD, WORK_TYPE } from "@/config/constant";
import { z } from "zod";





export const jobsSchema = z.object({
    title: z.string().trim().min(3, "title must be min 3 characters").max(255, "title must be min 255 characters"),
    description: z.string().trim().min(50, "description must be min 50 characters").max(5000, "description must be min 5000 characters"),
    tags: z.string().trim().max(500, 'tags must be max 500 characters').optional().or(z.literal("")),
 
    minSalary: z.number().nullable().optional(),
    maxSalary: z.number().nullable().optional(),
    salaryCurrency: z.enum(SALARY_CURRENCY, { error: 'please select a valid salary currency option' }),
    salaryPeriod: z.enum(SALARY_PERIOD, { error: 'please select a valid salary period option' }),
    location: z
        .string()
        .trim()
        .min(2, "location must be min 2 characters")
        .max(255, "location must be max 255 characters")
        .optional()
        .or(z.literal("")),
    jobType: z.enum(JOB_TYPE, { error: "please select a valid job type option" }),
    workType: z.enum(WORK_TYPE, { error: "please select a valid work type option" }),
    jobLevel: z.enum(JOB_LEVEL, { error: "please select a valid job level option" }),
    experience: z.string()
        .trim()
        .min(10, "experience must be min 10 characters")
        .max(2000),
    minEducation: z.enum(MIN_EDUCATION, { error: "please select a valid min education option" }),
    isFeatured: z.boolean().default(false),
    expireAt: z
    .date()
    .nullable()
    .optional()
    .refine((date) => {
      if (!date) return true;
  
      const today = new Date();
      today.setHours(0, 0, 0, 0);
  
      return date >= today;
    }, {
      message: "expiry date must be today or in the future",
    }),

}).refine(data => {
    if (data.minSalary && data.maxSalary) {
        return data.minSalary <= data.maxSalary
    }
    return true
}, {
    error: "maximum salary must be greater than or equal to minimum salary",
    path: ["maxSalary"]
}).refine((data) => {
    const hasSalaryInfo = data.minSalary ||
        data.maxSalary ||
        data.salaryCurrency ||
        data.salaryPeriod;

    if (hasSalaryInfo) {
        return data.salaryCurrency && data.salaryPeriod
    }
    return true
}, {
    error: "currency & period are required when salary is specified",
    path: ["salaryCurrency"]
}
)

export type jobsSchemaType = z.infer<typeof jobsSchema>
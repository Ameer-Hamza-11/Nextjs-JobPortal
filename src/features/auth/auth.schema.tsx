import z from "zod";

export const registerUserSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "name must be atleast 2 characters long")
    .max(255, "name must be atmost 255 characters long"),
  userName: z
    .string()
    .trim()
    .min(3, "username must be atleast 3 characters long")
    .max(255, "username must be atmost 255 characters long")
    .regex(
      /^[a-zA-Z0-9_]+$/,
      "username can only contain letters, numbers, and underscores"
    ),
  email: z
    .email("Invalid email address")
    .max(255, "email must be atmost 255 characters long"),
  password: z
    .string()
    .min(8, "password must be atleast 8 characters long")
    .max(255, "password must be atmost 255 characters long")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      "password must contain at least one uppercase letter, one lowercase letter, and one number"
    ),
  role: z
    .enum(["applicant", "employer"], {
      error: "role must be either applicant or employer",
    })
    .default("applicant"),
});

export type registerUserData = z.infer<typeof registerUserSchema>;

export const registerUserWithConfirmSchema = registerUserSchema
  .extend({
    confirmPassword: z
      .string()
      .min(8, "confirm password must be atleast 8 characters long")
      .max(255, "confirm password must be atmost 255 characters long"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "passwords do not match",
    path: ["confirmPassword"],
  });

export type registerUserWithConfirmData = z.infer<
  typeof registerUserWithConfirmSchema
>;








//? for login
export const loginUserSchema = z.object({
  email: z
    .email("Invalid email address")
    .max(255, "email must be atmost 255 characters long"),
  password: z
    .string()
    .min(8, "password must be atleast 8 characters long")
    .max(255, "password must be atmost 255 characters long")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      "password must contain at least one uppercase letter, one lowercase letter, and one number"
    ),
});

export type loginUserData = z.infer<typeof loginUserSchema>;

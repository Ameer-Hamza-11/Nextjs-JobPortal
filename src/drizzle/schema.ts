import { JOB_LEVEL, JOB_TYPE, MIN_EDUCATION, SALARY_CURRENCY, SALARY_PERIOD, WORK_TYPE } from "@/config/constant";
import { relations } from "drizzle-orm";
import { boolean, datetime, int, mysqlEnum, mysqlTable, text, timestamp, varchar, year } from "drizzle-orm/mysql-core";

export const users = mysqlTable('users', {
    id: int('id').autoincrement().primaryKey(),
    name: varchar('name', { length: 255 }).notNull(),
    userName: varchar('username', { length: 255 }).notNull().unique(),
    email: varchar('email', { length: 255 }).notNull().unique(),
    password: varchar('password', { length: 255 }).notNull(),
    phoneNumber: varchar('phone_number', { length: 255 }),
    role: mysqlEnum('role', ['admin', 'applicant', 'employer']).default('applicant').notNull(),
    avatar_url: text('avatar_url'),
    deletedAt: timestamp('deleted_at', { mode: 'date' }),
    createdAt: timestamp('created_at', { mode: 'date' }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { mode: 'date' }).defaultNow().onUpdateNow().notNull(),
    isDeleted: boolean('is_deleted').default(false).notNull()
})


export const sessions = mysqlTable('sessions', {
    id: varchar('id', { length: 255 }).primaryKey(),
    userId: int('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    userAgent: text('user_agent').notNull(),
    ip: varchar('ip', { length: 45 }).notNull(),
    isValid: boolean('is_valid').notNull().default(true),
    expire_at: timestamp('expire_at').notNull(),
    deletedAt: timestamp('deleted_at', { mode: 'date' }),
    createdAt: timestamp('created_at', { mode: 'date' }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { mode: 'date' }).defaultNow().onUpdateNow().notNull(),

})

export const employers = mysqlTable("employers", {
    id: int("id")
        .primaryKey()
        .references(() => users.id, { onDelete: "cascade" }),

    name: varchar("name", { length: 255 }),
    description: text("description"),
    bannerImageUrl: text("banner_image_url"),
    organizationType: varchar("organization_type", { length: 100 }),
    teamSize: varchar("team_size", { length: 50 }),
    yearOfEstablishment: year("year_of_establishment"),
    websiteUrl: varchar("website_url", { length: 255 }),
    location: varchar("location", { length: 255 }),
    isDeleted: boolean('is_deleted').default(false).notNull(),
    deletedAt: timestamp("deleted_at", { mode: "string" }),
    createdAt: timestamp("created_at", { mode: "string" }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { mode: "string" }).defaultNow().notNull(),
});

export const applicants = mysqlTable("applicants", {
    id: int("id")
        .primaryKey()
        .references(() => users.id, { onDelete: "cascade" }),

    biography: text("biography"),
    dateOfBirth: datetime("date_of_birth"),
    nationality: varchar("nationality", { length: 100 }),

    maritalStatus: mysqlEnum("marital_status", ["single", "married", "divorced"]),

    gender: mysqlEnum("gender", ["male", "female", "other"]),

    education: mysqlEnum("education", [
        "none",
        "high school",
        "undergraduate",
        "masters",
        "phd",
    ]),

    experience: text("experience"),
    websiteUrl: varchar("website_url", { length: 255 }),
    location: varchar("location", { length: 255 }),
    isDeleted: boolean('is_deleted').default(false).notNull(),
    deletedAt: timestamp("deleted_at", { mode: "string" }),
    createdAt: timestamp("created_at", { mode: "string" }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { mode: "string" }).defaultNow().notNull(),
});


export const jobs = mysqlTable("jobs", {
    id: int("id").autoincrement().primaryKey(),
    title: varchar("title", { length: 255 }).notNull(),
    employerId: int("employer_id").notNull().references(() => employers.id, { onDelete: "cascade" }),
    description: text("description").notNull(),
    tags: text("tags"),
    minSalary: int("min_salary"),
    maxSalary: int("max_salary"),
    salaryCurrency: mysqlEnum("salary_currency", SALARY_CURRENCY),
    salaryPeriod: mysqlEnum("salary_period", SALARY_PERIOD),
    location: varchar("location", { length: 255 }),
    jobType: mysqlEnum("job_type", JOB_TYPE),
    workType: mysqlEnum("work_type", WORK_TYPE),
    jobLevel: mysqlEnum("job_level", JOB_LEVEL),
    experience: text("experience"),
    minEducation: mysqlEnum("min_education", MIN_EDUCATION),
    isFeatured: boolean("is_featured").default(false).notNull(),
    deletedAt: timestamp("deleted_at", { mode: "string" }),
    expireAt: timestamp("expire_at", { mode: "string" }),
    createdAt: timestamp("created_at", { mode: "string" }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { mode: "string" }).defaultNow().notNull(),
})



//! Defining Relations
export const userRelations = relations(users, ({ many, one }) => ({
    employer: one(employers, {
        relationName: "user_to_employer",
        references: [employers.id],
        fields: [users.id],
    }),
    applicant: one(applicants, {
        relationName: 'user_to_applicant',
        references: [applicants.id],
        fields: [users.id],
    }),
    sessions: many(sessions),
}))



export const sessionsRelations = relations(sessions, ({ one }) => ({
    user: one(users, {
        fields: [sessions.userId],
        references: [users.id]
    })
}))

export const jobsRelations = relations(jobs, ({ one, many }) => ({
    employer: one(employers, {
        fields: [jobs.employerId],
        references: [employers.id]
    })


}))
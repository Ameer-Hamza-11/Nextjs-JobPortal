"use server";

import { db } from "@/config/db";
import { applicants, employers, users } from "@/drizzle/schema";
import { eq, or } from "drizzle-orm";
import argon from "argon2";
import {
  loginUserData,
  loginUserSchema,
  registerUserData,
  registerUserSchema,
} from "../auth.schema";
import {
  createSessionAndSetCookies,
  invalidateSession,
} from "./use-cases/sessions";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import crypto from "crypto";


export const registerAction = async (data: registerUserData) => {
  try {

    const { data: validatedData, error } = registerUserSchema.safeParse(data);
    if (error) return { status: "ERROR", message: error.issues[0].message };
    const { name, userName, email, role, password } = validatedData;

    const [isUserExist] = await db
      .select()
      .from(users)
      .where(or(eq(users.email, email), eq(users.userName, userName)));

    if (isUserExist) {
      if (isUserExist.email === email)
        return {
          status: "ERROR",
          message: "Email Already Registered! Please Use Another Email",
        };
      else
        return {
          status: "ERROR",
          message: "Username Already Taken! Please Choose Another Username",
        };
    }

    const hashedPassword = await argon.hash(password);
    await db.transaction(async (tx) => {
      const [user] = await tx
        .insert(users)
        .values({ name, userName, email, role, password: hashedPassword });

      if (role === "applicant") {
        await tx.insert(applicants).values({ id: user.insertId });
      } else {
        await tx.insert(employers).values({ id: user.insertId });
      }

      await createSessionAndSetCookies(user.insertId, tx);
    });
    return {
      status: "SUCCESS",
      message: "Registration Completed Successfully",
    };
  } catch (error) {
    console.error("Registration error:", error);
    return {
      status: "ERROR",
      message: "Unknown Error Occured! Please Try Again Later",
    };
  }
};

export const loginAction = async (data: loginUserData) => {
  try {
    const { data: validatedData, error } = loginUserSchema.safeParse(data);
    if (error) {
      return { status: "ERROR", message: error.issues[0].message };
    }
    const { email, password } = validatedData;

    const [isUserExist] = await db
      .select()
      .from(users)
      .where(eq(users.email, email));

    if (!isUserExist) {
      return {
        status: "ERROR",
        message: "Invalid Email or Password! Please Try Again",
      };
    }

    const isMatch = await argon.verify(isUserExist.password, password);
    if (!isMatch) {
      return {
        status: "ERROR",
        message: "Invalid Email or Password! Please Try Again",
      };
    }

    await createSessionAndSetCookies(isUserExist.id);

    return {
      status: "SUCCESS",
      message: "Login Successful",
      role: isUserExist.role,
    };
  } catch (error) {
    return {
      status: "ERROR",
      message: "Unknown Error Occured! Please Try Again Later",
    };
  }
};

export const handleLogoutAction = async () => {
  const cookieStore = await cookies();
  const sessions = cookieStore.get("session")?.value;
  if (!sessions) {
    return redirect("/login");
  }
  const hashedToken = crypto
    .createHash("sha-256")
    .update(sessions)
    .digest("hex");

  await invalidateSession(hashedToken);

  cookieStore.delete("session");

  return redirect("/login");
};

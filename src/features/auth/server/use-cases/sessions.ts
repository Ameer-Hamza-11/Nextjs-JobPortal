import { cookies, headers } from "next/headers";
import crypto from 'crypto';
import { getIpAddress } from "./location";
import { db } from "@/config/db";
import { sessions, users } from "@/drizzle/schema";
import { SESSION_LIFETIME, SESSION_REFRESH_TIME } from "@/config/constant";
import { eq } from "drizzle-orm";
// import { redirect } from "next/navigation";


export const generateSessionToken = () => {
    return crypto.randomBytes(32).toString('hex').normalize()
}


type CreateSessionType = {
    token: string;
    userId: number;
    userAgent: string;
    ip: string;
    tx?: DbClient;
}

const createUserSession = async ({ token, userId, userAgent, ip, tx = db }: CreateSessionType) => {
    const hashedToken = crypto.createHash('sha-256').update(token).digest('hex');



    const [session] = await tx.insert(sessions).values({
        id: hashedToken,
        userId,
        userAgent,
        ip,
        expire_at: new Date(Date.now() + SESSION_LIFETIME * 1000)
    })

    return session;
}

type DbClient = typeof db | Parameters<Parameters<typeof db.transaction>[0]>[0];

export const createSessionAndSetCookies = async (userId: number, tx: DbClient = db) => {
    const token = generateSessionToken();
    const ip = await getIpAddress()
    const headersList = await headers()

    await createUserSession({
        token,
        userId,
        userAgent: headersList.get('user-agent') || 'unknown',
        ip,
        tx,
    })


    const storeCookie = await cookies()
    storeCookie.set('session', token, {
        secure: true,
        httpOnly: true,
        maxAge: SESSION_LIFETIME
    })

}




export const validateSessionAndGetUser = async (session: string) => {
    const hashedToken = crypto.createHash('sha-256').update(session).digest('hex');
    const [user] = await db.select({
        id: users.id,
        session: {
            sessionId: sessions.id,
            expire_at: sessions.expire_at,
            userAgent: sessions.userAgent,
            ip: sessions.ip
        },
        name: users.name,
        email: users.email,
        userName: users.userName,
        role: users.role,
        avatarUrl: users.avatar_url,
        phoneNumber: users.phoneNumber,
        createdAt: users.createdAt,
        updatedAt: users.updatedAt,

    })
        .from(sessions)
        .where(eq(sessions.id, hashedToken))
        .innerJoin(users, eq(sessions.userId, users.id));

    if (!user) {
        return null
    }

    if (Date.now() >= user.session.expire_at.getTime()) {
        await invalidateSession(user.session.sessionId)
        return null

    }

    if (Date.now() >= user.session.expire_at.getTime() - SESSION_REFRESH_TIME * 1000) {
        await db.update(sessions).set({
            expire_at: new Date(Date.now() + SESSION_LIFETIME * 1000)
        }).where(eq(sessions.id, user.session.sessionId))
    }

    return user;
}

export const invalidateSession = async (id: string) => {
    await db.delete(sessions).where(eq(sessions.id, id))
}





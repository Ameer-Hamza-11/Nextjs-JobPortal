import { getDetailedJobAction } from "@/features/applicants/server/applicant.actions";
import { NextResponse } from "next/server";


type Params = {
    params: { id: string };
};
export async function GET(_: Request, { params }: Params) {
    const { id } = await params;
    const res = await getDetailedJobAction(Number(id))

    if (res.status === "ERROR") {
        return NextResponse.json(res, { status: 404 })
    }

    return NextResponse.json(res);
}
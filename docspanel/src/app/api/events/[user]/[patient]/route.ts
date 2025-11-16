
import { prisma } from "@/client";
import { NextResponse } from "next/server"

import { getServerSession } from "next-auth";
import { options } from "../../../auth/[...nextauth]/options";

import { Writers, callbacksType } from '../../route'


export async function GET(req: Request, { params }: { params: { user: string,patient:string } }) {

    const user = params.user

    // Create a TransformStream for writing the response as the tokens as generated
    const stream = new TransformStream();
    await Writers.filter(x => x.user === user)?.forEach(item => item.write(params.patient))

    return NextResponse.json({ msg: 'ok' })
}

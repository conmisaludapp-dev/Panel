
import { prisma } from "@/client";
import { NextResponse } from "next/server"

import { getServerSession } from "next-auth";
import { options } from "../../auth/[...nextauth]/options";

import { Writers, callbacksType } from '../route'

const patients = [
    'clnoi1tkv0000pe180dox8a3r',
    'clnth7xwt0000pe6ik22u2z47',
    'clnth92yz0000pe81um9295qc',
    'clnthadml0000pea25ac3axcn'
]



export async function GET(req: Request, { params }: { params: { user: string } }) {
    //const body = await req.json()
    //const session = await getServerSession(options)s
    //if (!session) {
    //    return NextResponse.json({ msg: 'No estas autenticado', status: 401 })
    //}
    const user = params.user

    // Create a TransformStream for writing the response as the tokens as generated
    const stream = new TransformStream();
    await Writers.filter(x => x.user === user)?.forEach(item => item.write(patients[Math.floor(Math.random() * patients.length)]))

    return NextResponse.json({ msg: 'ok' })
}

import { NextResponse } from "next/server";

import { prisma } from "@/client";

import { getServerSession } from "next-auth";
import { options } from "../auth/[...nextauth]/options";
import { cookies } from "next/headers";

export async function POST(req: Request) {
    const body = await req.json()
    const session = await getServerSession(options)
    const {observations } = body

    if (!session) {
        return NextResponse.json({ msg: 'No estas autenticado' }, { status: 401 })
    }
    if ( !observations) {
        return NextResponse.json({ msg: 'Faltan campos' }, { status: 400 })
    }
    const store = cookies()
    const appointment = store.get('attend')?.value || undefined

    const appointmentRecord = await prisma.appointment.update({
        where: { id: appointment },
        data: {
            comments: observations
        }
    })

    console.log(appointmentRecord)

    return NextResponse.json(appointmentRecord)

}
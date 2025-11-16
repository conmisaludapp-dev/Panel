/* Returns a list of patients */
import { NextResponse } from "next/server"

import { prisma } from "@/client"

import { getServerSession } from "next-auth"
import { options } from "../../auth/[...nextauth]/options"



export async function GET(req: Request, { params }: { params: { doctor: string } }) {
    const session = await getServerSession(options)

    if (!session) {
        return NextResponse.json({ msg: 'No estas autenticado' }, { status: 401 })
    }
    const result = await prisma.appointment.findMany({
        where: {
            doctorId: params?.doctor,
        },
        distinct: ['patientId'],
        include: {
            Patient: true,
        },
    });

    return NextResponse.json(result)
}
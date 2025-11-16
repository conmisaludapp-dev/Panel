/* Sets  a given user to the verified state*/
import { NextResponse } from "next/server"

import { prisma } from "@/client"

import { getServerSession } from "next-auth"
import { options } from "../auth/[...nextauth]/options"



export async function POST(req: Request) {
    const session = await getServerSession(options)
    const body = await req.json()

    if (!session) {
        return NextResponse.json({ msg: 'No estas autenticado' }, { status: 401 })
    }
    const { id, value } = body

    const result = await prisma.doctor.update(
        {
            where: { id: id },
            data: {
                verified: value,
            }
        }
    )

    return NextResponse.json(result)
}
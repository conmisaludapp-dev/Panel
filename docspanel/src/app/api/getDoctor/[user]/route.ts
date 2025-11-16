import { NextResponse } from "next/server"

import { prisma } from "@/client"

import { getServerSession } from "next-auth"
import { options } from "../../auth/[...nextauth]/options"



export async function GET(req: Request,   { params }: { params: { user: string } }) {
    const session = await getServerSession(options)

    if (!session) {
        return NextResponse.json({ msg: 'No estas autenticado'}, {status: 401 })
    }

    const doctor = await prisma.user.findUnique({
        where: {
            id: session?.user?.id
        },
        include: {
            doctor: true
        }
    })

     
    
    return NextResponse.json(doctor)
}
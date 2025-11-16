import { NextResponse } from "next/server"

import { prisma } from "@/client"

import { getServerSession } from "next-auth"
import { options } from "../../auth/[...nextauth]/options"




export async function GET(req: Request, { params }: { params: { id: string } }) {
    const session = await getServerSession(options)

    if (!session) {
        return NextResponse.json({ msg: 'No estas autenticado' }, { status: 401 })
    }

    const record = await prisma.record.findFirst({
        where: {
            OR: [
                { prescription: { id: { equals: params.id } } },
                { morbidantecedent: { id: { equals: params.id } } },
                { allergy: { id: { equals: params.id } } },
                { exam: { id: { equals: params.id } } },
                { surgery: { id: { equals: params.id } } },
                { vaccine: { id: { equals: params.id } } }
            ]
            },
        include: {
            appointment: {
                include: {
                    Patient: true,
                    doctor: true,
                    review:true,
                }
            },
            morbidantecedent: true,
            allergy: true,
            prescription: {
                include: {
                    drugs:true
                }
            },
            surgery: true,
            exam: {
                include: {
                    pictures:true
                }
            },
            vaccine: true
           }
        
    })



    return NextResponse.json(record)
}
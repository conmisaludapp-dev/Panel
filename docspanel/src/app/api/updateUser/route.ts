import { NextResponse } from "next/server"

import { prisma } from "@/client"

import { getServerSession } from "next-auth"
import { options } from "../auth/[...nextauth]/options"
import { cookies } from "next/headers"

interface User {
    id: string;
    name: string;
    role: string;
    rut: string;
    email: string;
    cellphone: string;
    pin: string;
    doctor?: {
        verified: boolean;
    };
}

function assert(value: any) {
    return value != null ? value : undefined
}

export async function POST(req: Request) {
    const body = await req.json()
    const session = await getServerSession(options)
    const { id, name, role, rut, email, cellphone, pin, doctor,password } = body

    if (!session) {
        return NextResponse.json({ msg: 'No estas autenticado' }, { status: 401 })
    }
       
     const user = await prisma.user.findUnique({
        where: {
            id: id?id:session?.user?.id
        },
        include: {
            doctor: true
        }
    })

    const result = await prisma.user.update({
        where: {
            id: user?.id,
        },
        data: {
            name:assert(name),
            role: assert(role),
            rut: assert(rut),
            email: assert(email),
            cellphone: assert(cellphone),
            password: assert(password),
            pin:assert(pin)

        }
    })

    if (!doctor) 
     return NextResponse.json({ msg: 'Actualizado' }, { status: 200 })
    console.log(user?.doctor?.id +' '+doctor?.verified)
    const doctorF = await prisma.doctor.update({

        where: {
            id: user?.doctor?.id,
        },
        data: {
            verified: doctor?.verified 
        }
    })

    return NextResponse.json({ msg: 'Actualizado' }, { status: 200 })
    
}
import { NextResponse, NextRequest } from "next/server"
import { prisma } from "@/client"


export async function POST(req: Request) {
    const body = await req.json()
    const { id, name, rut, birthdate, gender ,cellphone, pin, patient, password } = body 
    const patientF = await prisma.user.findUnique({
        where: {
            id: id
        },
        include: {
            patient: true
        }
    })
    const result = await prisma.user.update({
        where: { id: id },
        data: {
            name: name,
            rut: rut,
            cellphone: cellphone,
            gender: gender,
            birthdate: birthdate,
            patient: {
                update: {
                    bloodType: patient?.bloodtype,
                    address:patient?.address
                }
            }
        }
    })

    return NextResponse.json(result)
}

export async function OPTIONS(req: NextRequest) {
    const corsHeaders = {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
    };
    return NextResponse.json({}, { headers: corsHeaders });
}
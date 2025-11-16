import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/client";

export async function OPTIONS(req: NextRequest) {
    const corsHeaders = {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
    };
    return NextResponse.json({}, { headers: corsHeaders });
}


export async function POST(req: Request) {
    const body = await req.json()

    const { email, password, name, bday, rut } = body


    if (!email || !password || !name || !bday || !rut) {
        return NextResponse.json({ msg: 'Faltan campos' }, { status: 400 });
    }

    const patientF = await prisma.user.findUnique({
        where: {
            email: email
        },
        include: {
            patient: true
        }
    });
    if (patientF) {
        return NextResponse.json({ msg: 'El Email ya se encuentra registrado' }, { status: 400 });
    }

    const User = await prisma.user.create({
        data: {
            email: email,
            password: password,
            name: name,
            birthdate: bday,
            rut: rut,
            patient: {
                create: {
                    bloodType: 'No configurado',
                    address: 'No configurado',
                }
            }
        }
    })

    if (!User) {
        return NextResponse.json({ msg: 'No se pudo registrar al cliente' }, { status: 400 });
    }



    return NextResponse.json(User)
}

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
    const { surgery, motive, doneOn, responsible, results, observations,patient } = body

    if (!surgery || !results || !motive || !doneOn || !patient ) {
        return NextResponse.json({ msg: 'Faltan campos'}, {status: 400 })
    }

     const patientF =await prisma.user.findUnique({
        where: {
            id: patient
        },
        include: {
            patient: true
        }
    })
    const newSurgeryRecord = await prisma.record.create({
        data: {
            patientId: patientF?.patient?.id,
            doctor: null,
            observations,
            surgery: {
                create: {
                    surgery,
                    motive,
                    doneOn: new Date(doneOn).toISOString() || '',
                    results,
                }
            }
        }
    })
  
    return NextResponse.json(newSurgeryRecord)
}
import { NextResponse,NextRequest } from "next/server";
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

    const { diagnose, diagnoseDate, status, observations, patient } = body

    if (!diagnose || !diagnoseDate || !status || !patient) {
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

    const newMorbidRecord = await prisma.record.create({
        data: {
            patientId: patientF?.patient?.id,
            doctor: null,
            observations: observations,
            morbidantecedent: {
                create: {
                    diagnose,
                    status,
                    diagnoseDate: new Date(diagnoseDate).toISOString()
                }
            }
        }
    })

    return NextResponse.json(newMorbidRecord)
}
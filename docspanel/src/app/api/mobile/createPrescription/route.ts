import { NextResponse, NextRequest } from "next/server";

import { prisma } from "@/client";


export async function POST(req: Request) {
    const body = await req.json()
    const { listDrugs, patient, observations } = body

     const patientF =await prisma.user.findUnique({
        where: {
            id: patient
        },
        include: {
            patient: true
        }
    })
    const newRecord = await prisma.record.create({
        data: {
            patientId: patientF?.patient?.id,
            doctor: null,
            observations:observations,
            prescription: {
                create:
                {
                    drugs: {
                        createMany: { data: listDrugs }
                    }
                }
            }
        }
    })



    return NextResponse.json(newRecord)
}
export async function OPTIONS(req: NextRequest) {
    const corsHeaders = {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
    };
    return NextResponse.json({}, { headers: corsHeaders });
}
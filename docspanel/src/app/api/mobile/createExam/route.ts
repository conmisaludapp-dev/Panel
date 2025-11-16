import { NextResponse, NextRequest } from "next/server"
import { prisma } from "@/client"

 
export async function POST(req: Request) {
    const body = await req.json()

    const { exam, results, doctorF, observations,patient } = body.data

    const listPics=body.pics

    if (!exam || !results|| !patient) {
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
    const newExamRecord = await prisma.record.create({
        data: {
            patientId: patientF?.patient?.id,
            doctor: null,
            observations: observations ? observations.toString() : null,
            exam: {
                create: {
                    exam: exam.toString(),
                    results: results.toString(),
                    pictures:{
                        createMany:{
                            data:listPics
                        }
                    }
                }
            }
        }
    })

    return NextResponse.json(newExamRecord)
}

export async function OPTIONS(req: NextRequest) {
    const corsHeaders = {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
    };
    return NextResponse.json({}, { headers: corsHeaders });
}
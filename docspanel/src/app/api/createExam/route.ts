import { NextResponse } from "next/server"

import { writeFile } from "fs/promises"

import { prisma } from "@/client"

import { getServerSession } from "next-auth"
import { options } from "../auth/[...nextauth]/options"
import { cookies } from 'next/headers'
//@ts-ignore
import { v4 as uuidv4 } from 'uuid';
export async function POST(req: Request) {
    const body = await req.json()

    const session = await getServerSession(options)

    const { exam, results, doctorF, observations,patient,recordId } = body.data

    const listPics=body.pics

    if (!session) {
        return NextResponse.json({ msg: 'No estas autenticado'},{ status: 401 })
    }

    if (!exam || !results|| !patient) {
        return NextResponse.json({ msg: 'Faltan campos'}, {status: 400 })
    }

    

    const doctor = await prisma.user.findUnique({
        where: {
            id: session?.user?.id
        },
        include: {
            doctor: true
        }
    })

     const patientF =await prisma.user.findUnique({
        where: {
            id: patient
        },
        include: {
            patient: true
        }
    })
    const store = cookies()
    const appointment = store.get('attend')?.value || null
    const id = recordId || uuidv4()

    const newExamRecord = await prisma.record.upsert({
        where:{id:id},
        update: {
            patientId: patientF?.patient?.id,
            doctor: doctor?.name,
            observations: observations ? observations.toString() : null,
            appointmentId: appointment,
            exam: {
                update: {
                    exam: exam.toString(),
                    results: results.toString(),
                    pictures: {
                        createMany: {
                            data: listPics
                        }
                    }
                }
            }
        },
        create: {
            patientId: patientF?.patient?.id,
            doctor: doctor?.name,
            observations: observations ? observations.toString() : null,
            appointmentId: appointment,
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
import { NextResponse } from "next/server"

import { prisma } from "@/client"

import { getServerSession } from "next-auth"
import { options } from "../auth/[...nextauth]/options"
import { cookies } from "next/headers"
//@ts-ignore
import { v4 as uuidv4 } from 'uuid';


export async function POST(req: Request) {
    const body = await req.json()

    const session = await getServerSession(options)

    const { surgery, motive, doneOn, responsible, results, observations,patient,recordId } = body

    if (!session) {
        return NextResponse.json({ msg: 'No estas autenticado', status: 401 })
    }

    if (!surgery || !results || !motive || !doneOn || !patient ) {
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
    const newSurgeryRecord = await prisma.record.upsert({
        where: { id: id },
        update: {
            patientId: patientF?.patient?.id,
            doctor: responsible || doctor?.name,
            appointmentId: appointment,
            observations,
            surgery: {
                update: {
                    surgery,
                    motive,
                    doneOn: new Date(doneOn).toISOString() || '',
                    results,
                }
            }
        },
        create: {
            patientId: patientF?.patient?.id,
            doctor: responsible || doctor?.name,
            appointmentId: appointment,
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
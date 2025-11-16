import { NextResponse } from "next/server";

import { prisma } from "@/client";

import { getServerSession } from "next-auth";
import { options } from "../auth/[...nextauth]/options";
import { cookies } from "next/headers";
//@ts-ignore
import { v4 as uuidv4 } from 'uuid';


export async function POST(req: Request) {
    const body = await req.json()

    const session = await getServerSession(options)

    const {listDrugs, patient, recordId} = body


    if (!session) {
        return NextResponse.json({ msg: 'No estas autenticado'},{status: 401 })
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
    if (recordId) {
        console.log(recordId)
        listDrugs?.forEach((val: any) => val.prescriptionId && delete val['prescriptionId'])
        listDrugs?.forEach((val: any) => val.id && delete val['id'])
        const deleted = await prisma.record.delete({
            where: {id:recordId}
        })
    }
    const newRecord = await prisma.record.create({
        data: {
            patientId: patientF?.patient?.id,
            doctor: doctor?.name,
            appointmentId: appointment,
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

import { getServerSession } from "next-auth"
import { options } from "../../api/auth/[...nextauth]/options"
import { prisma } from '@/client'

import CardsConatiner from '@/components/CardsContainer'
import CookieSeter from '@/components/CookieSeter'


import { cookies } from 'next/headers'
const Attend = async ({ params }: { params: { patient: string } }) => {

    const date = '2022-06-18'
    const session = await getServerSession(options)

    const doctor = await prisma.doctor.findUnique({
        where: {
            userId: session?.user?.id,
        }
    })
    const patient = await prisma.patient.findUnique({
        where: {
            userId: params?.patient
        },
        include: {
            records: {
                include: {
                    morbidantecedent: true,
                    vaccine: true,
                    exam: {
                        include: {
                            pictures: true
                        }
                    },
                    allergy: true,
                    surgery: true,
                    prescription: {
                        include: {
                            drugs: true,
                        }
                    }
                }
            },
            appointments: {
                include: {
                    doctor: {
                        include: {
                            user: true
                        }
                    }
                },
                orderBy: {
                    date: 'desc'
                }
            }
        }

    })
    async function getAppointment() {
        const cookieStore = cookies()
        const attendid = cookieStore.get('attend')?.value
        if (!attendid)
            return null
        return prisma.appointment.findUnique({ where: { id: attendid } })
    }
    const appoinment = await getAppointment() || await prisma.appointment.create({
        data: {
            isActive: true,
            patientId: patient?.id,
            doctorId: doctor?.id || "this will crash",
            endTime: new Date(Date.now()),
            reason: "",
            comments: "",
        }
    })
    const recordCounts: {
        [key: string]: number,
        morbidantecedent: number,
        exam: number,
        vaccine: number,
        allergy: number,
        surgery: number,
        prescription: number
    } = {
        exam: 0,
        vaccine: 0,
        allergy: 0,
        surgery: 0,
        prescription: 0,
        morbidantecedent: 0
    };


    const listRecords: { exam: Object[], vaccine: Object[], allergy: Object[], prescription: Object[], morbidantecedent: Object[], surgery: Object[] } = {
        morbidantecedent: [],
        prescription: [],
        allergy: [],
        surgery: [],
        exam: [],
        vaccine: [],
    };
    const listDrugs: any = []

    if (patient?.records) {
        patient.records.forEach((record) => {
            if (record.morbidantecedent) {
                recordCounts.morbidantecedent++
                listRecords.morbidantecedent.push(record.morbidantecedent);
            };
            if (record.exam) {
                recordCounts.exam++
                listRecords.exam.push(record.exam)
            };
            if (record.vaccine) {
                recordCounts.vaccine++
                listRecords.vaccine.push(record.vaccine)
            };
            if (record.allergy) {
                recordCounts.allergy++
                listRecords.allergy.push(record.allergy)
            };
            if (record.surgery) {
                recordCounts.surgery++
                listRecords.surgery.push(record.surgery)
            };
            if (record.prescription && record.appointmentId) {
                recordCounts.prescription++
                listRecords.prescription.push(record.prescription)
            };
            if (record.prescription && record.appointmentId == null) {
                listDrugs.push(record.prescription)
            };

        });


    }

    return (
        <div>
            <CookieSeter cookieName={'attend'} cookieValue={appoinment?.id}></CookieSeter>
            <CookieSeter cookieName={'patient'} cookieValue={params?.patient}></CookieSeter>
            <div className="flex justify-between text-secondary-10 text-xs font-normal tracking-wide px-4 pt-4">
                {patient && patient.appointments && patient.appointments.length > 0 ? (
                    <p>{`Actualizado por última vez el ${patient.appointments[0].date.toLocaleDateString()} por Dr. ${patient.appointments[0].doctor.user.name}`}</p>
                ) : (
                    <p>Aún no registra consultas médicas</p>
                )}
            </div>

            <CardsConatiner listRecord={listRecords} recordCount={recordCounts} listDrugs={listDrugs} />
        </div>
    )
}

export default Attend
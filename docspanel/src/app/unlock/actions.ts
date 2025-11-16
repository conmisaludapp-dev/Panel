
import { prisma } from "@/client";

export const getName = async () => {
    const user = await prisma.user.findUnique({
        where: {
            email: 'gregory@house.com',
        },
    });
    return user?.name
}

export const getPatient = async (params: any) => {
    const patient = await prisma.user.findUnique({
        where: {
            id: params.id
        },
        include: {
            patient: true
        }

    })
    return patient
}
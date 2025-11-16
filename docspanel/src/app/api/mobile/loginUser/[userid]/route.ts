import { NextResponse, NextRequest } from "next/server"
import { prisma } from "@/client"
export async function GET(req: Request, { params }: { params: { userid: string } }) {
    const patientF = await prisma.user.findUnique({
        where: {
            id: params.userid
        },
        include: {
            patient: {
                include:
                {
                    appointments: {
                        include: {
                            doctor: {
                                include: {
                                    user: {
                                        select: {
                                            name: true
                                        }
                                    }
                                }
                            }
                        }
                    },
                    records: {
                        include: {
                            allergy: true,
                            morbidantecedent: true,
                            prescription: {
                                include: {
                                    drugs: true
                                }
                            },
                            exam: {
                                include: {
                                    pictures: true
                                }
                            },
                            surgery: true,
                            vaccine: true,

                        }
                    },
                }
            },

        }
    });
    if (!patientF) {
        return NextResponse.json({ msg: 'El Usuario  no existe' }, { status: 400 });
    }
    patientF.password = "NoNoNo aqui no papa."
    return NextResponse.json(patientF, { status: 200 })
}

export async function OPTIONS(req: NextRequest) {
    const corsHeaders = {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
    };
    return NextResponse.json({}, { headers: corsHeaders });
}
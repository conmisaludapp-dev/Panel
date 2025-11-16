import { NextResponse,NextRequest } from "next/server"
import { prisma } from "@/client"
export async function POST(req: Request) {
    const body = await req.json()
    const { email, password} = body


    if (!email || !password) {
        return NextResponse.json({ msg: 'Faltan campos' }, { status: 400 });
    }

    const patientF = await prisma.user.findUnique({
        where: {
            email: email
        },
        include: {
            patient: {
                include:
                {
                    appointments: true,
                    records: {
                        include: {
                            allergy: true,
                            morbidantecedent: true,
                            prescription: {
                                include: {
                                    drugs:true
                                }
                            },                            
                            exam: true,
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
    if (!(patientF?.password === password)){
        return NextResponse.json({ msg: 'Clave incorrecta' }, { status: 400 });
    }
    patientF.password = "NoNoNo aqui no papa."
    return NextResponse.json(patientF, {status:200})
}

export async function OPTIONS(req: NextRequest) {
    const corsHeaders = {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
    };
    return NextResponse.json({}, { headers: corsHeaders });
}
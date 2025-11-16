import { withAuth } from 'next-auth/middleware'
import { NextResponse, NextRequest } from "next/server";
import { getServerSession } from "next-auth"
import { prisma } from "@/client";
import { options } from "./app/api/auth/[...nextauth]/options";
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|img|favicon.ico).*)',
  ],
}


export async function withPin(request: NextRequest){
    const url = request.nextUrl.clone()    
    const isLocked = request.cookies.has('locked')
  	url.pathname = '/unlock'
	if (isLocked)
		return NextResponse.rewrite(url)
    const appointment = request.cookies.get('attend')?.value
    const patient = request.cookies.get('patient')?.value
    url.pathname = '/attend/' + patient
    if (appointment && request.nextUrl.pathname=='/')
        return NextResponse.redirect(url)
	return NextResponse.next()
}



export default withAuth(withPin)

/**
 * 
 * 
 * const session = await getServerSession(options)
       
    if (!session) {
        return NextResponse.json({ msg: 'No estas autenticado' }, { status: 401 })
    }
    const doctor = await prisma.user.findUnique({
        where: {
            id: session?.user?.id
        }
    })

    if (doctor?.active === false) {
        url.pathname = '/settings/account'
        return NextResponse.rewrite(url)
    }
 *   
 */

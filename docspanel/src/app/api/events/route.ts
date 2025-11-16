/*the new way*/
import { prisma } from "@/client";

import { getServerSession } from "next-auth";
import { options } from "../auth/[...nextauth]/options";
import { NextResponse } from 'next/server'
export const dynamic = 'force-dynamic';
export const revalidate = true;


export type callbacksType={
	user:string;
	write:(message:string)=>void;
	close:()=>void;
}
export var Writers:callbacksType[]=[]
export async function GET(req: Request) {
    //const body = await req.json()

    const session = await getServerSession(options)
     // Create a TransformStream for writing the response as the tokens as generated
 	 const stream = new TransformStream();

    if (!session) {
        return NextResponse.json({ msg: 'No estas autenticado',	status: 401 })
    }

	const writer = stream.writable.getWriter();
	const encoder = new TextEncoder();

	const callbacks:callbacksType={
		user:session?.user?.id,
		write:async (message) =>{
			 await writer.ready;
          	 await writer.write(encoder.encode(`event: message\ndata: ${message}\n\n`));
		},
		close: () =>{
			Writers = Writers.filter(x=>x.user===session?.user?.id)
			writer.close()
		},
	}

	Writers.push(callbacks)
	console.log(callbacks)

	return new Response(stream.readable, {
		headers: {
			'Content-Type': 'text/event-stream',
			'Cache-Control': 'no-cache, no-transform',
			'Connection': 'keep-alive',
		},
	});
}

import { Button } from "@/components"
import ScanQR from "@/components/ScanQR"
import Image from "next/image"
import { getServerSession } from "next-auth/next"
import { options } from "./api/auth/[...nextauth]/options"
import { prisma } from "@/client"
import { redirect } from "next/navigation";

export default async function Home() {

	const session = await getServerSession(options)

	const docSpecialty = await prisma.user.findUnique({
		where: {
			id: session?.user?.id
		},
		include: {
			doctor: true
		}
	})

	if (!docSpecialty?.doctor?.verified) {
		redirect('/settings/account')
	}
	const url = process.env.HOSTNAME_URL + 'api/events/' + session?.user?.id

	return (
		<section className="self-center w-full">
			<div className="hidden sm:flex justify-center px-4">
				<div className="flex flex-col gap-y-10">
					<div>
						<h1 className="font-semibold mb-3">Hola, Dr. {session?.user?.name} - {docSpecialty?.doctor?.specialty || 'Médico general'}</h1>
						<h2 className="font-semibold">Para iniciar una consulta, pida al paciente que siga los siguientes pasos:</h2>
					</div>

					<ol className="list-decimal pl-3 flex flex-col gap-y-5">

						<li>
							Abrir la aplicación conmisalud en su dispositivo móvil.
						</li>

						<li>
							En la barra de navegación inferior, haga click en &quot;Escanear QR&quot;
						</li>

						<li>
							Apunte la cámara hacia el código QR del médico
						</li>

						<li>
							Confirme la inicialización de la cita para poder comenzar a agregar registros
						</li>

					</ol>

				</div>

				<ScanQR url={url}></ScanQR>

			</div>

			<div className="text-lg font-semibold tracking-tight text-zinc-700 sm:hidden flex flex-col justify-center items-center text-center">
				<div className="relative min-w-[250px] h-[370px]">
					<Image src={'imgs/scanqr.svg'} alt="No hay version movil aun" fill />
				</div>
				<div className="flex flex-col items-center justify-center gap-y-2">
					<h2 className="text-sm text-secondary-50 tracking-wide">
						Estamos trabajando en la versi&oacute;n m&oacute;vil.<br />
						Por el momento s&oacute;lo es posible atender a través de notebook o PC
					</h2>
				</div>
			</div>
		</section>
	)
}

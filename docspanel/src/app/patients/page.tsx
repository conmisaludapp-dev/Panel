import React from 'react'
import { BsSearch } from 'react-icons/bs'
import { getServerSession } from "next-auth"
import { options } from "../api/auth/[...nextauth]/options"
import { prisma } from '@/client'
import { redirect } from 'next/dist/client/components/navigation'

const maskRUT = (rut: string | undefined | null) => {
	if (rut) {
		const parts = rut?.split('.');
		const lastPart = parts[parts.length - 1];
		const maskedLastPart = lastPart.replace(/[0-9kK]/g, '*'); // Mask the last 4 digits
		return parts?.slice(0, -1).concat(maskedLastPart).join('.');
	} else {
		return rut;
	}
}


const Pacientes = async () => {
	const session = await getServerSession(options)

	const doctor = await prisma.doctor.findUnique({
		where: {
			userId: session?.user?.id,
		}
	})

	const result = await prisma.appointment.findMany({
		where: {
			doctorId: doctor?.id,
		},
		distinct: ['patientId'],
		include: {
			Patient: {
				include: {
					user: true,
				}
			}
		},
	});
	if (!doctor?.verified)
		redirect('/settings/account')

		console.log(result)
	return (
		<section className='relative p-9 w-full flex flex-col gap-y-4'>
			<div>
				<h1 className='text-secondary-90 font-medium text-lg tracking-tight'>Lista de pacientes atendidos</h1>
			</div>


			<form className='shadow flex max-w-fit border rounded-lg'>
				<input className='px-3 py-2' type='text' placeholder='Buscar paciente' />
				<button className='p-4 border-l'>
					<BsSearch />
				</button>
			</form>


			<div className='overflow-x-auto'>
				<table className="w-full table-auto border-collapse border-white">
					<thead>
						<tr>
							<th className="text-left text-secondary-10 p-4 border-white shadow">Nombre</th>
							<th className="text-left text-secondary-10 p-4 border-white shadow">Apellido</th>
							<th className="text-left text-secondary-10 p-4 border-white shadow">RUT</th>
							<th className="text-left text-secondary-10 p-4 border-white shadow">Fecha de atención</th>
						</tr>
					</thead>
					<tbody>
						{result.map((item, index) => {
							return (
								<tr key={index}>
									<td className="p-4 border-white shadow">{item?.Patient?.user?.name.split(" ")[0]?.slice(0)}</td>
									<td className="p-4 border-white shadow">{item?.Patient?.user?.name.split(" ")[1]?.slice(0)}</td>
									<td className="p-4 border-white shadow">{maskRUT(item?.Patient?.user?.rut)}</td>
									<td className="p-4 border-white shadow">{item?.endTime?.toLocaleDateString()}</td>
								</tr>
							)
						}
						)}
					</tbody>
				</table>
			</div>
		</section>
	)
}

export default Pacientes
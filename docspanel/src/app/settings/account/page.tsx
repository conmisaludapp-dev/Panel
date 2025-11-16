import { options } from '@/app/api/auth/[...nextauth]/options'
import { prisma } from '@/client'
import { getServerSession } from 'next-auth'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import React from 'react'


const Account = async () => {

	const inputStyle = 'w-full focus-visible:outline-none focus-visible:shadow-inner focus-visible:bg-light-30 rounded-md placeholder-black focus-visible:placeholder-secondary-10'
	const session = await getServerSession(options)
	const user = await prisma.user.findUnique({
		where: {
			id: session?.user?.id
		},
		include: {
			doctor: true,
			patient: true,
		}
	})
	const isActive = user?.doctor?.verified
	async function update(formData: FormData) {
		'use server'
		const name: string = formData.get('name')!.toString()
		const rut: string = formData.get('rut')!.toString()
		const specialty: string = formData.get('specialty')!.toString()
		const experience: string = formData.get('experience')!.toString()
		const hospital: string = formData.get('hospital')!.toString()
		const cellphone: string = formData.get('cellphone')!.toString()

		const result = await prisma.user.update({
			where: { id: session?.user?.id },
			data: {
				name: name,
				rut: rut,
				cellphone: cellphone,
			}

		})

		const result2 = await prisma.doctor.upsert({
			where: { userId: session?.user?.id },
			update: {
				specialty: specialty,
				hospital: hospital,
				experience: experience
			},
			//@ts-ignore
			create: {
				userId: session?.user?.id,
				specialty: specialty,
				hospital: hospital,
				experience: experience
			},
		})

		revalidatePath('/')
		redirect('/settings/proxy')
	}


	return (
		<div className='flex flex-col gap-y-6 py-6 px-16 w-full'>
			<h1 className=' font-bold tracking-tight text-3xl'>
				Modificar Cuenta
			</h1>
			<form className='flex flex-col w-full gap-y-6 shadow-lg rounded-md p-8' action={update} >

				<label className='flex p-4 shadow rounded-lg' htmlFor='name'>
					<input required name='name' type='text' defaultValue={user?.name} placeholder='Nombre' className={inputStyle} />
				</label>

				<label className='flex p-4 shadow rounded-lg' htmlFor='rut'>
					<input required name='rut' type='text' defaultValue={user?.rut ?? ""} placeholder='RUT' className={inputStyle} />
				</label>

				<label className='flex p-4 shadow rounded-lg' htmlFor='specialty'>
					<input required name='specialty' type='text' defaultValue={user?.doctor?.specialty ?? ""} placeholder='Especialidad' className={inputStyle} />
				</label>

				<label className='flex p-4 shadow rounded-lg' htmlFor='experience'>
					<input name='experience' type='text' defaultValue={user?.doctor?.experience ?? ""} placeholder='Indicar tiempo de experiencia' className={inputStyle} />
				</label>

				<label className='flex p-4 shadow rounded-lg' htmlFor='hospital'>
					<input name='hospital' type='text' defaultValue={user?.doctor?.hospital ?? ""} placeholder='Clínica/Hospital' className={inputStyle} />
				</label>

				<label className='flex p-4 shadow rounded-lg' htmlFor='cellphone'>
					<input required name='cellphone' type='text' defaultValue={user?.cellphone ?? ""} placeholder='Teléfono Móvil' className={inputStyle} />
				</label>

				<label className='flex justify-between bg-light-50 items-center p-4 shadow rounded-lg' htmlFor='status'>
					<input name='status' type='text' readOnly value={isActive ? 'Estado: verificado' : 'Estado: pendiente'}
						className='focus-visible:outline-none bg-light-50' />
					<div className={`${isActive ? 'bg-green-500' : 'bg-warning-30'} w-4 h-4 rounded-full`}></div>
				</label>

				<label className='flex bg-light-50 justify-between items-center p-4 shadow rounded-lg' htmlFor='status'>
					<input name='status' type='text' readOnly value={`${session?.user?.email}`}
						className='focus-visible:outline-none bg-light-50' />
				</label>
				<input type='submit' value='Guardar' className='py-2 px-4 hover:bg-primary-30 cursor-pointer bg-primary-50 text-white tracking-tight font-semibold rounded-md' />
				<button className='py-2 px-4 bg-danger-50 hover:bg-danger-30 text-white tracking-tight font-semibold rounded-md' >Eliminar cuenta</button>
			</form>
		</div>
	)
}
/**
 * 
 * Separated logic in order to be avilable to call use router >:/
 */

export default Account
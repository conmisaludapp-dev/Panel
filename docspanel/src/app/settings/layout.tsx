/* eslint-disable @next/next/no-img-element */
'use client'
import React from 'react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { IoLogOutOutline } from 'react-icons/io5'
import { signOut } from "next-auth/react"
import axios, { AxiosError } from 'axios'
import toast from 'react-hot-toast'
const Layout = ({ children, }: { children: React.ReactNode }) => {

    const withPath = usePathname()
    const cuenta = withPath.includes('/account')
    const security = withPath.includes('/security')
    const terms = withPath.includes('/terms')


    let { data: session } = useSession()
    const [doctorData, setDoctorData] = useState<{ doctor?: { specialty: string, experience: string, verified: boolean, hospital: string } }>({})
    const [numberPatients, setNumberPatients] = useState(0)
    useEffect(() => {
        axios.get('/api/getDoctor/' + session?.user.id)
            .then((response) => {
                console.log(response)
                axios.get('/api/getPatients/' + response.data?.doctor?.id)
                    .then((response) => {
                        setNumberPatients(response.data?.length)
                    })
                    .catch((err: AxiosError) => {
                        toast.error(err.message)
                    })
                setDoctorData({ ...response.data, })
            })
            .catch((err: AxiosError) => {
                toast.error(err.message)
            })



    }, [setDoctorData, session?.user.id, setNumberPatients])


    return (
        <section className='flex w-full h-full'>
            <div className='flex flex-col gap-y-14 min-w-[290px] flex-grow-1] shadow-md'>
                <div className='relative w-full flex flex-col'>
                    <div className='relative'>
                        <img
                            src='/imgs/banner.png'
                            alt='Settings'
                            className='relative inset-0 w-full h-[200px] object-cover'
                        />
                        {/* Profile Picture */}
                        <img
                            className='w-[140px] mx-auto absolute -bottom-10 left-1/2 transform -translate-x-1/2 rounded-full border-4 border-white z-10'
                            src={`${session?.user?.image || '/imgs/profile.png'}`}
                            alt='Settings'
                        />
                    </div>
                    {/* Cover Image */}
                    <div className='flex flex-col justify-center items-center relative my-10'>

                        <h2 className='text-xl font-bold tracking-tight text-secondary-90'>{
                            //@ts-ignore
                            doctorData?.name}</h2>
                        <p className='tracking-tight text-secondary-90'>{
                            //@ts-ignore
                            doctorData?.doctor?.specialty}</p>
                    </div>

                    <div className='flex justify-around text-center'>
                        <div>
                            <h2 className='text-secondary-90 tracking-tight text-xs'>Experiencia</h2>
                            <p className='text-center text-secondary-90 font-semibold text-sm tracking-tight'>{doctorData?.doctor?.experience}</p>
                        </div>
                        <div>
                            <h2 className='text-secondary-90 tracking-tight text-xs'>Hospital</h2>
                            <p className='text-center text-secondary-90 font-semibold text-sm tracking-tight'>{
                                //@ts-ignore
                                doctorData?.doctor?.hospital}</p>
                        </div>
                        <div>
                            <h2 className='text-secondary-90 tracking-tight text-xs'>Pacientes</h2>
                            <p className='text-center text-secondary-90 font-semibold text-sm tracking-tight'>{numberPatients}</p>
                        </div>
                    </div>
                </div>

                <div className='py-6 px-16 gap-y-2 border-t'>
                    <h2>Configuraciones</h2>
                    <div className='flex flex-col gap-y-3'>
                        <Link className={`py-2 px-4 ${cuenta ? 'bg-primary-50 text-white' : 'border border-primary-50 text-primary-50'} hover:bg-primary-70 hover:text-white tracking-tight font-semibold rounded-md`}
                            href={`${`account`}`}>
                            Cuenta
                        </Link>
                        <Link className={`py-2 px-4 ${security ? 'bg-primary-50 text-white' : 'border border-primary-50 text-primary-50'} hover:bg-primary-70 hover:text-white tracking-tight font-semibold rounded-md`}
                            href={`security`}>
                            Seguridad
                        </Link>
                        <Link className={`py-2 px-4 ${terms ? 'bg-primary-50 text-white' : 'border border-primary-50 text-primary-50'} hover:bg-primary-70 hover:text-white tracking-tight font-semibold rounded-md`}
                            href={`terms`}>
                            Términos y condiciones
                        </Link>
                        {/* <Link className='py-2 px-4 bg-light-50 text-secondary-30 cursor-not-allowed tracking-tight font-semibold rounded-md'
                            href={`#`}>
                            Notifaciones
                        </Link>
                        <Link className='py-2 px-4 bg-light-50 text-secondary-30 cursor-not-allowed tracking-tight font-semibold rounded-md'
                            href={`#`}>
                            Feedback
                        </Link>
                        <Link className='py-2 px-4 bg-light-50 text-secondary-30 cursor-not-allowed tracking-tight font-semibold rounded-md'
                            href={`#`}>
                            Ayuda
                        </Link> */}
                        <Link className='cursor-pointer flex items-center gap-x-1 py-2 px-4 bg-light-70 border-secondary-50 border text-secondary-50 hover:bg-light-90 hover:border-secondary-70 hover:text-secondary-70 tracking-tight font-semibold rounded-md' href='/' onClick={() => { signOut() }}>
                            Cerrar sesión
                            <IoLogOutOutline size={18} />
                        </Link>
                    </div>
                </div>
            </div>
            <div className='w-full flex-grow-2'>
                {children}
            </div>
        </section>
    )
}

export default Layout
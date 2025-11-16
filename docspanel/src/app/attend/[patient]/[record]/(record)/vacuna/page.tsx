'use client'
import { Button } from '@/components'
import React, { useEffect, useState } from 'react'


import toast from 'react-hot-toast'
import axios, { AxiosError } from 'axios'
import { useRouter } from 'next/navigation'

type VaccineHistory = {
    name: string,
    administrationDate: string,
    observations: string,
    patient?: string
}

const Vaccine = ({ params }: { params: { patient: string,record:string } }) => {
    const [currentDate, setCurrentDate] = useState('');
    const [disable, setDisable] = useState(false);
    const record=params.record
    const [data, setData] = useState<VaccineHistory>({
        name: '',
        administrationDate: '',
        observations: '',
        patient: params.patient
    })

    const router = useRouter()

    const goingBack = () => {
        router.back()
    }

    useEffect(() => {
        setCurrentDate(new Date().toLocaleDateString());
    }, [])

    const createRecord = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (disable) return
        setDisable(true)
        
        if (!data.administrationDate) {
            data.administrationDate = new Date().toISOString().slice(0, 10)
        }

        toast.promise(axios.post('/api/createVaccine', data), {
            loading: "Cargando...",
            success: () => {
                setData({
                    name: '',
                    administrationDate: '',
                    observations: ''
                })
                router.refresh()
                router.push(`/attend/${params.patient}`)
                return "Guardado! Redireccionando..."
            },
            error: "No se pudo completar la solicitud..."
        })
    }
    useEffect(() => {
        if (record.length > 0)
            toast.promise(axios.get('/api/getRecord/' + record), {
                success: (data: any) => {
                    setData({ ...data?.data.vaccine, administrationDate: new Date(data?.data.vaccine.administrationDate).toISOString().split('T')[0], observations: data?.data.observations, patient: params.patient, })
                    return null
                },
                loading: "",
                error: null
            })
    }, [])
    return (
        <div className='p-6 w-full flex flex-col gap-y-4'>

            <div className='flex justify-between items-center'>
                <p>
                    Hoy es {currentDate}
                </p>
                <Button text='Salir sin guardar' color='disabled' size='big' action={goingBack} />
            </div>

            <div className=''>
                <div className='flex flex-col gap-y-4'>
                    <div className='flex flex-col gap-y-2'>
                        <h1 className='text-zinc-700 text-2xl font-medium tracking-tight'>Vacuna</h1>
                        <p className='text-secondary-50 text-sm font-normal tracking-tight'>La planilla recopila información sobre las visitas médicas. Facilita el seguimiento de la atención médica y ayuda a mantener un historial médico coherente y detallado.</p>
                    </div>
                    <form onSubmit={createRecord} className='flex flex-col gap-y-4'>
                        <label className='flex flex-col'>
                            &iquest;Qu&eacute; vacuna&#63;
                            <input className='border border-neutral-400 rounded-lg py-3 px-4' required type='text' onChange={(e) => setData({ ...data, name: e.target.value })} value={data.name} placeholder='Vacuna aplicada' />
                        </label>
                        <label className='flex flex-col'>
                            Fecha de administración de vacuna
                            <input className='border border-neutral-400 rounded-lg py-3 px-4' type='date' onChange={(e) => setData({ ...data, administrationDate: e.target.value })} value={data.administrationDate} />
                        </label>
                        <label className='flex flex-col'>
                            Observaciones adicionales
                            <textarea className='border border-neutral-400 rounded-lg py-3 px-4' onChange={(e) => setData({ ...data, observations: e.target.value })} value={data.observations} rows={4} cols={50} />
                        </label>
                        <Button text='Guardar' color='primary' size='big' disable={disable} />
                    </form>
                </div>
            </div>

        </div>
    )
}

export default Vaccine
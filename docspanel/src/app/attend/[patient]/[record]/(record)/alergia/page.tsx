'use client'
import { Button } from '@/components'
import React, { useEffect, useState } from 'react'


import toast from 'react-hot-toast'
import axios, { AxiosError } from 'axios'
import { useRouter } from 'next/navigation'

type AllergyHistory = {
    diagnoseDate: string
    sustance: string
    reaction: string
    patient: string
    observations?: string
}

const Allergy = ({ params }: { params: { patient: string,record:string } }) => {
    const [currentDate, setCurrentDate] = useState('');
    const [disable, setDisable] = useState(false);
    const record = params.record
    const [data, setData] = useState<AllergyHistory>({
        diagnoseDate: '',
        sustance: '',
        reaction: '',
        patient: params.patient,
        observations: ''
    })

    const router = useRouter()

    useEffect(() => {
        setCurrentDate(new Date().toLocaleDateString());
    }, [])

    const createRecord = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (disable) return
        setDisable(true)

        if (!data.reaction) {
            data.reaction = 'Reacción no especificada'
        }

        if (!data.diagnoseDate) {
            data.diagnoseDate = new Date().toISOString().slice(0, 10)
        }

        await axios.post('/api/createAllergy', data)
            .then(() => {
                setData({
                    sustance: '',
                    diagnoseDate: '',
                    reaction: '',
                    observations: '',
                    patient: params.patient
                })
                toast.success('Guardado! Redireccionando...')
                setTimeout(() => {
                    router.refresh()
                    router.push(`/attend/${params.patient}`)
                }, 600)

            })
            .catch((err: AxiosError) => {
                toast.error('Ha ocurrido un error. Intente nuevamente');
            })
    }
    useEffect(() => {
        if (record.length > 0)
            toast.promise(axios.get('/api/getRecord/' + record), {
                success: (data: any) => {
                    setData({ ...data?.data.allergy, diagnoseDate: new Date(data?.data.allergy.diagnoseDate).toISOString().split('T')[0], observations: data?.data.observations, patient: params.patient, })
                    return null
                },
                loading: "",
                error: null
            })
    }, [])
    const goingBack = () => {
        router.back()
    }

    return (
        <div className='p-6 w-full flex flex-col gap-y-4'>

            <div className='flex justify-between items-center'>
                <p>
                    Hoy es {currentDate}
                </p>
                <p></p>
                <Button text='Salir sin guardar' color='disabled' size='big' action={goingBack} />
            </div>

            <div className=''>
                <div className='flex flex-col gap-y-4'>
                    <div className='flex flex-col gap-y-2'>
                        <h1 className='text-zinc-700 text-2xl font-medium tracking-tight'>Alergia</h1>
                        <p className='text-secondary-50 text-sm font-normal tracking-tight'>La planilla recopila información sobre las visitas médicas. Facilita el seguimiento de la atención médica y ayuda a mantener un historial médico coherente y detallado.</p>
                    </div>
                    <form onSubmit={createRecord} className='flex flex-col gap-y-4'>
                        <label className='flex flex-col'>
                            Sustancia a la que es alérgico el paciente *
                            <input className='border border-neutral-400 rounded-lg py-3 px-4' required type='text' onChange={(e) => setData({ ...data, sustance: e.target.value })} value={data.sustance} placeholder='Indicar qué alergia ocasiona la reacción' />
                        </label>
                        <label className='flex flex-col'>
                            Tipo de reacción alérgica
                            <input className='border border-neutral-400 rounded-lg py-3 px-4' type='text' onChange={(e) => setData({ ...data, reaction: e.target.value })} value={data.reaction} placeholder='Indicar tipo de reacción presentada' />
                        </label>
                        <label className='flex flex-col'>
                            ¿Desde cuándo presenta esta condición?
                            <input className='border border-neutral-400 rounded-lg py-3 px-4' type='date' onChange={(e) => setData({ ...data, diagnoseDate: e.target.value })} value={data.diagnoseDate} />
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

export default Allergy
'use client'
import { Button } from '@/components'
import React, { useEffect, useState } from 'react'


import toast from 'react-hot-toast'
import axios, { AxiosError } from 'axios'
import { useRouter } from 'next/navigation'

type SurgeryHistory = {
    surgery: string
    motive: string
    doneOn: string
    responsible: string
    results: string
    patient: string
    observations?: string
}

const Surgery = ({ params }: { params: { patient: string,record:string } }) => {
    const [currentDate, setCurrentDate] = useState('');
    const [disable, setDisable] = useState(false);
    const record = params.record

    const [data, setData] = useState<SurgeryHistory>({
        surgery: '',
        motive: '',
        doneOn: '',
        responsible: '',
        results: '',
        patient:params.patient,
        observations: ''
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
        
        if (!data.doneOn) {
            data.doneOn = new Date().toISOString().slice(0, 10)
        }

        if(!data.results) {
            data.results = 'Resultados no especificados'
        }

        if (!data.motive) {
            data.motive = 'Motivo no especificado'
        }

        await axios.post('/api/createSurgery', data)
            .then(() => {
                setData({
                    surgery: '',
                    motive: '',
                    doneOn: '',
                    responsible: '',
                    results: '',
                    patient:params.patient,
                    observations: ''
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
                    setData({ ...data?.data.surgery, doneOn: new Date(data?.data.surgery.doneOn).toISOString().split('T')[0], observations: data?.data.observations, patient: params.patient, })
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
                        <h1 className='text-zinc-700 text-2xl font-medium tracking-tight'>Cirugía</h1>
                        <p className='text-secondary-50 text-sm font-normal tracking-tight'>La planilla recopila información sobre las visitas médicas. Facilita el seguimiento de la atención médica y ayuda a mantener un historial médico coherente y detallado.</p>
                    </div>
                    <form onSubmit={createRecord} className='flex flex-col gap-y-4'>
                        <label className='flex flex-col'>
                            &iquest;Qu&eacute; cirugía?
                            <input className='border border-neutral-400 rounded-lg py-3 px-4' required type='text' onChange={(e) => setData({ ...data, surgery: e.target.value })} value={data.surgery} placeholder='Indicar tipo de cirugía' />
                        </label>
                        <label className='flex flex-col'>
                            Razón de la cirugía
                            <input className='border border-neutral-400 rounded-lg py-3 px-4' type='text' onChange={(e) => setData({ ...data, motive: e.target.value })} value={data.motive} placeholder='Motivo por la cual se realizó' />
                        </label>
                        <label className='flex flex-col'>
                            Fecha en la que se realizó la cirugía
                            <input className='border border-neutral-400 rounded-lg py-3 px-4' type='date' onChange={(e) => setData({ ...data, doneOn: e.target.value })} value={data.doneOn} />
                        </label>
                        <label className='flex flex-col'>
                            Responsable de la cirugía
                            <input className='border border-neutral-400 rounded-lg py-3 px-4' type='text' onChange={(e) => setData({ ...data, responsible: e.target.value })} value={data.responsible} placeholder='Quién realizó la cirugía' />
                        </label>
                        <label className='flex flex-col'>
                            Resultado y/o complicaciones
                            <textarea onChange={(e) => setData({ ...data, results: e.target.value })} value={data.results} className='border border-neutral-400 rounded-lg py-3 px-4' rows={4} cols={50} />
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

export default Surgery
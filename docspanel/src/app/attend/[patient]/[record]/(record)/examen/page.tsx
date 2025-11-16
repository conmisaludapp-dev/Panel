'use client'
import { Button } from '@/components'
import React, { useEffect, useState } from 'react'

import { BsFileEarmarkArrowUp } from 'react-icons/bs'


import toast from 'react-hot-toast'
import axios, { AxiosError, AxiosResponse } from 'axios'
import { useRouter } from 'next/navigation'

import { UploadButton } from '@uploadthing/react'
import PicsPreview from "@/components/PicsPreview"
import { useSession } from 'next-auth/react'

type Pic = {
    url: string
}

type ExamHistory = {
    exam: string
    results: string
    doctorF: string
    patient: string
    observations?: string
    picUrl?: string
}

const Exam = ({ params }: { params: { patient: string,record:string } }) => {
    const [currentDate, setCurrentDate] = useState('');
    const [disable, setDisable] = useState(false);

    const { data: session } = useSession()
    const record = params.record
    useEffect(() => {
        setCurrentDate(new Date().toLocaleDateString());
    }, [])

    const patient = params.patient


    const [pics, setPics] = useState<Pic[]>([])
    const [data, setData] = useState<ExamHistory>({
        exam: '',
        results: '',
        doctorF: '',
        observations: '',
        picUrl: '',
        patient: patient,
    })

    const router = useRouter()

    const goingBack = () => {
        router.back()
    }


    const createRecord = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (disable) return
        setDisable(true)

        if (pics.length === 0 && data.exam === '' && data.results === '') {
            toast.error('Debe subir al menos una imagen o llenar los campos')
            setTimeout(() => {
                setDisable(false)
            }, 500)
            setData({
                exam: '',
                results: '',
                doctorF: '',
                observations: '',
                picUrl: '',
                patient: patient
            })
            return
        }
        
        if (!data.exam) {
            data.exam = `Examen consulta ${currentDate} con Dr. ${session?.user?.name}.`
        }

        if (!data.results) {
            data.results = 'Resultados no especificados'
        }


        await axios.post('/api/createExam', { data: data, pics: pics })
            .then(() => {
                setData({
                    exam: '',
                    results: '',
                    doctorF: '',
                    observations: '',
                    picUrl: '',
                    patient: patient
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

    const uploadComplete = async (res: AxiosResponse<any[]>) => {
        console.log(res)
        // Do something with the response
        if (Array.isArray(res) && res.length > 0) {
            const prevPics = pics;
            const pic = { url: res[0].fileUrl }; // Access the first item
            setPics((pics) => [...prevPics, pic]);
            toast.success('Imagen subida con éxito!');
        } else {
            // Handle the case where the response data is not as expected
            toast.error('Error: Unexpected response format');
        }
    }

    const uploadFailed = async (error: Error) => {
        // Do something with the error.
        alert(`ERROR! ${error.message}`);
    }
    useEffect(() => {
        if (record.length > 0)
            toast.promise(axios.get('/api/getRecord/' + record), {
                success: (data: any) => {
                    setData({ ...data?.data.exam, observations: data?.data.observations, patient: params.patient, })
                    //data?.data?.exam?.pictures?.forEach((val:any) => setPics([...pics, { url: val?.url }]))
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
                        <h1 className='text-zinc-700 text-2xl font-medium tracking-tight'>Exámenes médicos</h1>
                        <p className='text-secondary-50 text-sm font-normal tracking-tight'>La planilla recopila información sobre las visitas médicas. Facilita el seguimiento de la atención médica y ayuda a mantener un historial médico coherente y detallado.</p>
                    </div>
                    <form onSubmit={createRecord} className='flex flex-col gap-y-4'>
                        <label className='flex flex-col'>
                            Tipo de examen médico
                            <input className='border border-neutral-400 rounded-lg py-3 px-4' type='text' onChange={(e) => setData({ ...data, exam: e.target.value })} value={data.exam} placeholder='Indicar examen médico realizado' />
                        </label>
                        <label className='flex flex-col'>
                            Médico que solicitó el examen
                            <input className='border border-neutral-400 rounded-lg py-3 px-4' type='text' onChange={(e) => setData({ ...data, doctorF: e.target.value })} value={data.doctorF} placeholder='Indicar quién solicitó el examen' />
                        </label>
                        <label className='flex flex-col'>
                            Resultados del examen
                            <textarea className='border border-neutral-400 rounded-lg py-3 px-4' onChange={(e) => setData({ ...data, results: e.target.value })} value={data.results} rows={4} cols={50} />
                        </label>
                        <label className="cursor-pointer flex flex-col items-center border border-dashed border-[#0D6EFD] rounded-md px-4 py-6">
                            <BsFileEarmarkArrowUp className="text-[#0D6EFD] text-3xl mb-2" />
                            <span className="text-[#0D6EFD]">Click para adjuntar</span>
                            <span className="text-[#959596] text-xs">PNG, JPG o PDF (max. 4mb)</span>
                            {/*
                             // @ts-expect-error */}
                            <UploadButton

                                endpoint="imageUploader"

                                onClientUploadComplete={uploadComplete}

                                onUploadError={uploadFailed}

                                className='hidden'
                            />
                        </label>

                        <PicsPreview listPics={pics}></PicsPreview>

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

export default Exam
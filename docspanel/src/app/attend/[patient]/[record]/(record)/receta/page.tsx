'use client'
import { Button } from '@/components'
import React, { useEffect, useState } from 'react'


import toast from 'react-hot-toast'
import axios, { AxiosError } from 'axios'
import { useRouter } from 'next/navigation'
import DrugItem from '@/components/DrugItem'


type Drug = {
    name: string
    frecuency: string
    dose: string
    duration: string
    observations?: string
}

const Prescription = ({ params }: { params: { patient: string,record:string  } }) => {
    const [currentDate, setCurrentDate] = useState('');
    const [disable, setDisable] = useState(false);

    const [listDrugs, setListDrugs] = useState<Drug[]>([])

    const [editingDrug, setEditingDrug] = useState<Drug | null>(null)
    const record=params.record
    const [recordId,setRecordId]=useState("")
    const [drug, setDrug] = useState<Drug>({
        name: '',
        frecuency: '',
        dose: '',
        duration: '',
        observations: ''
    })
    const router = useRouter()

    const goingBack = () => {
        router.back()
    }

    useEffect(() => {
        setCurrentDate(new Date().toLocaleDateString());
    }, [])

    const addDrug = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (!drug.duration) {
            drug.duration = 'Duración no especificada'
        }

        if (editingDrug) {
            const updatedList = listDrugs.map((d) => (d.name === editingDrug.name ? drug : d))
            setListDrugs(updatedList)
            setEditingDrug(null)
        } else {
            setListDrugs((prevListDrugs) => [...prevListDrugs, drug])
        }
        setDrug({
            name: '',
            frecuency: '',
            dose: '',
            duration: '',
            observations: ''
        })
    }

    const delDrug = (name: string) => {
        setListDrugs((prevListDrugs) => prevListDrugs.filter((drug) => drug.name !== name))
    }

    const editDrug = (drug: Drug) => {
        setDrug(drug)
        setEditingDrug(drug)
    }

    const createRecord = async () => {
        setDisable(true)

        await axios.post('/api/createPrescription', { listDrugs: listDrugs, patient: params.patient,recordId:recordId })
            .then(() => {
                setListDrugs([])
                toast.success('Guardado! Redireccionando...')
                setTimeout(() => {
                    router.refresh()
                    router.push(`/attend/${params.patient}`)
                }, 600)
            })
            .catch((err: AxiosError) => {
                toast.error(err.message)
            })

    }
    useEffect(() => {
        if (record.length > 0)
            toast.promise(axios.get('/api/getRecord/' + record), {
                success: (data: any) => {
                    setListDrugs(data?.data?.prescription?.drugs)

                    setRecordId(data?.data?.id)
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

            <div className='flex flex-col gap-y-4'>
                <div className='flex flex-col gap-y-2'>
                    <h1 className='text-zinc-700 text-2xl font-medium tracking-tight'>Receta Médica</h1>
                    <p className='text-secondary-50 text-sm font-normal tracking-tight'>La planilla recopila información sobre las visitas médicas. Facilita el seguimiento de la atención médica y ayuda a mantener un historial médico coherente y detallado.</p>
                </div>
                <form onSubmit={addDrug} className='flex flex-col gap-y-4'>
                    <label className='flex flex-col'>
                        Nombre del medicamento
                        <input className='border border-neutral-400 rounded-lg py-3 px-4' required type='text' onChange={(e) => setDrug({ ...drug, name: e.target.value })} value={drug.name} placeholder='Indicar nombre del medicamento' />
                    </label>
                    <label className='flex flex-col'>
                        Frecuencia
                        <input className='border border-neutral-400 rounded-lg py-3 px-4' required type='text' onChange={(e) => setDrug({ ...drug, frecuency: e.target.value })} value={drug.frecuency} placeholder='Indicar frecuencia de consumo' />
                    </label>
                    <label className='flex flex-col'>
                        Dosis
                        <input className='border border-neutral-400 rounded-lg py-3 px-4' required type='text' onChange={(e) => setDrug({ ...drug, dose: e.target.value })} value={drug.dose} placeholder='Indicar dosis a ingerir' />
                    </label>
                    <label className='flex flex-col'>
                        Duración
                        <input className='border border-neutral-400 rounded-lg py-3 px-4' type='text' onChange={(e) => setDrug({ ...drug, duration: e.target.value })} value={drug.duration} placeholder='Por cuánto tiempo debe tomar el medicamento' />
                    </label>
                    <label className='flex flex-col'>
                        Observaciones adicionales
                        <textarea className='border border-neutral-400 rounded-lg py-3 px-4' onChange={(e) => setDrug({ ...drug, observations: e.target.value })} value={drug.observations} rows={4} cols={50} />
                    </label>
                    <Button text={editingDrug ? 'Editar' : 'Agregar'} color='primary' size='big' />

                </form>

                {/* Lista de farmacos */}
                <div className='border flex flex-col px-3 py-4 gap-y-3'>
                    <h2>Lista de farmacos</h2>
                    {listDrugs.map((drug) => (
                        <DrugItem key={drug.name} name={drug.name} frecuency={drug.frecuency} dose={drug.dose} duration={drug.duration} onDelete={() => delDrug(drug.name)} onEdit={() => editDrug(drug)} observation={drug.observations} />
                    ))}
                </div>
                {listDrugs.length > 0 && <Button text='Guardar' action={createRecord} color={listDrugs.length == 0 ? 'disabled' : 'primary'} size='big' disable={disable} />}
            </div>

        </div>
    )
}

export default Prescription
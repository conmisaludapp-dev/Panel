'use client'
import { Button } from "@/components"
import { useRouter } from "next/navigation"
import { useState, useCallback } from "react"
import { IoExitOutline } from "react-icons/io5"
import EndAppointmentModal from "./EndAppointmentModal"
import Cookies from 'universal-cookie';

const PatientInfo = ({ user }: any) => {
    const title = `text-secondary-90 text-xs font-semibold tracking-wide`
    const info = `text-secondary-90 text-xs font-normal tracking-wide`
    const [showModal, setShowModal] = useState(false)
    const router = useRouter()

    const endAppointment = useCallback(() => {
        const cookies = new Cookies();
        cookies.remove('attend', { path: '/' })
        cookies.remove('patient', { path: '/' })
        try {
            setShowModal(false)
        } catch (e) {
            console.log("Tha appoienment was closed without an update")
        }
        router.refresh()
        router.replace('/') 
        
    }, [setShowModal,router])


    return (
        <div className="flex justify-between p-6 border-b">
            <EndAppointmentModal show={showModal} handleClose={endAppointment} handleContinue={() => setShowModal(false)}></EndAppointmentModal>
            <div className="flex flex-col gap-y-2">
                <h1 className="text-secondary-90 text-lg font-semibold tracking-tight">{`Atendiendo a ${user?.name}`}</h1>

                <div className="flex gap-x-[10px]">
                    <ul>
                        <li className={title}>RUT:</li>
                    </ul>
                    <ul>
                        <li className={info}>{user?.rut || 'No configurado'}</li>
                    </ul>
                </div>

                <div className="flex gap-x-[60px] flex-col sm:flex-row">
                    <div className="flex gap-x-[10px]">
                        <ul>
                            <li className={title}>Fecha de nacimiento:</li>
                            <li className={title}>Tipo de sangre:</li>
                            <li className={title}>G&eacute;nero</li>
                        </ul>
                        <ul>
                            <li className={info}>{`${user?.birthdate.getDate()} de ${user?.birthdate.getMonth() ? user?.birthdate.toLocaleString('default', { month: 'long' }) : null} de ${user?.birthdate.getFullYear()}`}</li>
                            <li className={info}>{user?.patient?.bloodType || 'No configurado'}</li>
                            <li className={info}>{user?.gender || 'No configurado'}</li>
                        </ul>
                    </div>
                    <div className="flex gap-x-[10px]">
                        <ul>
                            <li className={title}>Tel&eacute;fono:</li>
                            <li className={title}>Correo electr&oacute;nico:</li>
                            <li className={title}>Direcci&oacute;n:</li>
                        </ul>
                        <ul>
                            <li className={info}>{user?.cellphone || 'No configurado'}</li>
                            <li className={info}>{user?.email}</li>
                            <li className={info}>{user?.patient?.address || 'No configurado'}</li>
                        </ul>
                    </div>
                </div>

            </div>


            <div>
                <Button color="danger" size="big" text="Terminar consulta" action={() => setShowModal(true)} lIcon={<IoExitOutline size={18} />} />
            </div>
        </div>
    )
}

export default PatientInfo
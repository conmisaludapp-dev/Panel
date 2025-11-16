'use client'
import { FormEvent, useCallback, useState } from 'react';
import Cookies from 'universal-cookie';

type EndAppointmentModalProps = {
    handleClose?: () => void;
    show: boolean;
    handleContinue?: () => void
};
const EndAppointmentModal: React.FC<EndAppointmentModalProps> = ({ handleClose, show, handleContinue }) => {
    const [formText, setFormText] = useState("")
    const submitForm = useCallback(async (e:FormEvent) => {
        // Prevent the browser from reloading the page
        e.preventDefault();
        fetch('/api/endAppointment', {

            method: "POST",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                observations: formText,
            }),
        })
            .finally(() => { handleClose?.() })
       
    }, [formText, handleClose])

    if (!show)
        return null;
    return (    
        <div className="bg-[rgba(0,0,0,0.6)] fixed inset-0 flex items-center justify-center z-50 overflow-auto">
            <div className="py-6 px-12 w-11/12 sm:w-3/4 md:w-2/3 lg:w-1/2 xl:w-1/3 bg-white rounded-lg shadow-lg line-break flex flex-col gap-y-6 ">
                <h1>Observaciones adicionales</h1>
                <form method="post" onSubmit={submitForm} className="flex flex-col gap-y-8">
                    <textarea rows={5} placeholder="Observaciones" className="border border-secondary-10 rounded-lg p-2 w-full" onChange={(e) => setFormText(e.target.value)} />
                    <div className="flex justify-between gap-x-2">
                        <button type="submit" className="border-2 border-danger-30 text-danger-30 font-semibold tracking-tighter rounded-lg p-2 flex-grow-1" > Terminar consulta </button>
                        <button className="bg-secondary-10 text-secondary-90 tracking-tighter font-semibold rounded-lg p-2 flex-grow-1" onClick={handleContinue }> Continuar consulta </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default EndAppointmentModal
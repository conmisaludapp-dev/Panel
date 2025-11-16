'use client'
import axios from 'axios';
import { useRouter } from 'next/navigation';
import React, { useCallback, useState } from 'react';
import toast from 'react-hot-toast';

interface User {
    id: string;
    name: string;
    role: string;
    rut: string;
    email: string;
    cellphone: string;
    doctor?: {
        verified: boolean;
    };
}


interface UserEditModalProps {
    user: User;

}
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const UserEditModal: React.FC<UserEditModalProps> = ({ user }) => {
    const [showModal, setShowModal] = useState(false)
    const [currentUser, setCurrentUser] = useState(user)
    const router = useRouter()
    const updateUser = () => {
        const result = toast.promise(axios.post('/api/updateUser', currentUser), {
            success: (response) => { router.refresh(); return response?.data?.msg },
            loading: "Procesando...",
            error: "No se pudo completar la solicitud"
        })
    }
    const updateUser2 = (value: boolean) => {
        const result = toast.promise(axios.post('/api/updateUser', { ...currentUser, doctor: { ...currentUser?.doctor, verified: value } }), {
            success: (response) => { router.refresh(); return response?.data?.msg },
            loading: "Procesando...",
            error: "No se pudo completar la solicitud"
        })
    }

    const onClose = useCallback(() => {
        setShowModal(false)
    }, [setShowModal])
    /* setCurrentUser({ ...currentUser, doctor: { ...currentUser?.doctor, verified: false } });*/
    return (
        <>
            <button className="border-2 border-primary-50 text-primary-50 hover:bg-primary-70 py-1 px-2 rounded-md hover:text-light-30 tracking-tight font-semibold" onClick={() => { setShowModal(true) }}>Editar</button>
            {currentUser?.doctor?.verified ?
                <button className="border-2 border-danger-50 text-danger-50 hover:bg-danger-70 py-1 px-2 rounded-md hover:text-light-30 tracking-tight font-semibold" onClick={() => updateUser2(false)}>Invalidar</button>
                : <button className="border-2 border-success-50 text-success-50 hover:bg-success-70 py-1 px-2 rounded-md hover:text-light-30 tracking-tight font-semibold" onClick={() => updateUser2(true)}>Activar</button>
            }
            <button className="border-2 border-danger-50 text-danger-50 hover:bg-danger-70 py-1 px-2 rounded-md hover:text-light-30 tracking-tight font-semibold" onClick={() => updateUser2(false)} >Borrar</button>
            {showModal ?
                <div className="fixed inset-0 flex items-center justify-center z-50">
                    {/* Modal overlay */}
                    <div className="modal-overlay absolute w-full h-full bg-gray-900 opacity-50"></div>

                    {/* Modal content */}
                    <div className="modal-container bg-white w-11/12 md:max-w-md mx-auto rounded shadow-lg z-50 overflow-y-auto">
                        <div className="modal-content py-4 text-left px-6">
                            {/* Modal header */}
                            <div className="flex justify-between items-center pb-3">
                                <p className="text-2xl font-bold">Editar Usuario</p>
                                <button className="modal-close" onClick={onClose}>
                                    <svg
                                        className="fill-current text-gray-500 hover:text-gray-700 h-6 w-6 cursor-pointer"
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    </svg>
                                </button>
                            </div>

                            {/* Modal body */}
                            <div className="mt-2">
                                <div className="mb-4">
                                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
                                        Nombre:
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        className="border rounded-lg py-2 px-3 w-full"
                                        value={currentUser.name}
                                        onChange={(e) => setCurrentUser({ ...currentUser, name: e.target.value })}></input>
                                </div>

                                <div className="mb-4">
                                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="role">
                                        Rol:
                                    </label>

                                    <select
                                        id="role"
                                        className="border rounded-lg py-2 px-3 w-full"
                                        value={currentUser.role}
                                        onChange={(e) => { setCurrentUser({ ...currentUser, role: e.target.value }) }}
                                    >
                                        <option value="ADMIN">ADMIN</option>
                                        <option value="USER">USER</option>
                                    </select>
                                </div>

                                <div className="mb-4">
                                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="rut">
                                        RUT:
                                    </label>

                                    <input
                                        type="text"
                                        id="rut"
                                        className="border rounded-lg py-2 px-3 w-full"
                                        value={currentUser.rut}
                                        onChange={(e) => { setCurrentUser({ ...currentUser, rut: e.target.value }) }}
                                    />
                                </div>

                                <div className="mb-4">
                                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                                        Email:
                                    </label>
                                    <input
                                        type="text"
                                        id="email"
                                        className="border rounded-lg py-2 px-3 w-full"
                                        value={currentUser.email}
                                        onChange={(e) => { setCurrentUser({ ...currentUser, email: e.target.value }) }}
                                    />
                                </div>

                                <div className="mb-4">
                                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="cellphone">
                                        Teléfono:
                                    </label>
                                    <input
                                        type="text"
                                        id="cellphone"
                                        className="border rounded-lg py-2 px-3 w-full"
                                        value={currentUser.cellphone}
                                        onChange={(e) => { setCurrentUser({ ...currentUser, cellphone: e.target.value }) }}
                                    />
                                </div>
                            </div>

                            {/* Modal footer */}
                            <div className="flex justify-end gap-x-2">
                                <button
                                    className="modal-submit px-4 py-2 color-primary text-white rounded-lg focus:outline-none bg-primary-50 hover:bg-primary-90"
                                    onClick={updateUser}
                                >
                                    Guardar
                                </button>
                                <button
                                    className="modal-close px-4 py-2 bg-gray-500 text-white rounded-lg focus:outline-none focus:bg-gray-600 hover:bg-gray-600"
                                    onClick={onClose}
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div> : <></>
            }
        </>);
};

export default UserEditModal;

'use client'
import React from 'react'
import { AiOutlineDelete, AiTwotoneEdit } from 'react-icons/ai'

interface DrugProps {
    name: string
    frecuency: string
    dose: string
    duration: string
    observation?: string
    onDelete: () => void
    onEdit: () => void
}

const DrugItem: React.FC<DrugProps> = ({ name, frecuency, dose, duration, observation, onDelete, onEdit }) => {
    return (
        <div className='flex justify-between items-center border-b border-light-50 pb-2 text-center'>
            <p className='text-primary-50'>
                {name}
            </p>
            <p className='text-secondary-50'>
                {frecuency}
            </p>
            <p className='text-secondary-50'>
                {dose}
            </p>
            <p className='text-secondary-50'>
                {duration}
            </p>
            <p className='max-w-[15%] break-words text-secondary-50'>
                {observation}
            </p>
            <div className='flex gap-x-2 items-start'>
                <button className='border border-primary-50 rounded-lg p-[3px] text-primary-50' onClick={onEdit}>
                    <AiTwotoneEdit size={20} />
                </button>
                <button className='border border-danger-50 text-danger-50 rounded-lg p-[3px]' onClick={onDelete}>
                    <AiOutlineDelete size={20} />
                </button>
            </div>
        </div>
    )
}

export default DrugItem
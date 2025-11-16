'use client'
import React, { useState } from 'react';

interface CheckSwitchProps {
    isChecked: boolean
    toggleSwitch: () => void
}
const CheckSwitch: React.FC<CheckSwitchProps> = ({ isChecked, toggleSwitch }) => {

    return (
        <div className="flex flex-col gap-y-2">
            <label className="relative inline-flex items-center cursor-pointer">
                Activar PIN
            </label>
            <input
                type="checkbox"
                id="switch"
                checked={isChecked}
                onChange={toggleSwitch}
                className="hidden"
            />
            <label htmlFor="switch" className={`cursor-pointer w-16 h-8 rounded-full relative ${isChecked ? 'bg-green-400' : 'bg-gray-300'}`}>
                <div className={`absolute top-1 left-1 w-6 h-6 rounded-full transition-transform duration-300 ${isChecked ? 'bg-white transform translate-x-full' : 'bg-white'}`}></div>
            </label>
        </div>
    );
}

export default CheckSwitch;

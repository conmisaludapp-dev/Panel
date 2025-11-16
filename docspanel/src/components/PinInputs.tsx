'use client'
import React, { FormEvent, useRef } from 'react';
import Cookies from 'universal-cookie';
import { useRouter } from 'next/navigation'

const PinInputs = () => {

    const inputRefs = useRef<Array<HTMLInputElement | null>>(Array.from({ length: 6 }, () => null))
    const router = useRouter()

    const validatePin = async () => { 
        const pin = inputRefs.current.map((inputRef) => inputRef?.value).join("")
        const response = await fetch('/api/validatePin/' + pin)
        const validate = await response.json()
        return validate?.valid;
    }
    const handleInput = async (index: number, event: FormEvent<HTMLInputElement>) => {
        const val = event.currentTarget.value;

        if (val.length > 0) {
            if (index < inputRefs.current.length - 1) {
                inputRefs.current[index + 1]?.focus()
            } else if (await validatePin()){
                const cookies = new Cookies();
                cookies.remove('locked')
                console.log('unlocked')
                router.refresh()
            }
        }
    };

    return (
        <div className="grid grid-cols-6 gap-x-2 h-[38px] justify-items-center mt-5">
            {inputRefs.current.map((inputRef, index) => (
                <input
                    key={index}
                    ref={(el) => inputRefs.current[index] = el}
                    min={0}
                    max={9}
                    type="password"
                    maxLength={1}
                    className="max-w-[48px] text-center rounded-md border-[1px] border-gray-400 max-w-2"
                    onInput={(event) => handleInput(index, event)}
                />
            ))}
        </div>
    )
}

export default PinInputs
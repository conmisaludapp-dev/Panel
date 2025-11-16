'use client'

import React, { useEffect, useState } from 'react';
import CheckSwitch from '@/components/CheckSwitch';
import Cookies from 'universal-cookie';

import { BsEye, BsEyeSlash } from 'react-icons/bs';
import { Button } from '@/components';
import axios from 'axios';
import toast from 'react-hot-toast';

const inputStyle =
  'w-full focus-visible:outline-none focus-visible:shadow-inner focus-visible:bg-light-30 rounded-md placeholder-black focus-visible:placeholder-secondary-10';

const Security = () => {
  const store = new Cookies();
  const [active, setActive] = useState(store.get('lockable')?true: false);

  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [pinError, setPinError] = useState('');
  const [internalPin,setInternalPin]=useState('')
  const [showPIN, setShowPIN] = useState(false);



  const handlePinInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Filter input to allow only numbers and restrict to 6 digits
    const inputValue = e.target.value.replace(/\D/g, '').slice(0, 6);
    setPin(inputValue);
    if (inputValue.length === 6) {
      setPinError('');
    } else {
      setPinError('El PIN debe tener exactamente 6 dígitos');
    }
    };
    const handleCheck = () => {
        if (!active) {
            store.set('lockable', "true", { path: '/' })
            setActive(true)
        } else { 
            store.remove('lockable', { path: '/' })
        setActive(false)
    }
       
    }
    const handleOldPinInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        // Filter input to allow only numbers and restrict to 6 digits
        const inputValue = e.target.value.replace(/\D/g, '').slice(0, 6);
        setInternalPin(inputValue);
        if (inputValue.length === 6) {
            setPinError('');
        } else {
            setPinError('PIN must be exactly 6 digits');
        }
    };

  const handleConfirmPinInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Filter input to allow only numbers and restrict to 6 digits
    const inputValue = e.target.value.replace(/\D/g, '').slice(0, 6);
    setConfirmPin(inputValue);
    if (inputValue.length === 6) {
      setPinError('');
    } else {
      setPinError('PIN must be exactly 6 digits');
    }
    };
  
    useEffect(() => {
        const result = toast.promise(axios.get('/api/getDoctor/1'), {
            success: (response) => { setInternalPin(response.data?.pin); return ""},
            loading: "Cargando...",
            error:"No se pudo completar la solicitud"
        })
    },   [])

    const handlePinUpdateOrCreate = (pin: string) => {
        const result = toast.promise(axios.post('/api/updateUser',  { pin: pin } ), {
            success: (response) =>   response?.data?.msg,
            loading: "Cargando...",
            error: "No se pudo completar la solicitud"
        })
    }

  return (
    <div className="flex flex-col gap-y-6 py-6 px-16 w-full">
          <h1 className="font-bold tracking-tight text-3xl">Configuración de seguridad</h1>
          <form className="flex flex-col w-full gap-y-6 shadow-lg rounded-md p-16" onSubmit={(event) => { event.preventDefault() } }>
              <CheckSwitch isChecked={active} toggleSwitch={handleCheck} />

        {active && (
                  <div className="flex flex-col gap-y-4">
                      {internalPin?
          <label className="flex p-4 shadow rounded-lg" htmlFor="oldin">
              <input
                name="oldpin"
                type={`${showPIN ? 'text' : 'password'}`}
                onInput={handleOldPinInput}
                placeholder="PIN anterior"
                className={inputStyle}
              />
                          </label>:null}
            <label className="flex p-4 shadow rounded-lg" htmlFor="pin">
              <input
                name="pin"
                type={`${showPIN ? 'text' : 'password'}`}
                value={pin}
                onInput={handlePinInput}
                placeholder="PIN"
                className={inputStyle}
              />
            </label>
            <label className="flex p-4 shadow rounded-lg" htmlFor="confirmPin">
              <input
                name="confirmPin"
                type={`${showPIN ? 'text' : 'password'}`}
                value={confirmPin}
                onInput={handleConfirmPinInput}
                placeholder="Confirm PIN"
                className={inputStyle}
              />
            </label>
            {pinError && <p className="text-red-500">{pinError}</p>}
            <label htmlFor='showPin' className={`cursor-pointer flex items-center gap-x-2 font-semibold ${showPIN ?'text-secondary-50' : 'text-primary-50'}`}>
              <BsEye className={`${showPIN ? 'hidden' : 'visible'}`} />
              <BsEyeSlash className={`${showPIN ? 'visible' : 'hidden'}`} />
              <p className={`tracking-wide text-sm ${showPIN}`}>
                {showPIN ? 'Ocultar' : 'Mostrar'} PIN
                          </p>
                          <input type="checkbox" id="showPin" className="hidden" onChange={(e) => setShowPIN(e.target.checked)} />
            </label>
          </div>
              )}
              <Button text="Guardar" color="primary" size="big" action={() => { pin === confirmPin ? handlePinUpdateOrCreate(pin):null }} />
      </form>
    </div>
  );
};

export default Security;

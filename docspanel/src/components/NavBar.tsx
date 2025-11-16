'use client'
import Image from 'next/image'
import Link from 'next/link'
import Cookies from 'universal-cookie';
import React from 'react';
import { HiOutlineLockClosed } from 'react-icons/hi'
import { AiOutlineSetting } from 'react-icons/ai';

import { useRouter } from 'next/navigation'

import { usePathname } from "next/navigation"

const NavBar: React.FC = () => {

    const withPath = usePathname()
    const patients = withPath.includes('/patients')
    const settings = withPath.includes('/settings')

    const router = useRouter()
    const cookies = new Cookies();
    const isLockable = cookies.get('lockable') ? true : false



    const cookieCreate = () => {

        cookies.set('locked', 'true', { path: '/' })
        router.refresh()
    }

    const inactive = "border-2 border-primary-50 text-primary-50 hover:bg-primary-70 focus:bg-primary-70 hover:text-light-10 focus:text-light-10"
    const active = "bg-primary-50 text-light-10 hover:bg-primary-70 focus:bg-primary-70"

    return (
        <header className='h-[56px] w-full p-4 flex sticky top-0 z-50 bg-light-10 items-center justify-center sm:justify-between shadow-lg'>
            <div className='flex gap-x-2 items-center'>
                <Link href={'/'}>
                    <Image src='/logo.svg' alt="Logo" height={200} width={158} className='min-w-[200px]' />
                </Link>
                {isLockable &&
                    <button onClick={cookieCreate} className='hidden sm:block bg-primary-50 text-light-10 hover:bg-primary-70 focus:bg-primary-70 p-2 rounded-lg'>
                        <HiOutlineLockClosed size={18} />
                    </button>
                }
            </div>

            <div className="inline-flex items-center py-2 px-4">
                <ul className='hidden sm:flex gap-x-5 text-[#C6C7C8] items-center'>
                    <li className={`py-1 px-4 rounded-md font-semibold cursor-pointer ${patients ? active : inactive} `}>
                        <Link href={'/patients'}>
                            Pacientes
                        </Link>
                    </li>
                    <li className='hidden sm:block cursor-not-allowed'>
                        Agenda
                    </li>
                    <li className='hidden sm:block cursor-not-allowed'>
                        Redes
                    </li>
                    <li>
                        <Link href={'/settings'} className={`block p-1 rounded-md border ${settings ? active : inactive} `}>
                            <AiOutlineSetting size={22} />
                        </Link>
                    </li>
                </ul>
            </div>
        </header>
    )
}

export default NavBar
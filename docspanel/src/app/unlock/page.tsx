'use client'
import PinInputs from "@/components/PinInputs";
import Image from "next/image"

import { useSession } from "next-auth/react";



const Unlock = () => {

    const { data: session } = useSession()

    return (
        <section className="flex flex-col md:flex-row justify-center items-center gap-y-6 text-lg font-semibold tracking-tight text-zinc-700 w-full">
            {/* Mobile Image */}
            <div className="pt-12 md:hidden">
                <Image src='/imgs/padlock.png' alt="Unlock" width={139} height={139} />
            </div>


            <div className="px-6">
                <div>
                    <h1>
                        Hola, Dr {session?.user?.name}
                        <br />
                        Ingresa tu pin de seguridad para desbloquear
                    </h1>
                </div>
                <PinInputs />
            </div>

            {/* Desktop Image */}
            <div className="pt-12 hidden md:block">
                <Image src='/imgs/lockbig.svg' alt="Unlock" width={351} height={351} />
            </div>
        </section>
    )
}

export default Unlock
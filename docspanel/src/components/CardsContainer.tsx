/*  Contenido del formulario client*/
'use client'
import RecordsCard from "@/components/RecordsCard"
import Modal from "@/components/Modal"

import RecordsImage from "@/components/RecordsImage"
import CategoryCard from "@/components/CategoryCard"

import { HiOutlineSquares2X2 } from "react-icons/hi2"
import { TiDocumentText } from "react-icons/ti"
import { FiPlusSquare } from "react-icons/fi"
import { FaRegCopy } from "react-icons/fa"

import { Button, LinkButton } from "@/components"
import { useState, useCallback } from 'react'
import { usePathname } from 'next/navigation'
import { AiOutlineEye } from "react-icons/ai"
import toast from "react-hot-toast"

type recordCountType = {
    [key: string]: number,
    morbidantecedent: number,
    exam: number,
    vaccine: number,
    allergy: number,
    surgery: number,
    prescription: number
}


interface listRecordsType {
    exam: Object[],
    vaccine: Object[],
    allergy: Object[],
    prescription: Object[],
    morbidantecedent: Object[],
    surgery: Object[]
};
interface CardsContainerProps {
    listRecord: listRecordsType,
    recordCount: recordCountType
    listDrugs: any
}

const CardsContainer: React.FC<CardsContainerProps> = ({ listRecord, recordCount, listDrugs }) => {

    const [cardsVisibilty, setCardsVisibility] = useState({
        exam: false,
        vaccine: false,
        allergy: false,
        prescription: false,
        morbidantecedent: false,
        surgery: false,
        other: false
    })
    const pathName = usePathname()
    const [clipboard, setClipboard] = useState([""])
    const [textToCopy, setTextToCopy] = useState("")
    const [modalShow, setModalShow] = useState(false)

    type ToggleHandler = (cat: string) => string;
    toast.dismiss()
    const toggle = useCallback((category: keyof typeof cardsVisibilty, value: boolean): void => {
        const cardsVisibiltyShadow = { ...cardsVisibilty }
        cardsVisibiltyShadow[category] = value
        setCardsVisibility(cardsVisibiltyShadow)
    }, [cardsVisibilty, setCardsVisibility])

    const handleToClipboard = useCallback((content: string, value: boolean): void => {
        if (value) {
            const shadowClipboard = clipboard
            if (!clipboard.includes(content))
                setClipboard((clipboard) => [...shadowClipboard, content])
        } else {

            const shadowClipboard = clipboard
            setClipboard((clipboard) => shadowClipboard.filter(x => x != content))
        }
    },
        [clipboard, setClipboard])

    /*Nota: Refactorizar y cambiar toda la logica a fuera del modal*/
    const handleCopy = useCallback((): void => {
        let textBuffer = ""
        clipboard.map((item) => {
            textBuffer = textBuffer + item
        })
        setTextToCopy(textBuffer)
        navigator.clipboard.writeText(textBuffer).then(() => { }, () => { })
    }, [clipboard, setTextToCopy])

    const VisibleCount = Object.values(cardsVisibilty).filter(item => item === true).length
    const TotalRegister = Object.values(recordCount).filter(item => item > 0).length + listDrugs.length;

    const toggleAllRegisters = useCallback((value: boolean): void => {
        const cardsVisibiltyShadow = { ...cardsVisibilty }
        Object.keys(cardsVisibiltyShadow).forEach((el) => cardsVisibiltyShadow[el as keyof (typeof cardsVisibilty)] = (el != 'other') && recordCount[el as keyof (typeof cardsVisibilty)] > 0 && value)
        setCardsVisibility(cardsVisibiltyShadow)
    }, [cardsVisibilty, setCardsVisibility, recordCount])

    return (<section className="w-full flex flex-col">

        {/* Seccion Abajo */}
        <div className="h-full p-4 flex flex-col gap-y-4">

            <div className="flex justify-between">
                <div>
                    <LinkButton link={pathName + '/new-record'} color="primary" size="big" text="Agregar registro" lIcon={<FiPlusSquare size={18} />} />

                </div>

                <div className="flex gap-x-[40px] items-center">
                    <div>
                        {/*<Button color="primary" size="big" text="Copiar información seleccionada"  lIcon={<FaRegCopy size={16} />} />*/}

                        <Modal show={true} data={textToCopy} handleCopy={handleCopy}>
                        </Modal>
                    </div>

                    {/* <div className="flex gap-x-3">
                        <div>
                            <HiOutlineSquares2X2 size={24} color='#0D6EFD' />
                        </div>

                        <div className="w-[2px] bg-light-70">
                        </div>

                        <div>
                            <TiDocumentText size={24} color='#565E64' />
                        </div>
                    </div> */}
                </div>
            </div>
            {/*Records' Status*/}

            {/** RecordsImage component goes below **/}
            {/** RecordsImage component goes here **/}
            {/** RecordsImage component goes above **/}


            {/* Bloque de categorías */}
            <div className="flex flex-col gap-y-4">
                <div className="flex flex-col gap-y-4">
                    <div className="flex gap-x-4 items-center">
                        <div className="text-secondary-70 text-xs font-medium tracking-wide whitespace-nowrap">Categor&iacute;as Ocultas ({TotalRegister - VisibleCount})</div>
                        <div className="bg-light-70 w-full h-0.5"></div>
                        <div className={`${cardsVisibilty.other ? 'text-[#959596] cursor-not-allowed' : 'text-primary-30 cursor-pointer hover:text-primary-70'} whitespace-nowrap text-md tracking-tight font-semibold flex gap-x-2 items-center`}>
                            <AiOutlineEye />
                            {!(Object.keys(cardsVisibilty).filter(el => cardsVisibilty[el as keyof (typeof cardsVisibilty)]).length) ? <p onClick={() => toggleAllRegisters(true)}>Mostrar todas las categorías</p> : <p onClick={() => toggleAllRegisters(false)}>Ocultar todas</p>}
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {Object.keys(recordCount).reverse().map((recordType) => (
                            <CategoryCard
                                key={recordType}
                                name={recordType}
                                nRecords={recordCount[recordType]}
                                toggle={toggle}
                                isVisible={cardsVisibilty[recordType as keyof (typeof cardsVisibilty)]}
                            />
                        ))}
                    </div>
                </div>

            </div>
            <div className="flex flex-col gap-y-4">
                <div className="flex gap-x-4 items-center">
                    <div className="text-secondary-70 text-xs font-medium tracking-wide whitespace-nowrap">Categor&iacute;as Visibles ({VisibleCount })</div>
                    <div className="bg-light-70 w-full h-0.5"></div>
                </div>

                <div className="flex flex-col md:flex-wrap md:flex-row gap-4">
                    <RecordsCard title='Antecedente mórbido' close={() => toggle('morbidantecedent', false)} show={cardsVisibilty.morbidantecedent} category='diagnose' change={handleToClipboard} records={listRecord.morbidantecedent as { [key: string]: string; }[]} />
                    <RecordsCard title='Examenes' close={() => toggle('exam', false)} show={cardsVisibilty.exam} category='exam' change={handleToClipboard} records={listRecord.exam as { [key: string]: string; }[]} />
                    <RecordsCard title='Alergias' close={() => toggle('allergy', false)} show={cardsVisibilty.allergy} category='sustance' change={handleToClipboard} records={listRecord.allergy as { [key: string]: string; }[]} />
                    <RecordsCard title='Vacunas' close={() => toggle('vaccine', false)} show={cardsVisibilty.vaccine} category='name' change={handleToClipboard} records={listRecord.vaccine as { [key: string]: string; }[]} />
                    <RecordsCard title='Cirugía' close={() => toggle('surgery', false)} show={cardsVisibilty.surgery} category='surgery' change={handleToClipboard} records={listRecord.surgery as { [key: string]: string; }[]} />
                    <RecordsCard title='Receta' close={() => toggle('prescription', false)} show={cardsVisibilty.prescription} category='id' change={handleToClipboard} records={listRecord.prescription as { [key: string]: string; }[]} />

                </div>
            </div>
            {(listDrugs.length || null) &&
                <div className="flex flex-col gap-y-4">
                    <div className="flex gap-x-4 items-center">

                        <div className="text-secondary-70 text-xs font-medium tracking-wide whitespace-nowrap">Fármacos agregados por paciente: ({listDrugs.length})</div>
                        <div className={`${cardsVisibilty.other ? 'text-[#959596] cursor-not-allowed' : 'text-primary-50 cursor-pointer'} flex gap-x-2 items-center`}>
                            <AiOutlineEye />
                            {!cardsVisibilty.other ? <p onClick={() => toggle('other', true)}>Mostrar</p> : null}
                        </div>
                        <div className="bg-light-70 w-full h-0.5"></div>
                    </div>
                    <RecordsCard title='Receta' close={() => toggle('other', false)} show={cardsVisibilty.other} category='id' change={() => { }} records={listDrugs as { [key: string]: string; }[]} />
                    <div className="flex flex-col md:flex-wrap md:flex-row gap-4">

                    </div>
                </div>
            }
        </div>
        <RecordsImage show={VisibleCount === 0} first={(VisibleCount === 0 && TotalRegister === 0)} />
    </section>)
}

export default CardsContainer
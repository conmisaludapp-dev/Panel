'use client'
import { AiOutlineEye } from "react-icons/ai"

const categoryNames: {
    [key: string]: string
} = {
    morbidantecedent: "Antecedente mórbido",
    exam: "Examenes",
    allergy: "Alergias",
    vaccine: "Vacunas",
    surgery: "Cirugía",
    prescription: "Prescripciones"
};

interface CategoryProps {
    name?: string
    nRecords?: number
    toggle: any
    isVisible:boolean
}

const CategoryCard: React.FC<CategoryProps> = ({ name, nRecords = 0, toggle, isVisible=false }) => {
    const categoria = categoryNames[name as keyof typeof categoryNames]
    const isEnabled = nRecords > 0

    return (

        <div aria-disabled={isVisible} className={`p-4 flex rounded-md border-2 border-l-4 ${categoria === 'Alergias' && nRecords ? 'border-secondary-10 border-l-danger-10' : 'border-secondary-10'} justify-between`} onClick={() => { toggle(name, isEnabled) }}>
            <p>
                {categoria}
            </p>

            <div className="flex gap-x-2 items-center">
                <p>{nRecords}</p>
                <div className={`${!nRecords||isVisible ? 'text-[#959596] cursor-not-allowed' : 'text-primary-50 cursor-pointer'} flex gap-x-2 items-center`}>
                    <AiOutlineEye />
                    {isEnabled ? <p>Mostrar</p> : null}
                </div>
            </div>
        </div>
    )
}

export default CategoryCard
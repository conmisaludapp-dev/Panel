import Image from "next/image"
interface RecordsImageProps {
    show: boolean
    first: boolean
    
}

const RecordsImage: React.FC<RecordsImageProps> = ({ show, first }) => {

    if (!show)
        return(null)
    return (
        <>  {!first?
            <div className="flex gap-x-4 justify-center items-center">
                <h1 className="text-secondary-70 text-sm sm:text-lg tracking-normal md:text-2xl font-semibold md:tracking-tight">
                    Este paciente tiene registros ocultos.<br />Debes presionar en el botón “Mostrar”<br /> en la sección de arriba<br />para visualizar la información.
                </h1>
                <Image src="/imgs/privaterecords.svg" width={274} height={274} alt="Paciente sin registros" />
            </div>
            :
             <div className="flex gap-x-4 justify-center items-center">
                <h1 className="text-secondary-70 text-2xl font-semibold tracking-tight">
                    Este paciente no tiene ningún tipo de registros.
                    <br />Puedes agregar uno aquí
                </h1>
                <Image src="/imgs/saverecords.svg" width={274} height={274} alt="Paciente sin registros" />
            </div>}

        </>
    )
}

export default RecordsImage
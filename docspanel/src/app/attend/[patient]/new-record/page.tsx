import React from 'react'

import { LinkButton } from '@/components'
import Link from 'next/link'

const NewRecord = async ({ params }: { params: { patient: string } }) => {

  return (
    <div className='w-full flex flex-col'>
      <div className='py-14 flex justify-center'>
        <div className='flex flex-col gap-y-7 min-w-[480px] justify-center'>
          <div className='flex w-full justify-between items-center'>
            <h1 className='text-lg font-semibold'>Seleccione una categor&iacute;a</h1>
                      <Link href={`/attend/${params.patient}`} className='justify-self-end py-1 rounded-lg px-2 border-2 border-light-50 font-bold hover:border-secondary-90 hover:text-light-50 hover:bg-secondary-90'>
              <p>X</p>
            </Link>
          </div>
                  <LinkButton link={`${`/attend/${params.patient}`}/new-record/antecedente-morbido`} color='primary' size='big' text='Antecedente mórbido' />
                  <LinkButton link={`${`/attend/${params.patient}`}/new-record/alergia`} color='primary' size='big' text='Alergia' />
                  <LinkButton link={`${`/attend/${params.patient}`}/new-record/examen`} color='primary' size='big' text='Examen' />
                  <LinkButton link={`${`/attend/${params.patient}`}/new-record/cirugia`} color='primary' size='big' text='Cirugía' />
                  <LinkButton link={`${`/attend/${params.patient}`}/new-record/receta`} color='primary' size='big' text='Receta Médica' />
                  <LinkButton link={`${`/attend/${params.patient}`}/new-record/vacuna`} color='primary' size='big' text='Vacuna' />
        </div>
      </div>
    </div>
  )
}

export default NewRecord
import PatientInfo from '@/components/PatientInfo'
import type { Metadata } from 'next'
import { prisma } from '@/client'
import { useRouter } from 'next/router'

export const metadata: Metadata = {
  title: 'ConMiSalud - Atendiendo',
  description: 'Atendiendo paciente',
}

export default async function AttentionLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: {
    patient: string
  }
}) {

  const patient = await prisma.user.findUnique({
    where: {
      id: params.patient
    },
    include: {
      patient: true
    }
  })


  return (
    <div className='w-full'>
      <PatientInfo user={patient} />
      {children}
    </div>
  )
}
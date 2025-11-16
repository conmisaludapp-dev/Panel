import type { Metadata } from 'next'


export const metadata: Metadata = {
    title: 'ConMiSalud - Atendiendo',
    description: 'Atendiendo paciente',
}

export default async function RecordLayout({
    children,
}: {
    children: React.ReactNode
}) {
    
    return (
        <div className='w-full'>    
            {children}
        </div>
    )
}

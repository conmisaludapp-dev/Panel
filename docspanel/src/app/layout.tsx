import './globals.css'
import type { Metadata } from 'next'

// Fonts
import { Poppins } from 'next/font/google'

// Components 
import NavBar from '@/components/NavBar'
import SideBar from '@/components/SideBar'
import Provider from './context/AuthContext'

import ToasterContext from './context/ToasterContext'

const inter = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600']
})

export const metadata: Metadata = {
  title: 'ConMiSalud - Panel de Médicos',
  description: 'Accede fácilmente al historial médico de tus pacientes',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {



  return (
    <html lang="es">
      <body className={`${inter.className} flex flex-col w-full relative`}>
        <Provider>
          <ToasterContext />
          <NavBar />
          <main className='flex relative flex-grow-1 h-full'>
            <SideBar />
            <div className='flex flex-grow-1'>
              {children}
              {/* <SignOut /> */}
            </div>
          </main>
        </Provider>
      </body>
    </html>
  )
}

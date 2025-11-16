/* Client -Side component con la data correspondiente al scaneo de QR, te odio Jonatahn */
'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from "next/image"
import Link from "next/link"
import QRCode from 'react-qr-code'

type ScanQRProps = {
  url: string
}

const ScanQR: React.FC<ScanQRProps> = ({ url }) => {


	const router=useRouter()
  useEffect(() => {

    const eventSource = new EventSource('/api/events');

    eventSource.onmessage = (e) => {
      eventSource.close()
      router.push('/attend/' + e.data)
    };
    return () => {
      eventSource.close();
    };
  }, [router]);

  // compute a short human-friendly code (last 6 characters of the id)
  const urlParts = url.split('/').filter(Boolean)
  const lastSegment = urlParts[urlParts.length - 1] || ''
  const shortCode = lastSegment.slice(-6)



  return (
    <div className="flex justify-center items-center w-[350px] h-[350px] min-w-[280px]">

      {/* <Image className="absolute min-w-[287px] mx-auto object-contain" src={'/imgs/QRImage.png'} alt="Scan QR" fill /> */}
      <div className='shadow-md p-4 rounded-lg'>
        <QRCode
          value={url}
          bgColor={'#FFFFFF'}
          fgColor={'#000000'}
          size={140}
        />

      </div>
      <div className="ml-4 text-center">
        <div className="text-sm text-zinc-600">Código (pégalo en la app paciente):</div>
        <div className="font-mono mt-1 text-lg">{shortCode}</div>
        <div className="text-xs text-zinc-500 mt-2 break-all">{url}</div>
      </div>

    </div>
  );

}
export default ScanQR;
'use client'
import Image from 'next/image'
import Link from 'next/link'

import { HiDocumentText } from 'react-icons/hi'

export type Pic = {
	url: string
}
interface PicsPreviewProps {
	listPics: Pic[],
}
const PicsPreview: React.FC<PicsPreviewProps> = ({ listPics }) => {

	return (
		<div className={`${listPics.length === 0 ? 'hidden' : 'flex flex-col'} items-center border-dotted border-2 p-4 gap-y-2`}>
			<h2 className=''>Archivos adjuntos</h2>
			<div className='flex gap-x-3'>
				{listPics.map((item, index) => (
					<Link key={index} href={item.url} target="_blank" className='flex'>
						<div className='flex flex-col items-center justify-between p-2 shadow rounded-lg gap-y-2'>
							{!item.url.endsWith('.pdf') ? <Image src={item.url} alt="Examen" width={120} height={120} ></Image> : <HiDocumentText size={110} color='#0D6EFD' />}
							<p className='text-primary-10'>
								{`${item.url.slice(item.url.lastIndexOf('/') + 1).slice(0, -30)}...${item.url.slice(item.url.length - 4)}`}
							</p>
						</div>
					</Link>
				))}
			</div>
		</div>)

}
export default PicsPreview

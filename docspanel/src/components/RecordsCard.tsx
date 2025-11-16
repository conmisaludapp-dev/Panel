'use client'
import Link from "next/link"
import { FiChevronRight, FiChevronDown } from "react-icons/fi"
import { BsEyeSlash } from "react-icons/bs"
import { useState } from "react"
import { HiDocumentText } from 'react-icons/hi'
import RecordModal from "./RecordModal"

type RecordCardProps = {
	title: string
	category: string
	records: {
		[key: string]: string
	}[]
	change?: (value: string, add: boolean) => void
	close?: () => void
	show: boolean
}


const RecordsCard: React.FC<RecordCardProps> = ({ title, category, records, change, show, close }: RecordCardProps) => {

	const [isCollapsed, setIsCollapsed] = useState<boolean[]>(records.map(() => false))
	const [showRecordModal, setShowRecordModal] = useState(false)
	const [selectedID,setSelectedID]=useState("")
	const toggleColapse = (index: number) => {
		let arr = [...isCollapsed]
		arr[index] = !arr[index]
		setIsCollapsed(arr)

	}
	/*Convertir record a objeto imprimible*/

	function isValidDate(date: any) {
		return date && Object.prototype.toString.call(date) === "[object Date]" && !isNaN(date);
	}
	const recordToStringArray = (record: any) => {
		const keys = Object.keys(record).filter(x => !(x.includes('id') || x.includes('recordId')))
		let output: string[] = []
		for (const key of keys) {
			if (key == 'pictures')
				output.push(record[key].map((picture: any) => picture?.url).join('\n'))
			else
				if (key === 'drugs')
					output.push(record[key].map((drug: Record<string, any>) => drug.name + " " + drug.dose + " " + drug.frecuency + " por " + drug.duration).join('\n'))
				else
					if (isValidDate(record[key]))
						output.push(record[key]?.toLocaleDateString())
					else
						output.push(record[key]?.toString())
		}
		return output

	}


	/* Covertir records a string, hold your horses... */
	const recordsToString = (records: any, title: string) => {
		const keys = Object.keys(records[0]).filter(x => !(x.includes('id') || x.includes('recordId')))
		let output = title + "\n"
		for (const record of records)
			for (const key of keys) {
				if (key === 'drugs')
					output = output + record[key].map((drug: Record<string, any>) => drug.name + " " + drug.dose + " " + drug.frecuency + " por " + drug.duration).join('\n')
				else
					if (isValidDate(record[key]))
						output = output + record[key].toLocaleDateString() + "\n"
					else
						output = output + record[key] + "\n"

			}
		return output
	}
	const handleShowRecordModal = (id:string) => {
		setSelectedID(id)
		setShowRecordModal(true)
	}

	if (show === false) return (null)

	/*Mostrar un id por registro, fines funcionales*/
	/*Eliminar el ID y que el se;or nos proteja */
	const Content = recordsToString(records, title)// "ID:" + records[0]?.id.slice(-4) + "\n\n" +
		

	return (
		<div className="flex-grow md:min-w-[32%] 2xl:min-w-[24%]">
			<RecordModal show={showRecordModal} recordID={selectedID} handleClose={() => setShowRecordModal(false)}></RecordModal>
			<div className={`p-4 flex flex-col gap-y-2 rounded-md border border-l-8 border-secondary-10 ${title === 'Alergias' ? 'border-l-danger-10' : 'border-l-primary-10'} justify-between`}>
				<div className="flex justify-between">
					<p className="text-secondary-50 text-xs font-normal tracking-wide">
						{title} {/** Título de la categoría **/}
					</p>
					<p className="text-xs font-medium text-secondary-90 tracking-wide">
						{records?.length}
					</p>
				</div>
				<div className="overflow-auto flex-grow">
					{
						Object.keys(records).map((items, index) => {

							return (
								<div key={index} className="py-2 flex flex-col border-b border-gray-200 cursor-pointer gap-y-2">
									<div className="flex justify-between items-center" onClick={() => toggleColapse(index)}>
										<p>{category === 'id' ? "Receta " + index + 1 : records[Number(items)][category]}</p>
										{isCollapsed[index] ? <FiChevronRight /> : <FiChevronDown />}
									</div>
									<div className={`${isCollapsed[index] ? 'h-0 overflow-hidden' : ''} transition-height ease-in-out duration-300 px-1 text-sm text-secondary-30 tracking-tight line-break`}>
										{recordToStringArray(records[Number(items)]).map((item, index) => {
											if (item?.includes('http')) {
												return <div key={index} className="flex gap-x-2"> {item.split('\n').map((item, index) => <Link href={item} key={index} className="block shadow-md hover:bg-light-50 hover:shadow-inner rounded-xl" target='_blank'><HiDocumentText size={60} color='#0D6EFD' /></Link>)}</div>
											}
											else {
												return (<p key={index}>{item}</p>)
											}
										})}
									</div>
									<div className={`${isCollapsed[index] ? 'h-0 overflow-hidden' : ''} transition-height ease-in-out duration-300 px-1 text-primary-50 text-sm tracking-tight`}>
										
										<div>
											<p onClick={()=>handleShowRecordModal(records[Number(items)].id)}>Ver m&aacute;s</p>
										</div>
									</div>
								</div>
							)
						}
						)
					}
				</div>
				<div className="flex justify-between">
					<div>
						<label htmlFor={`seleccionar-${category}-${records[0]?.id.slice(-4)}`} className="flex gap-x-2 items-center">
							<input id={`seleccionar-${category}-${records[0]?.id.slice(-4)}`} name="seleccionar" type="checkbox" onChange={(e) => { change?.(Content, e.target.checked) }} />
							Seleccionar
						</label>
					</div>
					<div onClick={close} className="flex items-center gap-x-2 text-primary-30 cursor-pointer">
						<BsEyeSlash />
						<p>Ocultar</p>
					</div>
				</div>
			</div>
		</div>
	)
}

export default RecordsCard
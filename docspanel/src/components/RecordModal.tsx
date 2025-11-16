'use client'
import { useCallback, useEffect, useState } from 'react';
import { Button } from '@/components';
import { FaRegCopy } from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import { useRouter, usePathname } from 'next/navigation'
type RecordModalProps = {
	handleClose?: () => void;
	show: boolean;
	recordID: string;
};

const Modal: React.FC<RecordModalProps> = ({ handleClose, show,recordID }) => {

	const showHideClassName = show ? 'bg-[rgba(0,0,0,0.6)] fixed inset-0 flex items-center justify-center z-50 overflow-auto' : 'modal hidden';
	const [data, setData] = useState<any>({})
	const [text, setText] = useState("")
	const router = useRouter()
	const withPath= usePathname()
	const appointment = [
		{ key: 'review', displayName: "Observaciones de la consulta" },
	]
	const record = [
		{ key:'review',displayName: "Observaciones de la consulta" },
		{ key: 'doctor', displayName: "Doctor" }
	]
	const morbidantecedent = [
		{ key: 'diagnose', displayName: "Antecedente" },
		{ key: 'diagnoseDate', displayName: "Diagnosticado el" },
		{ key: 'status', displayName: "Estado" },
	]
	const allergy = [
		{ key: 'sustance', displayName: "Alergia" },
		{ key: 'diagnoseDate', displayName: "Diagnosticado el" },		
		{ key: 'reaction', displayName: "Reaccion" },
	]
	const exam = [
		{ key: 'exam', displayName: "Examen" },
		{ key: 'results', displayName: "Resultados" },
		
	]
	const surgery = [
		{ key: 'surgery', displayName: "Cirugia" },
		{ key: 'motive', displayName: "Motivo" },
		{ key: 'doneOn', displayName: "Realizado el" },
		{ key: 'responsible', displayName: "Responsable" },
		{ key: 'results', displayName: "Resultados" },
	]

	const drug = [
		{ key: 'name', displayName: "Farmaco" },
		{ key: 'frecuency', displayName: "Indicaciones" },
		{ key: 'dose', displayName: "Dosis" },
		{ key: 'duration', displayName: "Duracion del tratamiento" },
		{ key: 'observations', displayName: "Notas" },
	]
	const vaccine = [
		{ key: 'name', displayName: "Vacuna" },
		{ key: 'administrationDate', displayName: "Administrada el" },
	]


	function isValidDate(date: any) {
		return date && Object.prototype.toString.call(date) === "[object Date]" && !isNaN(date);
	}
	function objectToString(obj:any, keys:any) {
		let output = "";
		for (const key of keys) {
			if (obj.hasOwnProperty(key.key) && obj[key.key]) {
				if (isValidDate(obj[key.key]))
					output += `${key.displayName}: ${obj[key.key].toLocaleDateString()}\n`;
				else
					output += `${key.displayName}: ${obj[key.key]}\n`;
			}
		}
		return output.trim();
	}
	const renderRecord = useCallback((data: any) => {
		let output = "";
		output = objectToString(data, record)+'\n'
		if (data.morbidantecedent)
			output = output + (objectToString(data.morbidantecedent, morbidantecedent))
		if (data.allergy)
			output = output + (objectToString(data.allergy, allergy))
		if (data.exam)
			output = output + (objectToString(data.exam, exam))
		if (data.surgery)
			output = output + (objectToString(data.surgery, surgery))
		if (data.prescription)
			data.prescription?.drugs.forEach((item: any) => output = output + (objectToString(item, drug)))
		if (data.vaccine)
			output = output + (objectToString(data.vaccine, vaccine))
		setText(output)
	// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [])

	useEffect(() => {
		if (recordID.length>0)
		toast.promise(axios.get('/api/getRecord/' + recordID), {
			success: (data: any) => {
				renderRecord(data?.data)
				setData(data?.data)
				return null
			},
			loading: "",
			error:null
		})
	}, [recordID, renderRecord])
	const handleEdit = useCallback(() => {
		console.log(data)
		if (!data)
			return
		if (data.morbidantecedent)
			router.push(`${withPath}/${recordID}/antecedente-morbido/`,data)
		if (data.allergy)
			router.push(`${withPath}/${recordID}/alergia/`,data)
		if (data.exam)
			router.push(`${withPath}/${recordID}/examen/`,data)
		if (data.surgery)
			router.push(`${withPath}/${recordID}/surgery/`,data)
		if (data.prescription)
			router.push(`${withPath}/${recordID}/receta/`,data)
		if (data.vaccine)
			router.push(`${withPath}/${recordID}/vacuna/`,data)
	}, [data, router, withPath, recordID])
	return (
		<div>
			<div className={showHideClassName}>
				<div className="p-6 w-11/12 sm:w-3/4 md:w-2/3 lg:w-1/2 xl:w-1/3 bg-white rounded-lg shadow-lg line-break flex flex-col gap-y-3">
					<p >{text}</p>
					<Button text="Editar" color="success" size="big" action={handleEdit} />
					<Button text="Cerrar" color="primary" size="big" action={handleClose} />					
				</div>
			</div>
		</div>
	);
};

export default Modal;

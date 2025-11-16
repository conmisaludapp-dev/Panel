'use client'
import { Button } from '@/components'
import React, { useEffect, useState } from 'react'

import toast from 'react-hot-toast'
import axios, { AxiosError } from 'axios'
import { useRouter } from 'next/navigation'

const MorbidHistory = ({ params }: { params: { patient: string,record:string, data:any } }) => {
	const [currentDate, setCurrentDate] = useState('');
	const [disable, setDisable] = useState(false);
	const router = useRouter();
	const record = params.record
	useEffect(() => {
		setCurrentDate(new Date().toLocaleDateString());
	}, []);

	const [data, setData] = useState({
		diagnose: '',
		diagnoseDate: '',
		status: '',
		patient: params.patient,
		observations: '',
	});

	const [suggestions, setSuggestions] = useState([]);

	const handleSuggestionClick = (suggestion: string, code: string) => {
		// Set the selected suggestion to fill the input field
		setData({ ...data, diagnose: `${suggestion} (${code})` });
		// Clear suggestions
		setSuggestions([]);
	};
	useEffect(() => {
		if (record.length > 0)
			toast.promise(axios.get('/api/getRecord/' + record), {
				success: (data: any) => {
					setData({ ...data?.data.morbidantecedent, diagnoseDate: new Date(data?.data.morbidantecedent.diagnoseDate).toISOString().split('T')[0], observations: data?.data.observations, patient: params.patient, })
					return null
				},
				loading: "",
				error: null
			})
	}, [])

	const handleDiagnoseChange = (input: string) => {
		// Check if input has at least 3 characters to trigger autocomplete
		if (input.length >= 3) {
			// Fetch the JSON data from the public directory
			axios
				.get('/cie10_obj.json') // Relative path to the JSON file
				.then((response) => {
					const cie10Data: Record<string, string> = response.data;
					// Filter data based on user input (code or name) from "cie10-obj.json"
					const filteredSuggestions = Object.entries(cie10Data).filter(
						([code, name]) => {
							return (
								code.toLowerCase().includes(input.toLowerCase()) ||
								name.toLowerCase().includes(input.toLowerCase())
							);
						}
					) as never[];
					// Set the filtered suggestions
					setSuggestions(filteredSuggestions);
				})
				.catch((error: AxiosError) => {
					console.error('Error fetching JSON file:', error);
				});
		} else {
			setSuggestions([]); // Clear suggestions when input is less than 3 characters
		}
	};

	const createRecord = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		if (disable) return;
		setDisable(true);

		if (!data.status) {
			data.status = 'Estado no especificado'
		}
		if (!data.diagnoseDate) {
			data.diagnoseDate = new Date().toISOString().slice(0, 10)
		}

		// toast.loading('Cargando...');
		await axios
			.post('/api/createRecord', data)
			.then(() => {
				setData({
					diagnose: '',
					diagnoseDate: '',
					status: '',
					observations: '',
					patient: params.patient,
				});
				toast.success('Guardado! Redireccionando...');
				setTimeout(() => {
					router.refresh()
					router.push(`/attend/${params.patient}`)
				}, 600);
			})
			.catch((err) => {
				toast.error('Ha ocurrido un error. Intente nuevamente');
			})
	};

	const goingBack = () => {
		router.back();
	};

	return (
		<div className="p-6 w-full flex flex-col gap-y-4">
			<div className="flex justify-between items-center">
				<p>Hoy es {currentDate}</p>
				<Button
					text="Salir sin guardar"
					color="disabled"
					size="big"
					action={goingBack}
				/>
			</div>

			<div className="">
				<div className="flex flex-col gap-y-4">
					<div className="flex flex-col gap-y-2">
						<h1 className="text-zinc-700 text-2xl font-medium tracking-tight">
							Antecedente mórbido
						</h1>
						<p className="text-secondary-50 text-sm font-normal tracking-tight">
							La planilla recopila información sobre las visitas médicas.
							Facilita el seguimiento de la atención médica y ayuda a mantener
							un historial médico coherente y detallado.
						</p>
					</div>
					<form onSubmit={createRecord} className="flex flex-col gap-y-4">
						<label className="flex flex-col">
							Dianóstico *
							<input
								className="border border-neutral-400 rounded-lg py-3 px-4"
								required
								type="text"
								onChange={(e) => {
									const inputValue = e.target.value;
									setData({ ...data, diagnose: inputValue });
									handleDiagnoseChange(inputValue);
								}}
								value={data.diagnose}
								placeholder="Indicar antecedente mórbido"
							/>
							{suggestions.length > 0 && (
								<div className="suggestions mt-2 flex flex-col gap-y-1">
									{suggestions.map(([code, name]) => (
										<div
											key={code}
											className="hover:bg-primary-30 hover:text-light-30 border-b border-b-light-50 suggestion cursor-pointer text-primary-500 hover:bg-primary-100 py-2 px-3 rounded-md"
											onClick={() => handleSuggestionClick(name, code)}
										>
											{name} ({code})
										</div>
									))}
								</div>
							)}

						</label>
						<label className="flex flex-col">
							¿Desde cuándo presenta esta enfermedad o condición?
							<input
								className="border border-neutral-400 rounded-lg py-3 px-4"
								type="date"
								onChange={(e) => setData({ ...data, diagnoseDate: e.target.value })}
								value={data.diagnoseDate}
								placeholder="Indicar fecha de padecencia"
							/>
						</label>
						<label className="flex flex-col">
							Estado
							<input
								className="border border-neutral-400 rounded-lg py-3 px-4"
								type="text"
								onChange={(e) => setData({ ...data, status: e.target.value })}
								value={data.status}
								placeholder="Estado de la enfermedad"
							/>
						</label>
						<label className="flex flex-col">
							Observaciones adicionales
							<textarea
								className="border border-neutral-400 rounded-lg py-3 px-4"
								onChange={(e) => setData({ ...data, observations: e.target.value })}
								value={data.observations}
								rows={4}
								cols={50}
							/>
						</label>
						<Button text="Guardar" color="primary" size="big" disable={disable} />
					</form>
				</div>
			</div>
		</div>
	);
};

export default MorbidHistory;

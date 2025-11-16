'use client'
import { useState } from 'react';
import { Button } from '@/components';
import { FaRegCopy } from 'react-icons/fa';

type ModalProps = {
	handleClose?: () => void;
	show: boolean;
	children: React.ReactNode;
	data: any;
	handleCopy?: () => void
};

const Modal: React.FC<ModalProps> = ({ handleClose, show, children, data, handleCopy }) => {
	const [showModal, setShowModal] = useState(false);

	const showHideClassName = showModal ? 'bg-[rgba(0,0,0,0.6)] fixed inset-0 flex items-center justify-center z-50 overflow-auto' : 'modal hidden';

	return (
		<div>
			<Button color="primary" size="big" text="Copiar selección" action={() => {
				handleCopy?.()
				setShowModal(true)
			}} lIcon={<FaRegCopy size={16} />} />
			<div className={showHideClassName}>
				<div className="p-6 w-11/12 sm:w-3/4 md:w-2/3 lg:w-1/2 xl:w-1/3 bg-white rounded-lg shadow-lg line-break flex flex-col gap-y-9">
					<p >{data}</p>
					<Button text="Cerrar" color="primary" size="big" action={() => setShowModal(false)} />
				</div>
			</div>
		</div>
	);
};

export default Modal;

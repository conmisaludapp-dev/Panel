'use client'
import React, { useEffect } from 'react';

import { useRouter } from 'next/navigation';

const Settings = () => {
	const router = useRouter()

	useEffect(() => {
		router.replace('settings/account')
	}, [router] )

};

export default Settings;

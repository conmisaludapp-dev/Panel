'use client'
import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Cookies from 'universal-cookie'

const Proxy = () => {
	const router = useRouter()
	const [reload,setReload]=useState(false)

	useEffect(() => {
		const store = new Cookies()
		const revalidating = store.get('revalidating')

		if (revalidating) {
			store.remove('revalidating')
			router.replace('/settings/account')
		}
		else {
			store.set('revalidating',"true")
			setReload(true)
			console.log("should've refreshed")
			location.reload()
			console.log("never reached")
		}
	}, [router,setReload])

}
export default Proxy
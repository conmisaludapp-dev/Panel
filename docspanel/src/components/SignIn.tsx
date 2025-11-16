'use client'
import { signIn } from 'next-auth/react'
import React from 'react'

const SignIn = () => {
  return (
    <button onClick={() => {signIn()}}>
      Sign In
    </button>
  )
}

export default SignIn
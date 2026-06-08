// import React from 'react'

import { useSignIn } from "@clerk/clerk-react"
import { Button } from "./ui/button"

export default function SignInOAuthButtons() {
    const {signIn, isLoaded} = useSignIn()

    if(!isLoaded){
        return null
    }

    const signInWithGoogle = () =>{
        signIn.authenticateWithRedirect({
            strategy:"oauth_google",
            redirectUrl:"/sso-callback",
            redirectUrlComplete:"/auth-callback",
        })
    }

  return (
    <>
        <Button onClick={signInWithGoogle} variant={"secondary"} className="w-80 text-white border-zinc-200 h-11">
            continue with google
        </Button>
    </>
  )
}

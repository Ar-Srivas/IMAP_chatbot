"use client"
import React, { useActionState } from 'react'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Button } from './ui/button'
function AuthForm({active,action}:any) {
    const buttonLabel=active==="login"?"Login":"Sign Up";

    const [error, formAction, isPending] = useActionState<Error | null, FormData>(
        async (_:Error| null, formData: FormData) => {
            const data=Object.fromEntries(formData.entries());
            try{
                await action(data);
            }catch (error) {
                if(error instanceof Error){
                    throw error;
                }
            }
            return null;
        },
        null,
    )
  return (
    <form action={formAction} className='relative flex flex-col gap-4'>
        <div className='space-y-4'>
            <Label >Email</Label>
            <Input name='email' type='email' placeholder='Enter email' required/>
            <Label>Password</Label>
            <Input name='password' type='password' placeholder='Enter password' required/>
            <Button
                variant='default'
                type='submit'
                disabled={isPending}
                >
                {buttonLabel}
        </Button>
        </div>
    </form>
  )
}

export default AuthForm
"use server"
import {auth} from "@/lib/auth"
import { headers } from "next/headers";
import { redirect } from "next/navigation";
export const signUp = async ({email, password}:any) => {
    try{
        await auth.api.signUpEmail({
            body: {
                email,
                password,
                name: email.split("@")[0],
            }
        });
    }
    catch(e: any) {
        console.error(`Error in signup ${e}`)
        throw new Error(e)
    }
};

export const signIn = async ({email, password}:any) => {
    try{
        await auth.api.signInEmail({
            body: {
                email,
                password
            }
        });
    }
    catch(e: any) {
        console.error(`Error in signin ${e}`)
        throw new Error(e)
    }
};

export const signOut = async () => {
    await auth.api.signOut({headers:await headers()});
    redirect("/login");
};
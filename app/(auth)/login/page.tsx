import AuthForm from "@/components/auth-form";
import React from "react";
import { signIn } from "../actions";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
function LoginPage() {
  return (
    <div className="container flex h-screen w-screen flex-col items-center justify-center">
      <Card>
        <CardHeader>
            <CardTitle>Login Form</CardTitle>
            <CardDescription>Enter credentials</CardDescription>
        </CardHeader>
        <CardContent>
            <AuthForm active="login" action={signIn}/>
        </CardContent>
        <CardFooter>
            <p>Dont have an account </p>
            <Link href="/signup" className='underline'>Sign Up</Link>
        </CardFooter>
    </Card>
    </div>
  );
}
export default LoginPage;
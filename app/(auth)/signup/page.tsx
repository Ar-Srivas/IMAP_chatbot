import AuthForm from "@/components/auth-form";
import React from "react";
import { signUp } from "../actions";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
function SignUpPage() {
  return (
    <div className="container flex h-screen w-screen flex-col items-center justify-center">
      <Card>
        <CardHeader>
            <CardTitle>SignUp Form</CardTitle>
            <CardDescription>Enter credentials</CardDescription>
        </CardHeader>
        <CardContent>
            <AuthForm active="login" action={signUp}/>
        </CardContent>
        <CardFooter>
            <p>have an account </p>
            <Link href="/login" className="underline">Sign in</Link>
        </CardFooter>
    </Card>
    </div>
  );
}
export default SignUpPage;
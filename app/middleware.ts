import { getSessionCookie } from "better-auth/cookies";
import { NextURL } from "next/dist/server/web/next-url";
import { NextRequest, NextResponse } from "next/server";
const DEFULT_LOGIN_REDIRECT = "/login";
const authRoutes=["/login","/signup"];
const apiAuthPrefix=["/api/auth"];
export function middleware(req:NextRequest){
    const { nextUrl } = req;
    const isLoggedIn = !!getSessionCookie(req);

    const isAuthRoute=authRoutes.includes(nextUrl.pathname)
    const isApiAuthRoute=apiAuthPrefix.includes(nextUrl.pathname)

    if(!isApiAuthRoute) return NextResponse.next();

    if(isAuthRoute && isLoggedIn){
        return NextResponse.redirect(new URL(DEFULT_LOGIN_REDIRECT,nextUrl));
    }else if (!isAuthRoute && !isLoggedIn){
        return NextResponse.redirect(new URL("/login",nextUrl));
    }
    return NextResponse.next();
}

export const config = {
    matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
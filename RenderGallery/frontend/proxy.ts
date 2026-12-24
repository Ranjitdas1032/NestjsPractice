import { NextResponse,NextRequest } from "next/server";

export function proxy(request : NextRequest){
    const loggedIn = request.cookies.get("access") || request.cookies.get("request")
    if(!loggedIn) return NextResponse.redirect(new URL("/login", request.url));
    return NextResponse.next();
}

export const config = {matcher : ["/upload"]};
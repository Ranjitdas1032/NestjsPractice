import {NextRequest, NextResponse} from "next/server";

const API_URL=process.env.API_URL || "http://127.0.0.1:8000";

export async function middleware(request : NextRequest){
    const access = request.cookies.get("access");
    if(access){
        return NextResponse.next();
    }
    
    const refresh = request.cookies.get("refresh")?.value;

    if(!refresh){
        return NextResponse.redirect(new URL("/login",request.url));
    }

    const res = await fetch(`${API_URL}/api/token/refresh/`,{
        method : "POST",
        headers : {"Content-Type" : "application/json"},
        body : JSON.stringify({refresh})
    })


    if(!res.ok){
        return NextResponse.redirect(new URL("/login",request.url));
    }

    const data : {access : string } = await res.json()

    const response = NextResponse.redirect(request.url)

    response.cookies.set("access", data.access , {
        httpOnly:true, sameSite:"lax" , path:"/", maxAge:60 * 5,
    });

    return response;
}

export const config = {
    matcher : ["/dashboard/:path*"],
};
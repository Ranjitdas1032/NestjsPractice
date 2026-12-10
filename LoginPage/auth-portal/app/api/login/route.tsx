import {cookies} from 'next/headers'
import {NextRequest} from 'next/server'
import { LoginCredentials,TokenPair } from '@/lib/type'

const API_URL = process.env.API_URL || "http://127.0.0.1:8000"

export async function POST(request: NextRequest) {
    const creds : LoginCredentials = await request.json();
    const res = await fetch(`${API_URL}/api/token/` , {
        method : "POST",
        headers : {"Content-Type" : "application/json"},
        body : JSON.stringify(creds) 
    })

    if(!res.ok){
        return Response.json({error:"Invalid credentials"},{status:401});
    }

    const tokens : TokenPair = await res.json()
    const cookieStore = await cookies()

    cookieStore.set("access",tokens.access,{
        httpOnly:true,sameSite:"lax",path:"/",
        maxAge:60*5,
    });

    cookieStore.set("refresh",tokens.refresh,{
        httpOnly:true,sameSite:"lax",path:"/",
        maxAge:60*60*24,
    });

    return Response.json({ok:true});
}
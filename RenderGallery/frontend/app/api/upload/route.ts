
import { cookies } from "next/headers";
import { NextRequest } from "next/server";
import { json } from "stream/consumers";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000"

async function getAccessToken() : Promise<string | null>{
    const store = await cookies();
    const access = store.get("access")?.value
    if (access) return access

    const refresh = store.get("refresh")?.value
    if(!refresh) return null

    const res = await fetch(`${API_URL}/api/token/refresh/` , {
        method : "POST",
        headers : {"Content-Type" : "application/json"},
        body : JSON.stringify({refresh}),
    });

    if(!res.ok) return null;

    const data : {access : string} = await res.json();

    store.set("access" , data.access , {
        httpOnly: true, sameSite :'lax',path:"/",maxAge : 60*5,
    })
    return data.access;
}

export async function POST(request:NextRequest) {
    const access = await getAccessToken();
    if(!access) return Response.json({error : "Please log in once more..."}, {status : 401});

    const formData = await request.formData()

    const res = await fetch(`${API_URL}/api/renders/`, {
        method : "POST",
        headers : {Authorization : `Bearer ${access}`},
        body : formData,
    })

    if(!res.ok){
        console.log("upload failed : ",res.status , await res.text());
        return Response.json({error : `upload failes (${res.status})`} , {status : res.status})
    }
    return Response.json(await res.json() , {status : 201})
}
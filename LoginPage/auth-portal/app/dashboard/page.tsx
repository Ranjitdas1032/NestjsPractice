import { cookies } from "next/headers";
import { User } from "@/lib/type";

export const instant = false;

const API_URL = process.env.API_URL || "127.0.0.1:8000"

export default async function dashboard(){
    const cookiestore = await cookies();
    const access = cookiestore.get("access")?.value;

    const res = await fetch(`${API_URL}/api/me/` , {
        headers : {Authorization : `Bearer ${access}`},
        cache : "no-store"
    });

    console.log("me status:", res.status);  
    const user: User = await res.json();
    console.log("me body:", user); 

    return(<div className="mx-auto mt-24 max-mw-sm">
        <h1 className="text-2xl font-bold">Welcome {user.username}</h1>
        <p className="mt-2 text-sm text-grey-500">{user.id} you are in secured room ...</p>
    </div>)
}
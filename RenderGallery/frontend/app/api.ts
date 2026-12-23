import { Render } from "@/lib/type";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://127.0.0.1:8000"

export async function getRenders(params : {[key : string] : string | undefined}):Promise<Render[]>{
    const qs = new URLSearchParams();
    for(const [k,v] of Object.entries(params)){
        if (v) qs.set(k,v);
    }

    const res = await fetch(`${API_URL}/api/renders/?${qs}`, {cache:"no-store"});
    if(!res.ok) throw new Error(`API error : ${res.status}`);
    return res.json();
}

export async function getRender(id : string) : Promise<Render | null> {
    const res = await fetch(`${API_URL}/api/renders/${id}`, {cache : "no-store"});
    if(res.status === 404) return null;
    if(!res.ok) throw new Error(`Api Error : ${res.status}`)
    return res.json();
}
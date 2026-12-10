"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage(){
    const[username,setUsername] = useState("");
    const[password,setPassword] = useState("");
    const[error,setError] = useState<string | null>(null)

    const router = useRouter();

    async function handlesubmit(e : React.SubmitEvent<HTMLFormElement>){
        e.preventDefault();
        setError(null)

        const res = await fetch("/api/login",{
            method : "POST",
            headers : {"Content-Type" : "application/json"},
            body : JSON.stringify({username,password})
        })

        if(!res.ok){
            setError("Invalid username and password !");
            return;
        }

        router.push("/dashboard")
    }

    return(
        <form onSubmit={handlesubmit} className="mx-auto mt-24 flex max-w-sm flex-col gap-3 p-6">
            <h1 className="text-2xl font-bold">Login</h1>
            <input value={username} onChange={(e)=>setUsername(e.target.value)} placeholder="username" className="rounded border p-2"/>
            <input value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="password" className="rounded border p-2"/>
            <button className="rounded bg-black p-2 text-white">Sign In</button>
            {error &&  <p className="text-sm text-red-600">{error}</p>}
        </form>
    );
}
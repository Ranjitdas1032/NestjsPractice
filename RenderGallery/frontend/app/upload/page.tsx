"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"

export default function UploadPage(){
    const router = useRouter()
    const [busy,setBusy] = useState(false);
    const [error,setError] = useState<String | null>(null);

    async function handleSubmit(e : React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        setBusy(true)
        setError(null)

        try{
            const res = await fetch(`/api/upload`,{
                method : "POST",
                body : formData,
            })
            const data = await res.json();
            if(!res.ok) throw new Error(data.error)
            router.push(`/renders/${data.id}`)

        } catch(err){
            setError(err instanceof Error ? err.message : "upload failed");
            setBusy(false)
        }
    }

    const box = "rounded border bg-white p-2 text-black"

    return (
        <form onSubmit={handleSubmit} className="mx-auto mt-12 flex max-w-md flex-col gap-3 p-6 ">
            <h1 className="text-2xl font-bold">Upload render</h1>
            <input name="title" placeholder="title" required className={box}/>
            <input name="image" type="file" accept="image/*" required className={box}/>
            <select name="resolution" className={box}>
        <option value="4K">4K</option>
        <option value="8K">8K</option>
        <option value="16K">16K</option>
      </select>
      <select name="category" className={box}>
        <option value="exterior">Exterior</option>
        <option value="interior">Interior</option>
      </select>
      <input name="client" placeholder="Client" required className={box} />
      <input name="made_by" placeholder="Made by" required className={box} />
      <button disabled={busy} className="rounded bg-blue-600 p-2 text-white disabled:opacity-50">
        {busy ? "Uploading and tagging..." : "Upload"}
      </button>
      {error && <p className="text-sm text-red-500">{error}</p>}
        </form>
    )
}
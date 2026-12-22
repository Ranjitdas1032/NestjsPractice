"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface FilterFormProps {
    current : {[key : string] : string | undefined}
}

export default function Filterform({current} : FilterFormProps){
    const router = useRouter();
    const [resolution,setResolution] = useState(current.resolution ?? "");
    const [category,setCategory] = useState(current.category ?? "");
    const [client,setClient] = useState(current.client ?? "");

    function handleSubmit(e : React.SubmitEvent<HTMLFormElement>){
        e.preventDefault();
        const qs = new URLSearchParams();
        if (resolution) qs.set("resolution" , resolution);
        if(category) qs.set("category",category);
        if(client) qs.set("client",client);

        router.push(`/?${qs}`);
    }

    function handleClear(){
        setResolution("");
        setCategory("");
        setClient("");
        router.push("/");
    }

    const box = "rounded border bg-white p-2 text-black";

    return(
        <form onSubmit={handleSubmit} className="mt-4 flex flex-wrap gap-3">
            <select value={resolution} onChange={(e) => setResolution(e.target.value)} className={box}>
                <option value="">All Resolution</option>
                <option value="4K">4K</option>
                <option value="8K">8K</option>
                <option value="16K">16K</option>
            </select>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className={box}>
                <option value="">All category</option>
                <option value="Exterior">Exterior</option>
                <option value="Interior">Interior</option>
            </select>
            <input value={client} onChange={(e) => setClient(e.target.value)} placeholder="Client name" className={box}/>

            <button type="submit" className="rounded bg-blue-600 px-4 text-white">Submit</button>
            <button type="button" onClick={handleClear} className="rounded border px-4">Clear all</button>
        </form>
    )
}
import Link from "next/link";
import Image from "next/image";
import { getRender } from "@/app/api";
import { notFound } from "next/navigation";


export const instant = false

export default async function RenderPage({params} : {params : Promise<{id : string}>}) {
    const {id} = await params
    const render = await getRender(id);
    if(!render) notFound();
    
    return (
        <div className="mx-auto max-w-5xl p-6">
            <Link href="/" className="text-sm underline"> Back to gallary</Link>
            <Image src={render.image} alt={render.title} width={1600} height={900} className="mt-4 h-auto w-full rounded-lg"/>
            <h1 className="mt-4 text-2xl font-bold">{render.title}</h1>
            <p className="mt-1 text-sm text-gray-300 ">{render.client} . {render.resolution} . {render.category} by {render.approved_by}</p>
            <p className="mt-1 text-sm">{render.approved_by ?? "Not approved yet"}</p>
            <p className="mt-1">{render.tags.join(",")}</p>
            {render.summary && <p className="mt-3">{render.summary}</p>}
        </div>
    )
    
}
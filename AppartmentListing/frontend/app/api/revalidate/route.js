import { revalidate } from "@/app/page";
import { revalidatePath } from "next/cache";

export async function  POST(request) {
    const secret = request.headers.get("x-revalidate-secret");

    if(secret !== process.env.REVALIDATE_SECRET){
        return Response.json({error:"invalidate secret"}, {status : 401})
    }

    revalidatePath('/');
    return Response.json({revalidate:true})
}
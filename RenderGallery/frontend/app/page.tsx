import Image from "next/image";
import { getRenders } from "./api";
import Link from "next/link";
import Filterform from "./components/filter-form";

export const instant = false;


export default async function Gallary({searchParams,}: {searchParams : Promise<{[key:string] : string | undefined}>;}) {
  const params = await searchParams;
  const renders = await getRenders(params)
  return (
    <div className="mx-auto max-w-6xl p-6">
      <h1 className="text-2xl font-bold">Render Gallary</h1>
      <Filterform current={params}/>
      <ul className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {renders.map((r) => (
          <li key={r.id} className="overflow-hidden rounded-lg border bg-white">
            <Link href={`/renders/${r.id}`}>
              <Image src={r.image} alt={r.title} width={600} height={338} className="h-48 w-full object-cover"/>
            <div className="p-3">
              <h2 className="font-semibold">{r.title}</h2>
              <p className="text-sm text-gray-500">{r.client}.{r.resolution}.{r.made_by}</p>
              <div>
                {r.tags.map((t)=> (
                  <span key={t} className="rounded-full bg-gray-100 px-2 py-0.5 text-xs">{t}</span>
                ))}
              </div>
            </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

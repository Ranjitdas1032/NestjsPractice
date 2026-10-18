import { getListing } from "@/lib/api";
import Link from "next/link";
import FilterForm from "./components/filter-form";
import { generateDigest } from "@/lib/api";


export const revalidate = 3600;


export default async  function Home({searchParams}) {
  const params = await searchParams;
  const data = await getListing(params)
  const digest = await generateDigest();

  return (
    <div>
        <h2 className="mb-4 text-2xl font-bold">Propview - {data.count}</h2>
        <FilterForm current={params}/>
        <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {data.results.map((l) => (
            <li key={l.id} className="rounded border bg-white p-4">
              <h3 className="font-semibold">{l.title}</h3>
              <p className="text-sm text-gray-600">{l.city} - {l.city} - {l.price.toLocaleString("en-IN")}</p>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex gap-2">
          {data.previous && (
            <Link href={`/?${new URLSearchParams({...params,page: (Number(params.page || 1)) -1 })}`} className="rounded border px-3 py-1 text-sm">prev</Link>
          )}
          {data.next && (
            <Link href={`/?${new URLSearchParams({...params,page: (Number(params.page || 1)) +1 })}`} className="rounded border px-3 py-1 text-sm">next</Link>
          )}
        </div>

        <div className="mx-auto max-w-2xl p-6">
            <h1 className="text-2xl font-bold">Market Digest</h1>
            <p className="mt-4 text-sm text-gray-400">
                Generated at {new Date(digest.created_at).toLocaleString()} Trend {digest.trend}/10.
            </p>
            <p className="mt-4 whitespace-pre-wrap">
              {digest.summary}
            </p>
            <ul className="mt-6 grid grid-col-2 gap-3">
              {Object.entries(digest.stats).map(([city,s]) => {
                <li key={city} className="rounded border bg-white p-3">
                    <span className="font-semibold">
                      {city.toUpperCase()}
                    </span>
                    <p>
                      ${s.avg_price.toLocaleString("en-IN")} avg . {s.count} listings
                    </p>
                </li>
              })}
            </ul>
        </div>
    </div>
  );
}

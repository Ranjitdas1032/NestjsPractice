"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    if (!res.ok) {
      setError("Invalid username or password");
      return;
    }
    router.push("/upload");
  }

  const box = "rounded border bg-white p-2 text-black";

  return (
    <form onSubmit={handleSubmit} className="mx-auto mt-24 flex max-w-sm flex-col gap-3 p-6">
      <h1 className="text-2xl font-bold">Login</h1>
      <input value={username} onChange={(e) => setUsername(e.target.value)}
             placeholder="Username" required className={box} />
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
             placeholder="Password" required className={box} />
      <button className="rounded bg-blue-600 p-2 text-white">Sign in</button>
      {error && <p className="text-sm text-red-500">{error}</p>}
    </form>
  );
}
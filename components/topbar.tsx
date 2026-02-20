"use client";

import { useRouter, useSearchParams } from "next/navigation";

export function Topbar() {
  const params = useSearchParams();
  const router = useRouter();

  return (
    <div className="topbar">
      <div>
        <h2 style={{ margin: 0 }}>VC Discovery Interface</h2>
        <div className="muted">Discover · Enrich · Decide</div>
      </div>
      <input
        className="input"
        placeholder="Global company search"
        defaultValue={params.get("q") ?? ""}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            const value = (event.target as HTMLInputElement).value.trim();
            router.push(`/companies${value ? `?q=${encodeURIComponent(value)}` : ""}`);
          }
        }}
      />
    </div>
  );
}

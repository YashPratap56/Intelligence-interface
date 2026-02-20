"use client";

import Link from "next/link";
import { useLocalStorage } from "@/lib/storage";

export default function SavedPage() {
  const [savedSearches, setSavedSearches] = useLocalStorage<Array<{ name: string; query: string; industry: string }>>(
    "saved-searches",
    []
  );

  return (
    <div className="grid">
      <section className="card">
        <h3 style={{ marginTop: 0 }}>Saved Searches</h3>
        {savedSearches.length === 0 ? (
          <p className="muted">You do not have saved searches yet.</p>
        ) : (
          <ul>
            {savedSearches.map((search, index) => (
              <li key={`${search.name}-${index}`} className="row" style={{ justifyContent: "space-between", marginBottom: 8 }}>
                <Link href={`/companies?q=${encodeURIComponent(search.query)}`}>
                  <strong>{search.name}</strong> <span className="muted">({search.query || "all"} · {search.industry})</span>
                </Link>
                <button className="btn ghost" onClick={() => setSavedSearches(savedSearches.filter((_, i) => i !== index))}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

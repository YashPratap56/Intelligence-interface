"use client";

import { useMemo, useState } from "react";
import { notFound } from "next/navigation";
import { companies } from "@/data/companies";
import { useLocalStorage } from "@/lib/storage";
import { EnrichmentResult } from "@/lib/types";

const baseSignals = [
  "Added to watchlist by analyst",
  "Opened profile from Developer Tools search",
  "Funding stage updated in mock feed"
];

export default function CompanyProfile({ params }: { params: { id: string } }) {
  const company = useMemo(() => companies.find((item) => item.id === params.id), [params.id]);
  const [notes, setNotes] = useLocalStorage<Record<string, string>>("company-notes", {});
  const [lists, setLists] = useLocalStorage<Array<{ id: string; name: string; companyIds: string[] }>>("vc-lists", []);
  const [saved, setSaved] = useLocalStorage<string[]>("saved-companies", []);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<EnrichmentResult | null>(null);

  if (!company) notFound();

  async function enrich() {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/enrich", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ companyName: company.name, website: company.website })
      });
      if (!response.ok) throw new Error(await response.text());
      const data = (await response.json()) as EnrichmentResult;
      setResult(data);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Failed to enrich");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid" style={{ gridTemplateColumns: "2fr 1fr" }}>
      <div className="grid">
        <section className="card">
          <div className="row" style={{ justifyContent: "space-between" }}>
            <div>
              <h3 style={{ margin: 0 }}>{company.name}</h3>
              <p className="muted">{company.description}</p>
            </div>
            <button
              className="btn ghost"
              onClick={() => setSaved(saved.includes(company.id) ? saved.filter((id) => id !== company.id) : [company.id, ...saved])}
            >
              {saved.includes(company.id) ? "Saved" : "Save Company"}
            </button>
          </div>
          <div className="row" style={{ flexWrap: "wrap" }}>
            {company.thesisTags.map((tag) => (
              <span key={tag} className="badge">
                {tag}
              </span>
            ))}
          </div>
        </section>

        <section className="card">
          <div className="row" style={{ justifyContent: "space-between" }}>
            <h4 style={{ margin: 0 }}>Live Enrichment</h4>
            <button className="btn primary" disabled={loading} onClick={enrich}>
              {loading ? "Enriching..." : "Enrich"}
            </button>
          </div>

          {error ? <p style={{ color: "crimson" }}>{error}</p> : null}
          {result ? (
            <div className="grid">
              <div>
                <strong>Summary</strong>
                <p>{result.summary}</p>
              </div>
              <div>
                <strong>What they do</strong>
                <ul>{result.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
              </div>
              <div>
                <strong>Keywords</strong>
                <div className="row" style={{ flexWrap: "wrap" }}>
                  {result.keywords.map((keyword) => (
                    <span key={keyword} className="badge">
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <strong>Derived signals</strong>
                <ul>{result.signals.map((signal) => <li key={signal}>{signal}</li>)}</ul>
              </div>
              <div>
                <strong>Sources</strong>
                <ul>
                  {result.sources.map((source) => (
                    <li key={source.url}>
                      <a href={source.url} target="_blank" rel="noreferrer">
                        {source.url}
                      </a>{" "}
                      <span className="muted">({new Date(source.timestamp).toLocaleString()})</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <p className="muted">Run enrichment to fetch public web data and infer signals.</p>
          )}
        </section>
      </div>

      <aside className="grid">
        <section className="card">
          <h4 style={{ marginTop: 0 }}>Signals Timeline</h4>
          {baseSignals.concat(result?.signals ?? []).map((entry) => (
            <div className="timeline-item" key={entry}>
              <div>{entry}</div>
              <small className="muted">{new Date().toLocaleDateString()}</small>
            </div>
          ))}
        </section>

        <section className="card">
          <h4 style={{ marginTop: 0 }}>Notes</h4>
          <textarea
            className="textarea"
            value={notes[company.id] ?? ""}
            onChange={(event) => setNotes({ ...notes, [company.id]: event.target.value })}
            placeholder="Capture call notes, risks, and reasons to invest..."
          />
        </section>

        <section className="card">
          <h4 style={{ marginTop: 0 }}>Save to list</h4>
          <div className="grid">
            {lists.map((list) => (
              <button
                key={list.id}
                className="btn ghost"
                onClick={() =>
                  setLists(
                    lists.map((item) =>
                      item.id === list.id
                        ? {
                            ...item,
                            companyIds: item.companyIds.includes(company.id)
                              ? item.companyIds.filter((id) => id !== company.id)
                              : [...item.companyIds, company.id]
                          }
                        : item
                    )
                  )
                }
              >
                {list.companyIds.includes(company.id) ? "Remove from" : "Add to"} {list.name}
              </button>
            ))}
            {lists.length === 0 ? <p className="muted">Create a list first on the Lists page.</p> : null}
          </div>
        </section>
      </aside>
    </div>
  );
}

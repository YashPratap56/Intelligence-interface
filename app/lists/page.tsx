"use client";

import { companies } from "@/data/companies";
import { useLocalStorage } from "@/lib/storage";

export default function ListsPage() {
  const [lists, setLists] = useLocalStorage<Array<{ id: string; name: string; companyIds: string[] }>>("vc-lists", []);

  function createList() {
    const name = prompt("List name");
    if (!name) return;
    setLists([{ id: crypto.randomUUID(), name, companyIds: [] }, ...lists]);
  }

  function exportList(listId: string, format: "json" | "csv") {
    const list = lists.find((entry) => entry.id === listId);
    if (!list) return;
    const rows = companies.filter((company) => list.companyIds.includes(company.id));

    const content =
      format === "json"
        ? JSON.stringify(rows, null, 2)
        : ["name,industry,location,stage,website", ...rows.map((row) => `${row.name},${row.industry},${row.location},${row.stage},${row.website}`)].join("\n");

    const blob = new Blob([content], { type: format === "json" ? "application/json" : "text/csv" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${list.name}.${format}`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid">
      <div className="card row" style={{ justifyContent: "space-between" }}>
        <h3 style={{ margin: 0 }}>Lists</h3>
        <button className="btn primary" onClick={createList}>
          Create List
        </button>
      </div>

      {lists.map((list) => {
        const items = companies.filter((company) => list.companyIds.includes(company.id));
        return (
          <section className="card" key={list.id}>
            <div className="row" style={{ justifyContent: "space-between" }}>
              <h4 style={{ margin: 0 }}>{list.name}</h4>
              <div className="row">
                <button className="btn ghost" onClick={() => exportList(list.id, "csv")}>Export CSV</button>
                <button className="btn ghost" onClick={() => exportList(list.id, "json")}>Export JSON</button>
                <button className="btn" onClick={() => setLists(lists.filter((entry) => entry.id !== list.id))}>Delete</button>
              </div>
            </div>
            {items.length === 0 ? (
              <p className="muted">No companies yet. Add from a company profile.</p>
            ) : (
              <ul>
                {items.map((item) => (
                  <li key={item.id}>{item.name} · {item.industry}</li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
      {lists.length === 0 ? <div className="card muted">No lists created yet.</div> : null}
    </div>
  );
}

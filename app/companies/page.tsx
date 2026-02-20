"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { companies } from "@/data/companies";
import { useLocalStorage } from "@/lib/storage";

const PAGE_SIZE = 4;

export default function CompaniesPage() {
  const params = useSearchParams();
  const [search, setSearch] = useState("");
  const [industry, setIndustry] = useState("All");
  const [sortBy, setSortBy] = useState<"name" | "employees" | "founded">("name");
  const [page, setPage] = useState(1);
  const [savedSearches, setSavedSearches] = useLocalStorage<Array<{ name: string; query: string; industry: string }>>(
    "saved-searches",
    []
  );


  useEffect(() => {
    const value = params.get("q") ?? "";
    setSearch(value);
  }, [params]);
  const industries = useMemo(() => ["All", ...new Set(companies.map((company) => company.industry))], []);

  const filtered = useMemo(() => {
    return companies
      .filter((company) => {
        const matchesSearch = `${company.name} ${company.description} ${company.location}`
          .toLowerCase()
          .includes(search.toLowerCase());
        const matchesIndustry = industry === "All" || company.industry === industry;
        return matchesSearch && matchesIndustry;
      })
      .sort((a, b) => {
        if (sortBy === "name") return a.name.localeCompare(b.name);
        return b[sortBy] - a[sortBy];
      });
  }, [industry, search, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="grid">
      <div className="card row" style={{ justifyContent: "space-between" }}>
        <div className="row">
          <input
            className="input"
            placeholder="Search companies"
            value={search}
            onChange={(event) => {
              setPage(1);
              setSearch(event.target.value);
            }}
          />
          <select className="select" value={industry} onChange={(event) => setIndustry(event.target.value)}>
            {industries.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
          <button className="btn ghost" onClick={() => setSortBy(sortBy === "name" ? "employees" : sortBy === "employees" ? "founded" : "name")}>
            Sort: {sortBy}
          </button>
        </div>
        <button
          className="btn"
          onClick={() => {
            const name = prompt("Name this search");
            if (!name) return;
            setSavedSearches([{ name, query: search, industry }, ...savedSearches]);
          }}
        >
          Save Search
        </button>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Company</th>
              <th>Industry</th>
              <th>Location</th>
              <th>Stage</th>
              <th>Employees</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((company) => (
              <tr key={company.id}>
                <td>
                  <Link href={`/companies/${company.id}`}>
                    <strong>{company.name}</strong>
                    <div className="muted">{company.description}</div>
                  </Link>
                </td>
                <td>{company.industry}</td>
                <td>{company.location}</td>
                <td>
                  <span className="badge">{company.stage}</span>
                </td>
                <td>{company.employees}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="row" style={{ justifyContent: "space-between", marginTop: 12 }}>
          <div className="muted">
            Showing {paginated.length} of {filtered.length}
          </div>
          <div className="row">
            <button className="btn ghost" disabled={page === 1} onClick={() => setPage((value) => value - 1)}>
              Prev
            </button>
            <span className="muted">
              {page}/{totalPages}
            </span>
            <button className="btn ghost" disabled={page === totalPages} onClick={() => setPage((value) => value + 1)}>
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

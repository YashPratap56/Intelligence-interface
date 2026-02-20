"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  ["/companies", "Companies"],
  ["/lists", "Lists"],
  ["/saved", "Saved Searches"]
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <div className="brand">Northstar VC</div>
      {nav.map(([href, label]) => (
        <Link
          key={href}
          href={href}
          className={`nav-item ${pathname.startsWith(href) ? "active" : ""}`}
        >
          {label}
        </Link>
      ))}
    </aside>
  );
}

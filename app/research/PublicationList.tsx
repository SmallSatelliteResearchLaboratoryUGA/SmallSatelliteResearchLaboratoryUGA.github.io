"use client";

import { useState } from "react";
import type { Publication } from "@/lib/site-content";

const filterOptions = [
  { value: "all", label: "All" },
  { value: "theses", label: "Theses" },
  { value: "paper", label: "Abstracts/Papers" },
  { value: "conference", label: "Conference Proceedings" },
  { value: "poster", label: "Posters" },
  { value: "presentation", label: "Presentations" },
];

const cardClass =
  "group block rounded-2xl border border-white/15 bg-white/[0.06] hover:border-[rgba(255,45,92,0.45)] hover:bg-white/[0.10] transition duration-300 overflow-hidden";

function DocumentCard({ item }: { item: Publication }) {
  const details = (
      <div className="flex flex-col md:flex-row">
        {item.image && (
          <div
            className="hidden md:block min-h-[180px] w-[180px] shrink-0 bg-cover bg-center bg-no-repeat border-r border-white/10 transition duration-500 group-hover:scale-[1.02]"
            style={{ backgroundImage: `url("${item.image}")` }}
          />
        )}

        <div className="flex-1 min-w-0 p-5 md:p-6">
          {item.authors && (
            <div className="text-xs tracking-wide text-white/60 mb-2">
              {item.authors}
            </div>
          )}
          <h3 className="text-lg md:text-xl text-white mb-3 leading-snug group-hover:text-[#ff2d5c] transition">
            {item.title}
          </h3>
          <div className="flex flex-col md:flex-row md:items-center md:gap-6 text-sm text-white/75">
            {item.venue && <div>{item.venue}</div>}
            {item.date && (
              <div className="text-white/60">{item.date}</div>
            )}
          </div>
        </div>
      </div>
  );

  return item.document ? (
    <a href={item.document} target="_blank" rel="noopener noreferrer" className={cardClass}>
      {details}
    </a>
  ) : (
    <div className={cardClass}>{details}</div>
  );
}

export default function PublicationList({ items }: { items: Publication[] }) {
  const [search, setSearch] = useState("");
  const [tag, setTag] = useState("all");

  const filtered = items.filter((item) => {
    if (tag !== "all" && !item.types.includes(tag)) return false;
    if (search) {
      const query = search.toUpperCase();
      const haystack =
        `${item.title} ${item.authors} ${item.venue} ${item.date}`.toUpperCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  const years = [...new Set(items.map((item) => item.year))].sort((a, b) => b - a);
  const groupedByYear = years
    .map((year) => ({
      year,
      docs: filtered.filter((item) => item.year === year),
    }))
    .filter((group) => group.docs.length > 0);

  return (
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Filter bar */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:p-6 mb-10">
            <div className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Search by title, author, or date…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-4 py-3 rounded-full border border-white/20 bg-white/[0.06] text-white placeholder:text-white/50 focus:outline-none focus:border-[rgba(255,45,92,0.6)] focus:bg-white/[0.10] transition"
              />
              <div className="flex flex-wrap gap-2">
                {filterOptions.map((opt) => {
                  const active = tag === opt.value;
                  return (
                    <button
                      key={opt.value}
                      onClick={() => setTag(opt.value)}
                      className={`cursor-pointer px-4 py-2 text-sm md:text-base rounded-full border transition ${
                        active
                          ? "bg-[#BA0C2F] border-[#BA0C2F] text-white shadow-[0_0_20px_rgba(186,12,47,0.5)]"
                          : "bg-white/[0.04] border-white/15 text-white/85 hover:border-[rgba(255,45,92,0.5)] hover:text-white"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Documents grouped by year */}
          {items.length === 0 ? (
            <p className="text-center text-white/60">No publications yet.</p>
          ) : groupedByYear.length === 0 ? (
            <p className="text-center text-white/60">
              No publications match your filters.
            </p>
          ) : (
            <div className="flex flex-col gap-12">
              {groupedByYear.map(({ year, docs }) => (
                <div key={year}>
                  <div className="flex items-center gap-4 mb-6">
                    <h2 className="text-3xl md:text-4xl text-white [text-shadow:0_0_10px_rgba(255,255,255,0.6)]">
                      {year}
                    </h2>
                    <div className="flex-1 h-px bg-white/15" />
                    <span className="text-sm text-white/60 tabular-nums">
                      {docs.length} {docs.length === 1 ? "item" : "items"}
                    </span>
                  </div>
                  <div className="flex flex-col gap-4">
                    {docs.map((item, i) => (
                      <DocumentCard key={`${year}-${i}`} item={item} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
  );
}

"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import type { PostSummary } from "@/lib/blog";
import { PostCard } from "./PostCard";

const PAGE = 9;

/** Quick searches; each matches several posts' titles, excerpts or tags. */
const TOPICS = ["Yin", "Teacher Training", "Retreat", "Anatomy", "Certification"];

type Props = {
  posts: PostSummary[];
  /** Posts already shown in the featured block above; only listed again while searching. */
  skip?: number;
  initialQuery?: string;
  initialPages?: number;
};

/** Reads `?q=&page=` so Back from an article restores the search and how far the reader loaded. */
export function BlogGridFromUrl(props: Omit<Props, "initialQuery" | "initialPages">) {
  const params = useSearchParams();
  const q = params.get("q") ?? "";
  const pages = Math.max(1, Number.parseInt(params.get("page") ?? "1", 10) || 1);
  return <BlogGrid {...props} initialQuery={q} initialPages={pages} />;
}

export function BlogGrid({ posts, skip = 0, initialQuery = "", initialPages = 1 }: Props) {
  const [query, setQuery] = useState(initialQuery);
  const [pages, setPages] = useState(initialPages);
  // Follow URL changes made elsewhere (e.g. the header's Blog link). Our own writes come back
  // as props too, sometimes a keystroke late, so those are recognised and skipped.
  const urlKey = `${initialQuery}|${initialPages}`;
  const [seen, setSeen] = useState(urlKey);
  const [written, setWritten] = useState<string[]>([]);
  if (seen !== urlKey) {
    setSeen(urlKey);
    const i = written.indexOf(urlKey);
    if (i >= 0) {
      setWritten(written.slice(i + 1));
    } else {
      setQuery(initialQuery);
      setPages(initialPages);
      setWritten([]);
    }
  }
  const q = useDeferredValue(query.trim().toLowerCase());
  const count = pages * PAGE;

  const filtered = useMemo(
    () => (q ? posts.filter((p) => `${p.title} ${p.excerpt} ${p.tags.join(" ")}`.toLowerCase().includes(q)) : posts.slice(skip)),
    [posts, q, skip],
  );
  const shown = filtered.slice(0, count);

  function sync(nextQuery: string, nextPages: number) {
    setQuery(nextQuery);
    setPages(nextPages);
    const key = `${nextQuery.trim()}|${nextPages}`;
    if (key !== seen) setWritten((w) => [...w, key]);
    const params = new URLSearchParams();
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    if (nextPages > 1) params.set("page", String(nextPages));
    const search = params.toString();
    // Replace, not push: typing shouldn't add a history entry per keystroke.
    window.history.replaceState(null, "", search ? `?${search}` : window.location.pathname);
  }

  return (
    // data-searching lets the page hide the featured block while results are filtered.
    <div data-searching={q ? "" : undefined}>
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h2 className="h2 text-sage-deep">{q ? "Search results" : "All articles"}</h2>
        <label className="relative w-full md:w-[380px]">
          <span className="sr-only">Search articles</span>
          <Search className="pointer-events-none absolute left-5 top-1/2 size-4 -translate-y-1/2 text-earth/60" strokeWidth={1.6} />
          <input
            type="search"
            name="q"
            autoComplete="off"
            value={query}
            onChange={(e) => sync(e.target.value, 1)}
            placeholder="Search the journal…"
            className="h-13 w-full rounded-full border border-earth/20 bg-white pl-12 pr-12 text-lg text-ink placeholder:text-earth/50 focus:border-sage-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-deep [&::-webkit-search-cancel-button]:appearance-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => sync("", 1)}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full text-earth transition-colors hover:bg-sand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-deep"
            >
              <X className="size-4" strokeWidth={1.8} />
            </button>
          )}
        </label>
      </div>

      <ul aria-label="Popular topics" className="-mt-2 mb-8 flex flex-wrap gap-2">
        {TOPICS.map((t) => {
          const active = q === t.toLowerCase();
          return (
            <li key={t}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => sync(active ? "" : t, 1)}
                className={`chip transition-colors ${active ? "border-sage-deep bg-sage-deep text-cream" : "text-earth hover:bg-sand-soft"}`}
              >
                {t}
              </button>
            </li>
          );
        })}
      </ul>

      <p className="sr-only" aria-live="polite">
        {q ? `${filtered.length} ${filtered.length === 1 ? "article" : "articles"} found` : ""}
      </p>

      {shown.length ? (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <li key={p.slug}>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-center gap-6 rounded-[var(--radius-card)] bg-sand-soft p-10 text-center">
          <p className="text-2xl text-ink">No articles match &ldquo;{query.trim()}&rdquo;.</p>
          <p className="text-lg text-earth">Try a broader word, or one of the topics above.</p>
          <button
            type="button"
            onClick={() => sync("", 1)}
            className="label min-h-12 rounded-full border border-earth/30 px-8 transition-colors hover:bg-earth hover:text-cream"
          >
            Clear Search
          </button>
        </div>
      )}

      {count < filtered.length && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => sync(query, pages + 1)}
            className="label min-h-12 rounded-full border border-earth/30 px-8 transition-colors hover:bg-earth hover:text-cream"
          >
            Load More ({filtered.length - count})
          </button>
        </div>
      )}
    </div>
  );
}

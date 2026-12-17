'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { NOTES_SEARCH_EVENT, NOTES_THEME_EVENT } from '@/lib/notes-themes';

export type ArchiveItem = {
  slug: string;
  title: string;
  /** ISO date, or empty. */
  date: string;
  /** e.g. "29 Nov 2025". */
  dateLabel: string;
  theme: string;
  themeLabel: string;
  minutes: number;
};

/**
 * Every essay on /journal, newest first, with theme filters and a title
 * search (Notes Open Spread draft, 16 Dec 2026). The full list is rendered
 * on the server; the filters only hide rows. Without JavaScript the tools
 * are hidden and every essay shows. Styles: app/journal/notes.css.
 */
export default function NotesArchive({ items, themes }: { items: ArchiveItem[]; themes: { key: string; label: string }[] }) {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    const onTheme = (e: Event) => {
      const key = (e as CustomEvent<string>).detail;
      if (key) {
        setFilter(key);
        setQuery('');
      }
    };
    const onSearch = (e: Event) => {
      setFilter('all');
      setQuery((e as CustomEvent<string>).detail || '');
    };
    // A search sent from the masthead without JavaScript arrives as ?q=.
    const fromUrl = new URLSearchParams(window.location.search).get('q');
    if (fromUrl) setQuery(fromUrl);
    window.addEventListener(NOTES_THEME_EVENT, onTheme);
    window.addEventListener(NOTES_SEARCH_EVENT, onSearch);
    return () => {
      window.removeEventListener(NOTES_THEME_EVENT, onTheme);
      window.removeEventListener(NOTES_SEARCH_EVENT, onSearch);
    };
  }, []);

  const q = query.trim().toLowerCase();
  const visible = useMemo(
    () =>
      items.map(
        (it) => (filter === 'all' || it.theme === filter) && (!q || `${it.title} ${it.themeLabel}`.toLowerCase().includes(q)),
      ),
    [items, filter, q],
  );
  const count = visible.filter(Boolean).length;

  return (
    <div>
      <div className="nt-tools" hidden={!ready}>
        <div className="nt-filters" role="group" aria-label="Filter essays by theme">
          {[{ key: 'all', label: 'All' }, ...themes].map((t) => (
            <button key={t.key} type="button" className="nt-filter" aria-pressed={filter === t.key} onClick={() => setFilter(t.key)}>
              {t.label}
            </button>
          ))}
        </div>
        <div className="nt-search">
          <label htmlFor="essay-search">Search essays</label>
          <input
            type="search"
            id="essay-search"
            placeholder="Search by title or theme"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>
      <p className="nt-count" aria-live="polite">
        {count} {count === 1 ? 'essay' : 'essays'}
        {filter === 'all' && !q ? '' : ' matching'}
      </p>
      <ul className="nt-list">
        {items.map((it, i) => (
          <li key={it.slug} className="nt-item" hidden={!visible[i]}>
            <Link href={`/journal/${it.slug}`}>
              {it.date ? <time dateTime={it.date}>{it.dateLabel}</time> : <span />}
              <span className="nt-item-title">{it.title}</span>
              <span className="nt-item-theme">{it.themeLabel}</span>
              <span className="nt-item-read">{it.minutes} min read</span>
              <span className="nt-item-arrow" aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
      {count === 0 && (
        <div className="nt-empty">
          <p>No essays match your search.</p>
          <button
            type="button"
            className="nt-filter"
            onClick={() => {
              setFilter('all');
              setQuery('');
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}

/** A theme card's link to the archive that also picks that theme. */
export function ThemeJump({ theme, className, children }: { theme: string; className?: string; children: React.ReactNode }) {
  return (
    <a href="#archive" className={className} onClick={() => window.dispatchEvent(new CustomEvent(NOTES_THEME_EVENT, { detail: theme }))}>
      {children}
    </a>
  );
}

/**
 * The search box in the Notes masthead (design audit, 17 Dec 2026: search
 * higher). It hands the query to the archive below and scrolls there. Without
 * JavaScript the form reloads the page with ?q=, which the archive reads.
 */
export function NotesSearchJump({ count }: { count: number }) {
  const [value, setValue] = useState('');
  return (
    <form
      className="nt-mast-search"
      role="search"
      action="/journal#archive"
      method="get"
      onSubmit={(e) => {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent(NOTES_SEARCH_EVENT, { detail: value.trim() }));
        document.getElementById('archive')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }}
    >
      <label htmlFor="notes-search">{count > 0 ? `Search ${count} essays` : 'Search the essays'}</label>
      <div className="nt-mast-search-row">
        <input
          id="notes-search"
          name="q"
          type="search"
          placeholder="Hiring, pricing, AI…"
          autoComplete="off"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Search
        </button>
      </div>
    </form>
  );
}

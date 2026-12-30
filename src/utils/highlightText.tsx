import type { ReactNode } from 'react';

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Safely highlights all case-insensitive occurrences of search terms in plain text
 * using React <mark> nodes (never dangerouslySetInnerHTML).
 */
export function highlightText(text: string, query?: string): ReactNode {
  if (!text) return text;
  const trimmed = (query || '').trim();
  if (!trimmed) return text;

  const terms = Array.from(
    new Set(
      trimmed
        .split(/\s+/)
        .map((t) => t.trim())
        .filter((t) => t.length >= 2),
    ),
  ).sort((a, b) => b.length - a.length);

  if (terms.length === 0) return text;

  const re = new RegExp(`(${terms.map(escapeRegExp).join('|')})`, 'gi');
  const parts = text.split(re);
  if (parts.length === 1) return text;

  const lowerTerms = new Set(terms.map((t) => t.toLowerCase()));

  return parts.map((part, idx) =>
    lowerTerms.has(part.toLowerCase()) ? (
      <mark
        key={idx}
        className="search-hl rounded-[3px] px-0.5 bg-[#FEF08A] text-[#0F172A] dark:bg-[#854D0E]/80 dark:text-[#FEF9C3] font-semibold"
      >
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

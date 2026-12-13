const BRAND_SUFFIX_RE = /\s*[|\-—–]\s*Templix\s*AI.*$/i;
const TRAILING_TAG_RE =
  /\s*\((?:202[4-9]|Updated(?:\s+202[4-9])?|Free(?:\s+Download|\s+Word\s*&\s*PDF)?|PDF\s*&\s*Word|Word\s*&\s*PDF)\)\s*$/i;
const DANGLING_WORD_RE =
  /\s+(?:and|or|for|to|of|in|on|at|by|with|vs\.?|the|a|an|that|which|from|into)$/i;

function normalizeWhitespace(value: string): string {
  return (value || "").replace(/\s+/g, " ").trim();
}

function clampAtWordBoundary(value: string, maxLen: number): string {
  if (value.length <= maxLen) return value;
  const candidate = value.slice(0, maxLen + 1);
  const lastSpace = candidate.lastIndexOf(" ");
  let trimmed = (lastSpace >= Math.floor(maxLen * 0.45) ? candidate.slice(0, lastSpace) : value.slice(0, maxLen))
    .replace(/[\s,;:\-—–|&/(]+$/g, "")
    .trim();

  // Strip trailing prepositions/conjunctions so headings never end mid-clause.
  for (let i = 0; i < 3; i++) {
    const next = trimmed.replace(DANGLING_WORD_RE, "").replace(/[\s,;:\-—–|&/(]+$/g, "").trim();
    if (next === trimmed || next.length < 16) break;
    trimmed = next;
  }

  return trimmed.length <= maxLen ? trimmed : trimmed.slice(0, maxLen).trim();
}

/**
 * Fits a page <title> cleanly within `maxLen` (default 52 chars so appending
 * " | Templix AI" keeps the rendered SERP title <= 65 chars) without ellipses
 * or mid-word truncation.
 */
export function fitSeoTitle(rawTitle: string, maxLen = 52): string {
  let clean = normalizeWhitespace(rawTitle).replace(BRAND_SUFFIX_RE, "").trim();
  if (!clean) return "";
  if (clean.length <= maxLen) return clean;

  // 1. Strip trailing parenthetical qualifiers like "(Free Word & PDF)" or "(2026)"
  const withoutTrailingTag = clean.replace(TRAILING_TAG_RE, "").trim();
  if (withoutTrailingTag.length >= 18 && withoutTrailingTag.length <= maxLen) {
    return withoutTrailingTag;
  }
  if (withoutTrailingTag.length >= 22) {
    clean = withoutTrailingTag;
  }

  // 2. If a leading "Free " causes slight overflow (e.g. long template titles), drop it cleanly.
  if (/^Free\s+/i.test(clean)) {
    const withoutFree = clean.replace(/^Free\s+/i, "").trim();
    if (withoutFree.length >= 18 && withoutFree.length <= maxLen) {
      return withoutFree;
    }
  }

  // 3. Split on headline separators (" | ", " — ", " – ", ": ", " - "), preferring
  //    the longest right-cut segment >= 18 chars that fits <= maxLen.
  const separators = [" | ", " — ", " – ", ": ", " - "];
  let bestPrefix = "";
  for (const sep of separators) {
    let idx = clean.indexOf(sep);
    while (idx !== -1) {
      const prefix = clean.slice(0, idx).trim();
      if (prefix.length >= 18 && prefix.length <= maxLen && prefix.length > bestPrefix.length) {
        bestPrefix = prefix;
      }
      idx = clean.indexOf(sep, idx + sep.length);
    }
  }
  if (bestPrefix) return bestPrefix;

  // 4. Strip internal parentheticals if that keeps the core title intact <= maxLen.
  const withoutParens = clean.replace(/\s*\([^)]{1,32}\)/g, "").replace(/\s+/g, " ").trim();
  if (withoutParens.length >= 18 && withoutParens.length <= maxLen) {
    return withoutParens;
  }

  // 5. Try dropping trailing " Template" only when already a long multi-word title
  //    that fits cleanly without it (avoid stripping down below 22 chars).
  if (/\s+Template$/i.test(clean)) {
    const noTemplate = clean.replace(/\s+Template$/i, "").trim();
    if (noTemplate.length >= 22 && noTemplate.length <= maxLen) {
      return noTemplate;
    }
  }

  // 6. Final clean word-boundary clamp (zero ellipses).
  return clampAtWordBoundary(withoutParens.length >= 24 ? withoutParens : clean, maxLen);
}

/**
 * Fits "Templix AI vs Competitor" comparison titles within `maxLen` while
 * preserving high-CTR modifier cues whenever space permits.
 */
export function fitComparisonTitle(rawTitle: string, maxLen = 52): string {
  const clean = normalizeWhitespace(rawTitle).replace(BRAND_SUFFIX_RE, "").trim();
  if (!clean) return "";
  if (clean.length <= maxLen) return clean;

  const match = clean.match(/^(Templix\s+AI\s+vs\.?\s+[^:—–|(\n]+?)(?:\s*[:—–|(]|$)/i);
  if (match) {
    const baseVs = normalizeWhitespace(match[1]);
    const candidates = [
      `${baseVs}: Free Alternative (2026)`,
      `${baseVs} (2026 Comparison)`,
      `${baseVs} Alternative`,
      `${baseVs} Comparison`,
      baseVs,
    ];
    const fitting = candidates.find((c) => c.length <= maxLen);
    if (fitting) return fitting;
    return clampAtWordBoundary(baseVs, maxLen);
  }

  return fitSeoTitle(clean, maxLen);
}

/**
 * Fits a meta description cleanly within `maxLen` (default 158 chars, safely
 * under Google's ~160 char limit) on sentence or whole-word boundaries.
 */
export function fitSeoDescription(rawDesc: string, maxLen = 158): string {
  const clean = normalizeWhitespace(rawDesc);
  if (!clean) return "";
  if (clean.length <= maxLen) return clean;

  // Prefer ending at an existing complete sentence inside [90, maxLen].
  let bestSentenceEnd = -1;
  for (const mark of [". ", "! ", "? "]) {
    let idx = clean.indexOf(mark);
    while (idx !== -1 && idx + 1 <= maxLen) {
      if (idx + 1 >= 90 && idx + 1 > bestSentenceEnd) {
        bestSentenceEnd = idx + 1;
      }
      idx = clean.indexOf(mark, idx + mark.length);
    }
  }
  if (bestSentenceEnd !== -1) {
    return clean.slice(0, bestSentenceEnd).trim();
  }

  const trimmed = clampAtWordBoundary(clean, maxLen - 1).replace(/[.!?]+$/g, "");
  return trimmed ? `${trimmed}.` : clean.slice(0, maxLen);
}

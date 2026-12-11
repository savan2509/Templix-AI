export interface LocalSavedDocument {
  id: string;
  title: string;
  content: any;
  updatedAt: string;
  templateSlug?: string;
}

const DOCS_KEY = "templix_local_documents";
const FAVORITES_KEY = "templix_local_favorites";
const MAX_LOCAL_DOCS = 40;

export function loadLocalDocuments(): LocalSavedDocument[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(DOCS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((d) => d && typeof d.id === "string" && typeof d.title === "string")
      .sort((a, b) => new Date(b.updatedAt || 0).getTime() - new Date(a.updatedAt || 0).getTime());
  } catch {
    return [];
  }
}

export function getLocalDocumentById(id: string): LocalSavedDocument | null {
  return loadLocalDocuments().find((d) => d.id === id) ?? null;
}

export function upsertLocalDocument(doc: LocalSavedDocument): void {
  if (typeof window === "undefined") return;
  try {
    const existing = loadLocalDocuments().filter((d) => d.id !== doc.id);
    const updated = [doc, ...existing].slice(0, MAX_LOCAL_DOCS);
    localStorage.setItem(DOCS_KEY, JSON.stringify(updated));
  } catch {
    // Ignore quota errors on restricted private browsing modes
  }
}

export function removeLocalDocument(id: string): void {
  if (typeof window === "undefined") return;
  try {
    const filtered = loadLocalDocuments().filter((d) => d.id !== id);
    localStorage.setItem(DOCS_KEY, JSON.stringify(filtered));
  } catch {}
}

export function duplicateLocalDocument(id: string): LocalSavedDocument | null {
  const src = getLocalDocumentById(id);
  if (!src) return null;
  const copy: LocalSavedDocument = {
    id: `local_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    title: `${src.title} (Copy)`,
    content: src.content,
    updatedAt: new Date().toISOString(),
    templateSlug: src.templateSlug,
  };
  upsertLocalDocument(copy);
  return copy;
}

export function loadLocalFavorites(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((s) => typeof s === "string") : [];
  } catch {
    return [];
  }
}

export function setLocalFavorite(slug: string, isFavorited: boolean): string[] {
  if (typeof window === "undefined") return [];
  try {
    const current = loadLocalFavorites().filter((s) => s !== slug);
    const next = isFavorited ? [...current, slug] : current;
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
    return next;
  } catch {
    return [];
  }
}

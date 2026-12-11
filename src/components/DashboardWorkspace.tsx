"use client";

import { useEffect, useState, useMemo, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FileText,
  Trash2,
  Star,
  Copy,
  FileDown,
  Search,
  PenTool,
  Plus,
  CheckCircle2,
  AlertCircle,
  X,
  RefreshCw,
} from "lucide-react";
import {
  loadLocalDocuments,
  removeLocalDocument,
  duplicateLocalDocument,
  loadLocalFavorites,
  setLocalFavorite,
  type LocalSavedDocument,
} from "@/lib/local-workspace";
import { exportToPdf, exportToDocx } from "@/features/editor/services";
import { duplicateDocumentAction } from "@/features/editor/actions";

export interface DashboardDocItem {
  id: string;
  title: string;
  updatedAt: string;
  content: any;
  storage: "db" | "local";
}

export interface DashboardFavoriteItem {
  slug: string;
  categorySlug: string;
  title: string;
  description: string;
  categoryName: string;
}

export interface QuickStartTemplateItem {
  slug: string;
  categorySlug: string;
  title: string;
  description: string;
  badge: string;
}

interface DashboardWorkspaceProps {
  locale: string;
  userRole: string;
  workspaceMode: "Cloud Account" | "Instant Browser Workspace";
  serverDocuments: DashboardDocItem[];
  serverFavorites: DashboardFavoriteItem[];
  favoriteCatalogIndex: DashboardFavoriteItem[];
  quickTemplates: QuickStartTemplateItem[];
  deleteServerDocAction: (formData: FormData) => Promise<void>;
}

export default function DashboardWorkspace({
  locale,
  userRole,
  workspaceMode,
  serverDocuments,
  serverFavorites,
  favoriteCatalogIndex,
  quickTemplates,
  deleteServerDocAction,
}: DashboardWorkspaceProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [localDocs, setLocalDocs] = useState<LocalSavedDocument[]>([]);
  const [localFavSlugs, setLocalFavSlugs] = useState<string[]>([]);
  const [removedServerFavs, setRemovedServerFavs] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [busyExportId, setBusyExportId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  useEffect(() => {
    setLocalDocs(loadLocalDocuments());
    setLocalFavSlugs(loadLocalFavorites());
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  const showToast = (message: string, type: "success" | "error" = "success") => {
    setToast({ message, type });
  };

  const mergedDocuments = useMemo<DashboardDocItem[]>(() => {
    const byId = new Map<string, DashboardDocItem>();
    for (const d of serverDocuments) {
      byId.set(d.id, d);
    }
    for (const ld of localDocs) {
      if (!byId.has(ld.id)) {
        byId.set(ld.id, {
          id: ld.id,
          title: ld.title,
          updatedAt: ld.updatedAt,
          content: ld.content,
          storage: "local",
        });
      }
    }
    const q = searchQuery.trim().toLowerCase();
    const list = Array.from(byId.values()).sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
    return q ? list.filter((d) => d.title.toLowerCase().includes(q)) : list;
  }, [localDocs, searchQuery, serverDocuments]);

  const mergedFavorites = useMemo<DashboardFavoriteItem[]>(() => {
    const bySlug = new Map<string, DashboardFavoriteItem>();
    for (const f of serverFavorites) {
      if (!removedServerFavs.includes(f.slug)) {
        bySlug.set(f.slug, f);
      }
    }
    const indexMap = new Map(favoriteCatalogIndex.map((item) => [item.slug, item]));
    for (const slug of localFavSlugs) {
      if (!bySlug.has(slug)) {
        const meta = indexMap.get(slug);
        if (meta) bySlug.set(slug, meta);
      }
    }
    const q = searchQuery.trim().toLowerCase();
    const list = Array.from(bySlug.values());
    return q
      ? list.filter(
          (f) => f.title.toLowerCase().includes(q) || f.categoryName.toLowerCase().includes(q)
        )
      : list;
  }, [favoriteCatalogIndex, localFavSlugs, removedServerFavs, searchQuery, serverFavorites]);

  const handleDuplicate = async (doc: DashboardDocItem) => {
    if (doc.storage === "local" || doc.id.startsWith("local_")) {
      const copy = duplicateLocalDocument(doc.id);
      if (copy) {
        setLocalDocs(loadLocalDocuments());
        showToast("Created duplicate draft");
      }
      return;
    }
    startTransition(async () => {
      const res = await duplicateDocumentAction(doc.id, locale);
      if (res.success) {
        showToast("Duplicated saved document");
        router.refresh();
      } else {
        showToast(res.error || "Could not duplicate document", "error");
      }
    });
  };

  const handleDeleteLocal = (id: string) => {
    removeLocalDocument(id);
    setLocalDocs(loadLocalDocuments());
    showToast("Draft removed");
  };

  const handleExport = async (doc: DashboardDocItem, format: "pdf" | "docx") => {
    if (!doc.content) {
      showToast("Open this document in the editor to export it", "error");
      return;
    }
    setBusyExportId(`${doc.id}:${format}`);
    try {
      if (format === "pdf") {
        await exportToPdf(doc.content, doc.title);
        showToast("PDF downloaded cleanly");
      } else {
        await exportToDocx(doc.content, doc.title);
        showToast("Word document (.docx) downloaded");
      }
    } catch {
      showToast(`Could not export ${format.toUpperCase()}`, "error");
    } finally {
      setBusyExportId(null);
    }
  };

  const handleRemoveFavorite = async (slug: string) => {
    setLocalFavSlugs(setLocalFavorite(slug, false));
    setRemovedServerFavs((prev) => [...prev, slug]);
    try {
      await fetch("/api/favorites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ templateSlug: slug }),
      });
    } catch {}
    showToast("Removed from favorites");
  };

  return (
    <div className="space-y-8">
      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-2xl bg-white dark:bg-zinc-900 shadow-sm">
          <span className="text-xs text-zinc-400 uppercase font-semibold">Saved Files</span>
          <p className="text-2xl font-bold text-zinc-900 dark:text-white mt-1.5">
            {mergedDocuments.length}
          </p>
        </div>
        <div className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-2xl bg-white dark:bg-zinc-900 shadow-sm">
          <span className="text-xs text-zinc-400 uppercase font-semibold">Favorites</span>
          <p className="text-2xl font-bold text-zinc-900 dark:text-white mt-1.5">
            {mergedFavorites.length}
          </p>
        </div>
        <div className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-2xl bg-white dark:bg-zinc-900 shadow-sm">
          <span className="text-xs text-zinc-400 uppercase font-semibold">Export Formats</span>
          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1.5">PDF &amp; Word</p>
        </div>
        <div className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-2xl bg-white dark:bg-zinc-900 shadow-sm">
          <span className="text-xs text-zinc-400 uppercase font-semibold">Workspace</span>
          <p className="text-sm font-bold text-zinc-900 dark:text-white mt-2 truncate" title={userRole}>
            {workspaceMode}
          </p>
        </div>
      </div>

      {/* Filter bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Filter your saved documents and favorites..."
          aria-label="Filter saved documents and favorites"
          className="w-full h-10 pl-10 pr-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
        />
      </div>

      {/* Main workspace listing */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Saved Documents */}
        <div className="lg:col-span-2 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
              <FileText className="h-5 w-5 text-blue-500" />
              <span>My Saved Documents</span>
            </h2>
            <Link
              href={`/${locale}/editor/new?template=invoice-blank`}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
            >
              <Plus className="h-3.5 w-3.5" /> Blank Invoice
            </Link>
          </div>

          <div className="space-y-3">
            {mergedDocuments.length === 0 ? (
              <div className="p-8 border border-zinc-200 dark:border-zinc-800 rounded-2xl bg-white dark:bg-zinc-900 space-y-5">
                <div className="text-center space-y-1.5">
                  <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                    {searchQuery
                      ? "No saved documents match your filter."
                      : "Start your first document"}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {searchQuery
                      ? "Try clearing the search box above."
                      : "Pick a popular template below to customize and export PDF or Word in seconds."}
                  </p>
                </div>

                {!searchQuery && (
                  <div className="grid sm:grid-cols-2 gap-3">
                    {quickTemplates.map((tpl) => (
                      <Link
                        key={tpl.slug}
                        href={`/${locale}/editor/new?template=${tpl.slug}`}
                        className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-blue-500/50 hover:bg-blue-50/30 dark:hover:bg-blue-950/20 transition-all space-y-1 group"
                      >
                        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                          {tpl.badge}
                        </span>
                        <p className="text-sm font-bold text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 flex items-center justify-between gap-2">
                          <span className="truncate">{tpl.title}</span>
                          <PenTool className="h-3.5 w-3.5 shrink-0 opacity-60" />
                        </p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-1">
                          {tpl.description}
                        </p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              mergedDocuments.map((doc) => (
                <div
                  key={doc.id}
                  className="p-4 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-2 min-w-0">
                      <Link
                        href={`/${locale}/editor/${doc.id}`}
                        className="font-bold text-zinc-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors truncate block text-sm sm:text-base"
                      >
                        {doc.title}
                      </Link>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 shrink-0">
                        {doc.storage === "db" ? "Synced" : "Browser Draft"}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400">
                      Last edited: {new Date(doc.updatedAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 flex-wrap shrink-0">
                    <Link
                      href={`/${locale}/editor/${doc.id}`}
                      className="h-8 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center justify-center transition-colors"
                    >
                      Edit
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleExport(doc, "pdf")}
                      disabled={busyExportId === `${doc.id}:pdf`}
                      title="Download PDF"
                      className="h-8 px-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-300 flex items-center gap-1 disabled:opacity-50"
                    >
                      {busyExportId === `${doc.id}:pdf` ? (
                        <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <FileDown className="h-3.5 w-3.5" />
                      )}
                      <span>PDF</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleExport(doc, "docx")}
                      disabled={busyExportId === `${doc.id}:docx`}
                      title="Download Word (.docx)"
                      className="h-8 px-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-300 flex items-center gap-1 disabled:opacity-50"
                    >
                      {busyExportId === `${doc.id}:docx` ? (
                        <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <FileDown className="h-3.5 w-3.5" />
                      )}
                      <span>Word</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDuplicate(doc)}
                      disabled={isPending}
                      title="Duplicate document"
                      aria-label={`Duplicate ${doc.title}`}
                      className="p-2 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-white rounded-lg transition-colors"
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </button>

                    {doc.storage === "local" ? (
                      <button
                        type="button"
                        onClick={() => handleDeleteLocal(doc.id)}
                        title="Delete saved draft"
                        aria-label={`Delete ${doc.title}`}
                        className="p-2 border border-zinc-200 dark:border-zinc-800 hover:border-red-200 hover:bg-red-50 text-zinc-400 hover:text-red-500 dark:hover:bg-red-950/20 rounded-lg transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    ) : (
                      <form action={deleteServerDocAction}>
                        <input type="hidden" name="id" value={doc.id} />
                        <input type="hidden" name="locale" value={locale} />
                        <button
                          type="submit"
                          title="Delete saved document"
                          aria-label={`Delete ${doc.title}`}
                          className="p-2 border border-zinc-200 dark:border-zinc-800 hover:border-red-200 hover:bg-red-50 text-zinc-400 hover:text-red-500 dark:hover:bg-red-950/20 rounded-lg transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right: Favorites & Quick Actions */}
        <div className="space-y-6">
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
              <Star className="h-5 w-5 text-amber-500 fill-amber-500" />
              <span>Favorite Templates</span>
            </h2>

            <div className="space-y-3">
              {mergedFavorites.length === 0 ? (
                <div className="p-6 border border-zinc-200 dark:border-zinc-800 rounded-2xl bg-white dark:bg-zinc-900 text-center space-y-2">
                  <p className="text-zinc-500 dark:text-zinc-400 text-sm">
                    No bookmarked templates yet.
                  </p>
                  <Link
                    href={`/${locale}/templates`}
                    className="inline-block text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Browse templates &amp; tap the heart icon
                  </Link>
                </div>
              ) : (
                mergedFavorites.map((fav) => (
                  <div
                    key={fav.slug}
                    className="p-4 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl shadow-sm hover:border-blue-500/30 transition-all space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/${locale}/templates/${fav.categorySlug}/${fav.slug}`}
                        className="min-w-0 flex-1 space-y-0.5"
                      >
                        <span className="text-[9px] uppercase tracking-wider font-bold text-blue-600 dark:text-blue-400 block">
                          {fav.categoryName}
                        </span>
                        <h4 className="font-bold text-sm text-zinc-900 dark:text-white truncate hover:text-blue-600 dark:hover:text-blue-400">
                          {fav.title}
                        </h4>
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleRemoveFavorite(fav.slug)}
                        aria-label={`Remove ${fav.title} from favorites`}
                        className="p-1 rounded-md text-zinc-400 hover:text-red-500"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="text-zinc-500 dark:text-zinc-400 text-xs line-clamp-1">
                      {fav.description}
                    </p>
                    <div className="pt-1 flex items-center gap-2">
                      <Link
                        href={`/${locale}/editor/new?template=${fav.slug}`}
                        className="h-7 px-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-semibold inline-flex items-center gap-1"
                      >
                        <PenTool className="h-3 w-3" /> Edit Now
                      </Link>
                      <Link
                        href={`/${locale}/templates/${fav.categorySlug}/${fav.slug}`}
                        className="h-7 px-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-[11px] font-semibold text-zinc-600 dark:text-zinc-300 inline-flex items-center"
                      >
                        Preview
                      </Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold shadow-lg border ${
            toast.type === "error"
              ? "bg-red-50 dark:bg-red-950/90 border-red-200 dark:border-red-800 text-red-700 dark:text-red-200"
              : "bg-zinc-900 dark:bg-zinc-100 border-zinc-800 dark:border-zinc-200 text-white dark:text-zinc-900"
          }`}
        >
          {toast.type === "error" ? (
            <AlertCircle className="h-4 w-4 shrink-0" />
          ) : (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 dark:text-emerald-600" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}

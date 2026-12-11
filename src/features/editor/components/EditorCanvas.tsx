"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { TableKit } from "@tiptap/extension-table";
import { exportToDocx, exportToPdf } from "../services";
import { saveDocumentAction, rewriteTextAction } from "../actions";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { TemplateEngine } from "@/features/templates/engine";
import { getLocalDocumentById, upsertLocalDocument } from "@/lib/local-workspace";
import {
  trackTemplateOpened,
  trackTemplateCustomized,
  trackPdfExported,
  trackDocxExported,
  trackTemplateDownload,
} from "@/lib/analytics";
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Heading1,
  Heading2,
  FileDown,
  ArrowLeft,
  Sparkles,
  RefreshCw,
  Copy,
  Undo2,
  Redo2,
  Save,
  Printer,
  Table as TableIcon,
  Plus,
  Minus,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";

interface EditorCanvasProps {
  docId: string;
  initialTitle: string;
  initialContent: any;
  prefills?: Record<string, string>;
  isLoggedIn?: boolean;
}

interface ToastState {
  message: string;
  type: "success" | "error";
}

export default function EditorCanvas({
  docId,
  initialTitle,
  initialContent,
  prefills = {},
  isLoggedIn = false,
}: EditorCanvasProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentLocale = pathname.split("/")[1] || "en";

  const templateQuerySlug = searchParams.get("template") || undefined;
  const gaTemplate = templateQuerySlug || docId;
  const openedRef = useRef(false);
  const customizedRef = useRef(false);

  const [title, setTitle] = useState(initialTitle);
  const [saveStatus, setSaveStatus] = useState<"saved" | "saving" | "unsaved" | "error">("saved");
  const [aiSidebarOpen, setAiSidebarOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [missingLocalNotice, setMissingLocalNotice] = useState(false);

  const [exportingPdf, setExportingPdf] = useState(false);
  const [exportingDocx, setExportingDocx] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  // AI Configurations and Processing States
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [selectedTone, setSelectedTone] = useState("professional");
  const [selectedPromptVersion, setSelectedPromptVersion] = useState<"v1" | "v2">("v2");

  const activeDocIdRef = useRef(docId);
  const titleRef = useRef(title);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inFlightSaveRef = useRef<Promise<void> | null>(null);
  const pendingSaveRef = useRef<{ json: any; title: string } | null>(null);
  const hydratedLocalRef = useRef(false);

  const showToast = useCallback((message: string, type: "success" | "error" = "success") => {
    setToast({ message, type });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  const performSave = useCallback(
    async (json: any, currentTitle: string) => {
      if (!isLoggedIn) {
        setSaveStatus("saved");
        return;
      }

      if (inFlightSaveRef.current) {
        pendingSaveRef.current = { json, title: currentTitle };
        return;
      }

      const execute = async () => {
        let currentPayload: { json: any; title: string } | null = {
          json,
          title: currentTitle,
        };
        while (currentPayload) {
          const batch = currentPayload;
          pendingSaveRef.current = null;
          setSaveStatus("saving");
          try {
            const res = await saveDocumentAction(
              activeDocIdRef.current,
              batch.title,
              batch.json,
              currentLocale
            );
            if (res.success) {
              setSaveStatus("saved");
              const nextId = res.id || activeDocIdRef.current;
              if (res.storage === "local" || nextId.startsWith("local_")) {
                upsertLocalDocument({
                  id: nextId,
                  title: batch.title.trim() || "Untitled Document",
                  content: batch.json,
                  updatedAt: new Date().toISOString(),
                  templateSlug: templateQuerySlug,
                });
              }
              if (nextId !== activeDocIdRef.current) {
                activeDocIdRef.current = nextId;
                window.history.replaceState(null, "", `/${currentLocale}/editor/${nextId}`);
              }
            } else {
              setSaveStatus("error");
              if (res.error) showToast(res.error, "error");
            }
          } catch {
            setSaveStatus("error");
          }
          currentPayload = pendingSaveRef.current;
        }
      };

      const promise = execute().finally(() => {
        inFlightSaveRef.current = null;
      });
      inFlightSaveRef.current = promise;
      await promise;
    },
    [currentLocale, isLoggedIn, showToast, templateQuerySlug]
  );

  const scheduleAutoSave = useCallback(
    (json: any, currentTitle: string) => {
      setSaveStatus("unsaved");
      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current);
      }
      saveTimerRef.current = setTimeout(() => {
        void performSave(json, currentTitle);
      }, 800);
    },
    [performSave]
  );

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [StarterKit, TableKit],
    content: TemplateEngine.renderTemplate(initialContent, prefills),
    editorProps: {
      attributes: {
        class:
          "prose prose-sm md:prose-base focus:outline-none w-full max-w-none bg-white p-4 sm:p-8 md:p-12 min-h-[1056px] shadow-sm border border-zinc-200 dark:border-zinc-800 text-zinc-900 rounded-2xl mx-auto",
      },
    },
    onUpdate({ editor: ed }) {
      if (!customizedRef.current) {
        customizedRef.current = true;
        trackTemplateCustomized(gaTemplate);
      }
      scheduleAutoSave(ed.getJSON(), titleRef.current);
    },
  });

  // Hydrate browser-persisted local_* documents once Tiptap mounts
  useEffect(() => {
    if (!editor || hydratedLocalRef.current) return;
    hydratedLocalRef.current = true;
    if (docId.startsWith("local_")) {
      const localDoc = getLocalDocumentById(docId);
      if (localDoc) {
        setTitle(localDoc.title);
        titleRef.current = localDoc.title;
        if (localDoc.content) {
          editor.commands.setContent(localDoc.content);
        }
      } else {
        setMissingLocalNotice(true);
      }
    }
  }, [docId, editor]);

  // Flush pending auto-save on Ctrl/Cmd+S
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (!editor) return;
        if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
        void performSave(editor.getJSON(), titleRef.current).then(() =>
          showToast("Document saved")
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [editor, performSave, showToast]);

  // Clear pending timer on unmount
  useEffect(() => {
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, []);

  // Template opened in the editor — fire once on mount.
  useEffect(() => {
    if (openedRef.current) return;
    openedRef.current = true;
    trackTemplateOpened(gaTemplate);
  }, [gaTemplate]);

  const handleTitleChange = (newTitle: string) => {
    setTitle(newTitle);
    titleRef.current = newTitle;
    if (editor) {
      scheduleAutoSave(editor.getJSON(), newTitle);
    }
  };

  const handleManualSave = async () => {
    if (!editor) return;
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    await performSave(editor.getJSON(), titleRef.current);
    showToast("Document saved");
  };

  const handleAIRewrite = async () => {
    if (!isLoggedIn) {
      setLoginModalOpen(true);
      return;
    }
    if (!editor) return;

    setAiError(null);
    const { from, to } = editor.state.selection;
    const selectedText = editor.state.doc.textBetween(from, to, " ");

    if (!selectedText.trim()) {
      setAiError("Select text inside the document first, then click Rewrite.");
      return;
    }

    setAiLoading(true);
    try {
      const res = await rewriteTextAction(selectedText, selectedPromptVersion, selectedTone);
      if (res.success && res.result) {
        editor.chain().focus().insertContentAt({ from, to }, res.result).run();
        showToast("Selection rewritten");
      } else {
        setAiError(res.error || "Could not rewrite selected text. Try again.");
      }
    } catch {
      setAiError("Could not reach AI rewrite service. Please try again.");
    } finally {
      setAiLoading(false);
    }
  };

  const requireLoginOrFlush = async () => {
    if (!isLoggedIn) {
      setLoginModalOpen(true);
      return false;
    }
    if (editor && saveStatus === "unsaved") {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      await performSave(editor.getJSON(), titleRef.current);
    }
    return true;
  };

  const handleExportPDF = async () => {
    if (!editor || !(await requireLoginOrFlush())) return;
    setExportingPdf(true);
    try {
      await exportToPdf(editor.getJSON(), title);
      trackPdfExported(gaTemplate);
      trackTemplateDownload(gaTemplate, "pdf");
      showToast("PDF downloaded cleanly");
    } catch {
      showToast("Could not generate PDF. Please try again.", "error");
    } finally {
      setExportingPdf(false);
    }
  };

  const handleExportDOCX = async () => {
    if (!editor || !(await requireLoginOrFlush())) return;
    setExportingDocx(true);
    try {
      await exportToDocx(editor.getJSON(), title);
      trackDocxExported(gaTemplate);
      trackTemplateDownload(gaTemplate, "docx");
      showToast("Word document (.docx) downloaded");
    } catch {
      showToast("Could not generate Word document. Please try again.", "error");
    } finally {
      setExportingDocx(false);
    }
  };

  const handleCopyText = async () => {
    if (!editor) return;
    try {
      await navigator.clipboard.writeText(editor.getText());
      showToast("Document text copied to clipboard");
    } catch {
      showToast("Clipboard access unavailable in this browser", "error");
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleBack = async () => {
    if (editor && isLoggedIn && saveStatus === "unsaved") {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      await performSave(editor.getJSON(), titleRef.current);
    }
    router.push(`/${currentLocale}/dashboard`);
  };

  if (!editor) return null;

  const isInTable = editor.isActive("table");

  return (
    <div className="editor-workspace-root flex flex-col h-[calc(100vh-64px)] w-full overflow-hidden bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors">
      {/* Editor sub-header / control row */}
      <header
        data-editor-print-hide
        className="flex flex-wrap h-auto min-h-14 items-center justify-between gap-2 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 sm:px-6 py-2 shrink-0 shadow-sm"
      >
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
          <button
            onClick={handleBack}
            title="Save and return to Dashboard"
            className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg text-zinc-500 hover:text-zinc-950 transition-colors shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <input
            type="text"
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            aria-label="Document title"
            className="min-w-0 flex-1 max-w-[45vw] sm:max-w-md font-bold text-sm sm:text-base bg-transparent border-0 border-b border-transparent hover:border-zinc-200 focus:border-blue-500 focus:ring-0 p-1 focus:outline-none rounded"
          />

          <div className="flex items-center gap-1.5 text-xs font-semibold shrink-0">
            {saveStatus === "saving" && (
              <span className="flex items-center gap-1 text-zinc-400">
                <RefreshCw className="h-3 w-3 animate-spin" />
                <span className="hidden sm:inline">Saving...</span>
              </span>
            )}
            {saveStatus === "unsaved" && (
              <span className="text-amber-600 dark:text-amber-400">Unsaved</span>
            )}
            {saveStatus === "saved" && (
              <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Saved</span>
              </span>
            )}
            {saveStatus === "error" && (
              <span className="text-red-500">Save failed</span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap justify-end">
          <button
            onClick={handleManualSave}
            title="Save document (Ctrl+S)"
            className="flex items-center gap-1.5 h-9 px-3 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-300"
          >
            <Save className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Save</span>
          </button>

          <button
            onClick={handlePrint}
            title="Print or Browser PDF"
            className="hidden sm:flex items-center gap-1.5 h-9 px-3 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-300"
          >
            <Printer className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Print</span>
          </button>

          <button
            onClick={handleExportPDF}
            disabled={exportingPdf}
            className="flex items-center gap-1.5 h-9 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs disabled:opacity-60 transition-colors"
          >
            {exportingPdf ? (
              <RefreshCw className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <FileDown className="h-3.5 w-3.5" />
            )}
            <span>{exportingPdf ? "Exporting..." : "Export PDF"}</span>
          </button>

          <button
            onClick={handleExportDOCX}
            disabled={exportingDocx}
            className="flex items-center gap-1.5 h-9 px-3 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-xs font-bold text-zinc-700 dark:text-zinc-300 disabled:opacity-60"
          >
            {exportingDocx ? (
              <RefreshCw className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <FileDown className="h-3.5 w-3.5" />
            )}
            <span>{exportingDocx ? "Exporting..." : "Word (.docx)"}</span>
          </button>

          <button
            onClick={() => setAiSidebarOpen(!aiSidebarOpen)}
            className={`flex items-center gap-1.5 h-9 px-3 rounded-lg text-xs font-bold transition-all shadow-sm ${
              aiSidebarOpen
                ? "bg-violet-600 hover:bg-violet-700 text-white"
                : "border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
            }`}
          >
            <Sparkles className="h-4 w-4 text-violet-500" />
            <span className="hidden sm:inline">AI Rewrite</span>
          </button>
        </div>
      </header>

      {/* Non-blocking status toast */}
      {toast && (
        <div
          data-editor-print-hide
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
          <button
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="opacity-70 hover:opacity-100"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {missingLocalNotice && (
        <div
          data-editor-print-hide
          className="bg-amber-50 dark:bg-amber-950/30 border-b border-amber-200 dark:border-amber-900/40 px-4 py-2 text-xs text-amber-800 dark:text-amber-200 flex items-center justify-between"
        >
          <span>
            This saved browser draft was not found locally (or was cleared). Editing a fresh document — click Save to store a new copy.
          </span>
          <button onClick={() => setMissingLocalNotice(false)} className="font-bold ml-3 underline">
            Dismiss
          </button>
        </div>
      )}

      {/* Editor Body Area */}
      <div className="relative flex flex-1 w-full overflow-hidden">
        {/* Editor Main Canvas */}
        <div className="flex-1 min-w-0 flex flex-col items-center overflow-y-auto p-3 sm:p-8 border-r border-zinc-200 dark:border-zinc-800 relative">
          {/* Floating formatting & table toolbar */}
          <div
            data-editor-print-hide
            className="mb-4 flex flex-wrap items-center gap-1 p-1.5 border border-zinc-200/80 dark:border-zinc-800/80 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-sm rounded-xl shadow-md shrink-0"
          >
            <button
              type="button"
              title="Undo"
              onClick={() => editor.chain().focus().undo().run()}
              disabled={!editor.can().undo()}
              className="p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 disabled:opacity-35"
            >
              <Undo2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              title="Redo"
              onClick={() => editor.chain().focus().redo().run()}
              disabled={!editor.can().redo()}
              className="p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 disabled:opacity-35"
            >
              <Redo2 className="h-4 w-4" />
            </button>

            <div className="w-[1px] h-4 bg-zinc-200 dark:bg-zinc-800 mx-1" />

            <button
              type="button"
              title="Bold"
              onClick={() => editor.chain().focus().toggleBold().run()}
              className={`p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 ${
                editor.isActive("bold") ? "text-blue-500 bg-blue-50 dark:bg-blue-950/40" : "text-zinc-600 dark:text-zinc-400"
              }`}
            >
              <Bold className="h-4 w-4" />
            </button>
            <button
              type="button"
              title="Italic"
              onClick={() => editor.chain().focus().toggleItalic().run()}
              className={`p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 ${
                editor.isActive("italic") ? "text-blue-500 bg-blue-50 dark:bg-blue-950/40" : "text-zinc-600 dark:text-zinc-400"
              }`}
            >
              <Italic className="h-4 w-4" />
            </button>

            <div className="w-[1px] h-4 bg-zinc-200 dark:bg-zinc-800 mx-1" />

            <button
              type="button"
              title="Heading 1"
              onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
              className={`p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 ${
                editor.isActive("heading", { level: 1 }) ? "text-blue-500 bg-blue-50 dark:bg-blue-950/40" : "text-zinc-600 dark:text-zinc-400"
              }`}
            >
              <Heading1 className="h-4 w-4" />
            </button>
            <button
              type="button"
              title="Heading 2"
              onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
              className={`p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 ${
                editor.isActive("heading", { level: 2 }) ? "text-blue-500 bg-blue-50 dark:bg-blue-950/40" : "text-zinc-600 dark:text-zinc-400"
              }`}
            >
              <Heading2 className="h-4 w-4" />
            </button>

            <div className="w-[1px] h-4 bg-zinc-200 dark:bg-zinc-800 mx-1" />

            <button
              type="button"
              title="Bullet List"
              onClick={() => editor.chain().focus().toggleBulletList().run()}
              className={`p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 ${
                editor.isActive("bulletList") ? "text-blue-500 bg-blue-50 dark:bg-blue-950/40" : "text-zinc-600 dark:text-zinc-400"
              }`}
            >
              <List className="h-4 w-4" />
            </button>
            <button
              type="button"
              title="Numbered List"
              onClick={() => editor.chain().focus().toggleOrderedList().run()}
              className={`p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 ${
                editor.isActive("orderedList") ? "text-blue-500 bg-blue-50 dark:bg-blue-950/40" : "text-zinc-600 dark:text-zinc-400"
              }`}
            >
              <ListOrdered className="h-4 w-4" />
            </button>

            <div className="w-[1px] h-4 bg-zinc-200 dark:bg-zinc-800 mx-1" />

            <button
              type="button"
              title="Insert Table"
              onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}
              className={`p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center gap-1 text-xs font-medium ${
                isInTable ? "text-blue-500 bg-blue-50 dark:bg-blue-950/40" : "text-zinc-600 dark:text-zinc-400"
              }`}
            >
              <TableIcon className="h-4 w-4" />
            </button>

            {isInTable && (
              <>
                <button
                  type="button"
                  title="Add table row below"
                  onClick={() => editor.chain().focus().addRowAfter().run()}
                  className="px-2 py-1 rounded-lg text-[11px] font-semibold bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 flex items-center gap-0.5"
                >
                  <Plus className="h-3 w-3" /> Row
                </button>
                <button
                  type="button"
                  title="Remove current row"
                  onClick={() => editor.chain().focus().deleteRow().run()}
                  className="px-2 py-1 rounded-lg text-[11px] font-semibold bg-zinc-100 hover:bg-red-100 dark:bg-zinc-800 dark:hover:bg-red-950/40 text-zinc-700 dark:text-zinc-200 hover:text-red-600 flex items-center gap-0.5"
                >
                  <Minus className="h-3 w-3" /> Row
                </button>
                <button
                  type="button"
                  title="Add table column after"
                  onClick={() => editor.chain().focus().addColumnAfter().run()}
                  className="px-2 py-1 rounded-lg text-[11px] font-semibold bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 flex items-center gap-0.5"
                >
                  <Plus className="h-3 w-3" /> Col
                </button>
                <button
                  type="button"
                  title="Remove current column"
                  onClick={() => editor.chain().focus().deleteColumn().run()}
                  className="px-2 py-1 rounded-lg text-[11px] font-semibold bg-zinc-100 hover:bg-red-100 dark:bg-zinc-800 dark:hover:bg-red-950/40 text-zinc-700 dark:text-zinc-200 hover:text-red-600 flex items-center gap-0.5"
                >
                  <Minus className="h-3 w-3" /> Col
                </button>
              </>
            )}

            <div className="w-[1px] h-4 bg-zinc-200 dark:bg-zinc-800 mx-1" />

            <button
              type="button"
              title="Copy plain text"
              onClick={handleCopyText}
              className="p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 flex items-center gap-1"
            >
              <Copy className="h-4 w-4" />
            </button>
          </div>

          {/* Actual Tiptap Document Paper Canvas */}
          <div className="w-full flex-1 max-w-4xl">
            <EditorContent editor={editor} />
          </div>
        </div>

        {/* AI Writing Assistant Side Panel */}
        {aiSidebarOpen && (
          <aside
            data-editor-print-hide
            className="absolute inset-0 z-20 w-full sm:static sm:inset-auto sm:z-auto sm:w-80 border-l border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 sm:p-6 flex flex-col justify-between shrink-0 overflow-y-auto"
          >
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="px-2 py-0.5 rounded bg-violet-50 dark:bg-violet-950 text-violet-600 dark:text-violet-300 font-bold text-[10px] uppercase tracking-wider">
                    Smart Assistant
                  </span>
                  <h3 className="font-bold text-lg text-zinc-900 dark:text-white mt-1.5 flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4 text-violet-500" />
                    <span>AI Writing Assistant</span>
                  </h3>
                  <p className="text-zinc-500 dark:text-zinc-400 text-xs mt-1 leading-relaxed">
                    Highlight any paragraph or clause on the page and rewrite it in your preferred tone.
                  </p>
                </div>
                <button
                  onClick={() => setAiSidebarOpen(false)}
                  aria-label="Close AI panel"
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 sm:hidden"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                <div className="space-y-2">
                  <span className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                    Rewrite Mode
                  </span>
                  <div className="flex gap-1.5 p-1 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-[10px] font-semibold">
                    <button
                      onClick={() => setSelectedPromptVersion("v1")}
                      className={`flex-1 py-1.5 rounded-lg transition-all text-center ${
                        selectedPromptVersion === "v1"
                          ? "bg-white text-zinc-950 shadow-sm dark:bg-zinc-900 dark:text-white"
                          : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300"
                      }`}
                    >
                      Quick Clean
                    </button>
                    <button
                      onClick={() => setSelectedPromptVersion("v2")}
                      className={`flex-1 py-1.5 rounded-lg transition-all text-center ${
                        selectedPromptVersion === "v2"
                          ? "bg-white text-zinc-950 shadow-sm dark:bg-zinc-900 dark:text-white"
                          : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300"
                      }`}
                    >
                      Polished Pro
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                    Action
                  </span>
                  <button
                    onClick={handleAIRewrite}
                    disabled={aiLoading}
                    className="flex items-center justify-center gap-2 h-11 w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600 text-xs font-bold transition-all shadow-sm disabled:opacity-50"
                  >
                    {aiLoading ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" />
                        <span>Rewriting Selection...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" />
                        <span>Rewrite selected text</span>
                      </>
                    )}
                  </button>
                  {aiError && (
                    <p className="text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/40 rounded-lg px-3 py-2">
                      {aiError}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <span className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                    Tone
                  </span>
                  <div className="flex flex-col gap-1.5">
                    {[
                      { key: "professional", label: "Professional Corporate" },
                      { key: "friendly", label: "Friendly & Warm" },
                      { key: "concise", label: "Brief & Concise" },
                    ].map((tone) => (
                      <button
                        key={tone.key}
                        onClick={() => setSelectedTone(tone.key)}
                        className={`flex items-center justify-between w-full h-10 px-3 rounded-lg border text-xs font-medium transition-all text-left ${
                          selectedTone === tone.key
                            ? "border-blue-500 text-blue-600 bg-blue-50/30 dark:bg-blue-950/20"
                            : "border-zinc-100 hover:border-blue-500/50 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300"
                        }`}
                      >
                        <span>{tone.label}</span>
                        <ChevronRight className="h-3.5 w-3.5 opacity-50" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200/50 dark:border-blue-900/30 space-y-1.5 mt-4">
              <h4 className="font-bold text-xs text-zinc-800 dark:text-zinc-200">
                Tip: Invoice & Line-Item Tables
              </h4>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Click any table cell in your document to reveal the <strong className="font-semibold">+ Row</strong> and <strong className="font-semibold">+ Col</strong> buttons in the toolbar.
              </p>
            </div>
          </aside>
        )}

        {loginModalOpen && (
          <div
            data-editor-print-hide
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          >
            <div className="relative w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-2xl space-y-6">
              <div className="text-center space-y-2">
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                  Sign in to Save & Export
                </h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
                  Create a free account or instant workspace to save edits, download clean PDF and Word files, and unlock AI rewriting.
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  onClick={() => {
                    const returnUrl = encodeURIComponent(window.location.pathname + window.location.search);
                    router.push(`/${currentLocale}/login?next=${returnUrl}`);
                  }}
                  className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-xl shadow-md transition-colors"
                >
                  Create Account / Sign In
                </button>
                <button
                  onClick={() => setLoginModalOpen(false)}
                  className="w-full h-11 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 font-semibold text-sm text-zinc-700 dark:text-zinc-300 rounded-xl transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ChevronRight(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

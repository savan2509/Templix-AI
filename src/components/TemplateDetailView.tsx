"use client";

import { useEffect, useState } from "react";
import { FileText, ArrowRight, CheckCircle2, PenTool, Sparkles, Loader2 } from "lucide-react";
import DocumentPaper from "./DocumentPaper";
import { getTemplateValues } from "@/features/templates/sample-values";
import { getDictionary } from "@/lib/i18n";
import { createClient } from "@/lib/supabase/client";
import { parseGuestSessionCookie } from "@/lib/guest-session";
import { trackCTAClick } from "@/lib/analytics";
import { aiFillTemplateAction } from "@/features/tools/ai-actions";
import SocialShare from "./SocialShare";
import { siteConfig } from "@/config/site";

interface TemplateContent {
  title: string;
  fields: string[];
  layout: {
    header?: string;
    footer?: string;
  };
  styles: {
    primaryColor?: string;
    secondaryColor?: string;
  };
  editorState: {
    type: string;
    content: any[];
  };
}

interface TemplateDetailViewProps {
  locale: string;
  template: {
    id: string;
    slug: string;
    title: string;
    description: string;
    isPremium: boolean;
    categorySlug: string;
    categoryName: string;
    content: TemplateContent;
  };
}

export default function TemplateDetailView({ locale, template }: TemplateDetailViewProps) {

  const dict = getDictionary(locale);
  const t = dict.templates;
  const common = dict.common;
  const categoryLabel =
    common.categoryNames[template.categorySlug as keyof typeof common.categoryNames] ??
    template.categoryName;

  const qualityPrimary =
    template.categorySlug === "resumes"
      ? t.qualityAts
      : template.categorySlug === "invoices" || template.categorySlug === "quotations"
        ? t.qualityAudit
        : t.qualityStandard;

  const defaultFieldValues = getTemplateValues(template);

  // Initialize form state for the template's declared fields (shared sample values).
  const [fieldValues, setFieldValues] = useState<Record<string, string>>(defaultFieldValues);

  // User auth state:
  //   null  → auth resolving
  //   true  → signed in (Supabase or local guest session cookie)
  //   false → signed out / guest preview; editing requires sign-in
  const [canEdit, setCanEdit] = useState<boolean | null>(null);

  useEffect(() => {
    const hasGuestCookie = () => {
      const match = document.cookie
        .split(";")
        .map((c) => c.trim())
        .find((c) => c.startsWith("templix_guest_session="));
      if (!match) return false;
      const raw = match.slice("templix_guest_session=".length);
      return Boolean(parseGuestSessionCookie(raw));
    };

    const guestActive = hasGuestCookie() || Boolean(localStorage.getItem("templix_guest_user") && hasGuestCookie());
    const supabase = createClient();
    if (!supabase) {
      setCanEdit(guestActive);
      return;
    }
    let active = true;
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (active) setCanEdit(Boolean(user) || guestActive);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setCanEdit(Boolean(session?.user) || hasGuestCookie());
    });
    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleInputChange = (field: string, val: string) => {
    setFieldValues((prev) => ({ ...prev, [field]: val }));
  };

  // ── AI Fill ─────────────────────────────────────────────────────────────────
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const handleAiFill = async () => {
    setAiError(null);
    setAiLoading(true);
    try {
      const res = await aiFillTemplateAction(template.title, template.content.fields, aiPrompt);
      if (res.ok && res.values) {
        setFieldValues((prev) => ({ ...prev, ...res.values }));
      } else {
        setAiError(res.error || "Couldn't generate. Try again.");
      }
    } catch {
      setAiError("Something went wrong. Please try again.");
    } finally {
      setAiLoading(false);
    }
  };

  const getEditorUrl = () => {
    const params = new URLSearchParams();
    params.set("template", template.slug);
    // Serialize only modified fields — /editor/new already layers sample defaults
    // underneath, so keeping defaults out keeps redirect URLs short and clean.
    Object.entries(fieldValues).forEach(([k, v]) => {
      if (v && v !== defaultFieldValues[k]) {
        params.set(`field_${k}`, v);
      }
    });
    return `/${locale}/editor/new?${params.toString()}`;
  };

  return (
    <>
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left side: parameters controller form */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 border border-zinc-200 dark:border-zinc-800 rounded-2xl bg-white dark:bg-zinc-900 shadow-sm space-y-5">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                {categoryLabel}
              </span>
              <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white mt-1">
                {t.customizeVariables}
              </h2>
              <p className="text-zinc-500 dark:text-zinc-400 text-xs mt-1">
                {t.fillParams}
              </p>
            </div>

            {(template.slug === "invoice-plumbing" || template.slug === "invoice-timesheet") && (
              <a href="#document-preview" className="inline-block text-sm font-medium text-blue-600 dark:text-blue-400 underline underline-offset-4">
                {template.slug === "invoice-plumbing"
                  ? "View completed plumbing invoice example"
                  : "View completed timesheet invoice example"}
              </a>
            )}

            {/* Free Instant Guest Access Badge */}
            {canEdit !== true && (
              <div className="p-3 rounded-xl border flex items-center justify-between text-xs bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200/80 dark:border-emerald-900/40 text-emerald-800 dark:text-emerald-200">
                <div className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Free template preview</span>
                </div>
                <span className="font-bold text-[11px] px-2.5 py-0.5 rounded-md bg-white dark:bg-zinc-800 shadow-xs border border-zinc-200 dark:border-zinc-700 text-emerald-700 dark:text-emerald-300">
                  Sign in to edit & export
                </span>
              </div>
            )}

            {/* AI Fill — describe the situation, Gemini fills every field */}
            <div className="rounded-xl border border-violet-200 dark:border-violet-900/60 bg-violet-50/60 dark:bg-violet-950/20 p-3 space-y-2">
              <label htmlFor="ai-fill" className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                <Sparkles className="h-3.5 w-3.5 animate-bounce-subtle" /> Fill with AI
              </label>
              <textarea
                id="ai-fill"
                rows={2}
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="Describe your situation — e.g. Web design for a dental clinic, ₹40,000, due in 2 weeks"
                className="w-full px-3 py-2 rounded-lg border border-violet-200 dark:border-violet-900/60 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all resize-none"
              />
              <button
                onClick={handleAiFill}
                disabled={aiLoading || !aiPrompt.trim()}
                className="btn-shimmer w-full h-9 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed hover:from-violet-700 hover:to-fuchsia-700 transition-all shadow-xs active:scale-98 cursor-pointer"
              >
                {aiLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
                {aiLoading ? "Generating…" : "Generate & fill the fields"}
              </button>
              {aiError && <p className="text-[11px] text-red-600 dark:text-red-400">{aiError}</p>}
            </div>

            <div className="space-y-4 max-h-[360px] overflow-y-auto overflow-x-hidden pr-3">
              {template.content.fields.map((field) => (
                <div key={field} className="space-y-1">
                  <label htmlFor={`field-${field}`} className="block text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                    {field.replace(/([A-Z])/g, " $1").replace(/[_-]+/g, " ").trim().replace(/\b\w/g, (c) => c.toUpperCase())}
                  </label>
                  <input
                    id={`field-${field}`}
                    type="text"
                    value={fieldValues[field] || ""}
                    onChange={(e) => handleInputChange(field, e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 space-y-3">
              <a
                href={getEditorUrl()}
                onClick={() => trackCTAClick("customize_in_editor", template.slug)}
                className="btn-shimmer w-full h-12 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold text-sm rounded-xl shadow-md shadow-blue-500/20 flex items-center justify-center gap-1.5 transition-all active:scale-98 cursor-pointer"
              >
                <PenTool className="h-4 w-4" />
                <span>{canEdit === true ? t.customizeInEditor : "Sign In & Customize in Editor"}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <p className="text-[11px] text-center text-zinc-500 dark:text-zinc-400">
                {canEdit === true
                  ? "Opens directly in full editor — export clean PDF or Word (.docx) anytime."
                  : "Free preview — sign in or use quick local workspace to edit & export PDF/Word."}
              </p>

              {/* Social Share Component */}
              <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800">
                <SocialShare
                  title={`${template.title} — Free Editable Template | Templix AI`}
                  url={`${siteConfig.url}/${locale}/templates/${template.categorySlug}/${template.slug}`}
                />
              </div>
            </div>
          </div>

          {/* Dynamic Trust Badges */}
          <div className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-2xl bg-white dark:bg-zinc-900 shadow-sm space-y-3.5">
            <h3 className="font-bold text-xs text-zinc-800 dark:text-zinc-200 uppercase tracking-wider">
              {t.qualityGuarantee}
            </h3>
            <div className="space-y-2">
              <div className="flex items-start gap-2.5 text-xs text-zinc-600 dark:text-zinc-400">
                <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                <span>{qualityPrimary}</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-zinc-600 dark:text-zinc-400">
                <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                <span>{t.qualityOffline}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right side: dynamic live preview paper */}
        <div id="document-preview" tabIndex={-1} className="lg:col-span-7 space-y-4 scroll-mt-24">
          <h3 className="font-bold text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
            <FileText className="h-4 w-4 text-zinc-400" />
            <span>{t.livePreview}</span>
            <span className="ml-auto text-[10px] text-green-500 font-semibold uppercase tracking-widest animate-pulse">● {t.liveLabel}</span>
          </h3>

          {/* A4 Paper simulation — same DocumentPaper as the card thumbnail */}
          <div className="w-full border border-zinc-300 rounded-xl shadow-2xl overflow-hidden relative bg-white">
            <DocumentPaper template={template} values={fieldValues} />
          </div>
        </div>
      </div>
    </>
  );
}

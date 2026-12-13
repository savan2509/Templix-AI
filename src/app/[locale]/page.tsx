import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { db, isDbOnline } from "@/lib/db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SearchHero from "@/components/SearchHero";
import FAQ from "@/components/FAQ";
import TemplateThumbnail from "@/components/TemplateThumbnail";
import Schema from "@/components/seo/Schema";
import { faqSchema } from "@/data/faq";
import SocialShare from "@/components/SocialShare";
import { CATEGORIES } from "@/constants";
import { getDictionary, INTL_LOCALE } from "@/lib/i18n";
import { STATIC_BLOG_POSTS, resolvePostImage } from "@/lib/blog-data";
import { allFallbackTemplates } from "@/data/templates-fallback";
import { CATALOG_STATS } from "@/lib/catalog-stats";
import {
  FileText,
  ArrowRight,
  TrendingUp,
  Sparkles,
  ShieldCheck,
  Zap,
  Scale,
  FileCheck,
} from "lucide-react";
import { siteConfig } from "@/config/site";

const SITE_URL = siteConfig.url;

// ── Robust high-fidelity mock fallbacks ────────────────────────────────────
const fallbackTemplates = [
  {
    id: "invoice-freelancer",
    slug: "invoice-freelancer",
    title: "Freelancer Invoice Template",
    description: "Clean invoice template for freelancers and consultants, containing dynamic rows and tax details.",
    isPremium: false,
    category: { name: "Invoices", slug: "invoices" }
  },
  {
    id: "resume-software-engineer",
    slug: "resume-software-engineer",
    title: "Software Engineer Resume",
    description: "ATS-friendly developer resume layout highlighting technical skills, experience, and projects.",
    isPremium: false,
    category: { name: "Resumes & CVs", slug: "resumes" }
  },
  {
    id: "freelance-agreement",
    slug: "freelance-agreement",
    title: "Freelance Service Agreement",
    description: "Standard service contract detailing scope of work, timeline, and payment terms.",
    isPremium: true,
    category: { name: "Contracts", slug: "contracts" }
  }
];

export const revalidate = 3600;

export function generateStaticParams() {
  return [{ locale: "en" }];
}

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "en") {
    notFound();
  }
  
  // Brand is appended by the root layout's `%s | Templix AI` template, so it
  // must NOT be included here (otherwise the brand appears twice in the title).
  // Keep the English <title> under Google's ~60-char budget once the root
  // layout appends " | Templix AI" (13 chars). "Free Invoice, Resume & Contract
  // Templates" (41) + brand = 54. Proposals still lead the H1, description and
  // their own pages. Other locales keep the fuller phrase (language-inherent).
  // Every locale kept short enough that " | Templix AI" (13 chars, appended by
  // the root layout) still lands under Google's ~60–65 char SERP budget. German
  // and Spanish are language-inherently longer, so they drop "& Angebote/…" and
  // lead with three document types, mirroring the English title.
  const titles = {
    en: "Free Invoice, Resume & Contract Templates",
    es: "Plantillas Gratis: Facturas y Currículums",
    de: "Kostenlose Vorlagen: Rechnungen & Lebensläufe",
    fr: "Modèles Gratuits : Factures, CV et Contrats",
    ar: "قوالب مجانية: فواتير وسير ذاتية وعقود",
  };
  
  // Kept strictly under 155 characters to avoid SERP truncation while keeping account requirements accurate.
  const descriptions = {
    en: "Create free invoices, resumes, contracts & proposals in minutes. Edit live templates with AI and export watermark-free PDF or Word (.docx).",
    es: "Crea facturas, currículums y contratos gratis en minutos. Personaliza con IA y exporta a PDF o Word — 100% gratis y sin registro.",
    de: "Kostenlose Rechnungen, Lebensläufe und Verträge in Minuten erstellen. Mit KI anpassen und als PDF oder Word exportieren — ohne Registrierung.",
    fr: "Créez factures, CV et contrats gratuits en quelques minutes. Personnalisez avec l'IA et exportez en PDF ou Word — sans inscription.",
    ar: "أنشئ فواتير وسير ذاتية وعقود مجانية في دقائق. عدّلها بالذكاء الاصطناعي وصدّرها إلى PDF أو Word — بدون تسجيل.",
  };

  const title = titles[locale as keyof typeof titles] || titles.en;
  const description = descriptions[locale as keyof typeof descriptions] || descriptions.en;

  return {
    title,
    description,
    // Single-locale site: es/fr/de/ar are retired (308 → /en, see proxy.ts), so
    // the homepage canonicalizes to /en with no hreflang alternates. Emitting
    // language alternates here would advertise locale URLs that only redirect.
    alternates: {
      canonical: `${SITE_URL}/en`,
      languages: {
        en: `${SITE_URL}/en`,
        "x-default": `${SITE_URL}/en`,
      },
    },
    openGraph: {
      title: `${title} | Templix AI`,
      description,
      url: `${SITE_URL}/en`,
      siteName: "Templix AI",
      type: "website",
      locale: "en_US",
      images: [{ url: `${SITE_URL}/og-default.jpg`, width: 1200, height: 630, alt: "Templix AI — Free Professional Document Templates & AI Editor" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Templix AI`,
      description,
      site: "@templixai",
      creator: "@templixai",
      images: ["/og-default.jpg"],
    },
  };
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  if (locale !== "en") {
    notFound();
  }
  const dict = getDictionary(locale);
  const t = dict.home;
  const c = dict.common;
  const categoryName = (slug: string) =>
    c.categoryNames[slug as keyof typeof c.categoryNames] ?? slug;

  let templates = fallbackTemplates;
  // Newest static blog posts — always valid slugs. Sorted by date (not source
  // order) so the section refreshes as posts are added instead of showing the
  // same two forever, which also spreads internal links to the latest articles.
  const HOME_BLOG_COUNT = 6;
  let blogs = [...STATIC_BLOG_POSTS]
    .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt))
    .slice(0, HOME_BLOG_COUNT)
    .map((p) => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    description: p.metaDescription || p.description,
    image: resolvePostImage(p),
    category: p.category,
    createdAt: new Date(p.publishedAt),
  }));

  try {
    if (isDbOnline && process.env.DATABASE_URL) {
      const [dbTemplates, dbBlogs] = await Promise.all([
        db.template.findMany({ take: 3, include: { category: true } }),
        db.blog.findMany({
          where: { published: true },
          take: HOME_BLOG_COUNT,
          orderBy: { createdAt: "desc" }
        })
      ]);

      if (dbTemplates && dbTemplates.length > 0) {
        templates = dbTemplates.map((t: any) => ({
          id: t.id,
          slug: t.slug,
          title: t.title,
          description: t.description,
          isPremium: t.isPremium,
          category: { name: t.category.name, slug: t.category.slug }
        }));
      }

      if (dbBlogs && dbBlogs.length > 0) {
        blogs = dbBlogs.map((b: any) => {
          const match = STATIC_BLOG_POSTS.find((p) => p.slug === b.slug);
          return {
            id: b.id,
            slug: b.slug,
            title: b.title,
            description: b.description,
            image: match ? resolvePostImage(match) : resolvePostImage({ image: b.image ?? "", category: "Guides" } as any),
            category: match?.category ?? "Guides",
            createdAt: b.createdAt,
          };
        });
      }
    }
  } catch (_err) {
    console.warn("Home page database connection bypass, displaying initial seed fallbacks.");
  }

  return (
    <>
      <Schema data={faqSchema} />
      <Navbar />

      <main className="flex-1">

        {/* Hero Section */}
        <section className="relative overflow-hidden pt-20 pb-16 lg:pt-28 lg:pb-24 bg-gradient-to-b from-blue-50/50 via-white to-white dark:from-zinc-900/30 dark:via-zinc-950 dark:to-zinc-950">
          {/* Ambient Floating Glows */}
          <div className="animate-float-slow absolute top-[-10%] left-1/2 -z-10 h-[600px] w-[1000px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.12),transparent_55%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.22),transparent_55%)] pointer-events-none" />
          <div className="animate-float-delayed absolute top-1/4 right-[10%] -z-10 h-[350px] w-[350px] rounded-full bg-blue-400/10 blur-[90px] dark:bg-blue-500/15 pointer-events-none" />
          <div className="animate-pulse-slow absolute top-1/3 left-[8%] -z-10 h-[280px] w-[280px] rounded-full bg-indigo-400/10 blur-[80px] dark:bg-indigo-500/10 pointer-events-none" />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-8">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-blue-200/80 bg-blue-50/80 text-xs font-semibold text-blue-600 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-400 shadow-xs animate-fade-down hover:scale-105 transition-transform duration-300">
              <Sparkles className="h-3.5 w-3.5 animate-bounce-subtle text-blue-500" />
              <span>{t.heroBadge}</span>
            </div>

            {/* Main Brand Position Headline */}
            <div className="space-y-4 max-w-4xl mx-auto">
              <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-5xl lg:text-6xl leading-[1.1] animate-fade-up stagger-1">
                {t.heroTitleLine1}<br />
                <span className="animate-gradient-shift bg-gradient-to-r from-blue-600 via-indigo-500 to-blue-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-indigo-400">
                  {t.heroTitleLine2}
                </span>
              </h1>
              <p className="text-lg text-zinc-600 dark:text-zinc-300 max-w-2xl mx-auto leading-relaxed animate-fade-up stagger-2">
                {t.heroSubtitle}
              </p>
            </div>

            {/* Global Search Component */}
            <SearchHero locale={locale} />
          </div>
        </section>

        {/* Popular Categories — deferred paint until visible */}
        <section className="py-12 bg-white dark:bg-zinc-950 border-t border-zinc-100 dark:border-zinc-900">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-800 dark:text-zinc-200 mb-8 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-500 animate-bounce-subtle" />
              <span>{t.categoriesHeading}</span>
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/${locale}/templates/${cat.slug}`}
                  className="cv-card hover-lift group relative flex flex-col rounded-2xl overflow-hidden border border-zinc-100/80 dark:border-zinc-800 shadow-xs hover:shadow-xl hover:border-blue-400/40 dark:hover:border-blue-500/30 transition-all duration-300"
                >
                  {/* Cover image */}
                  <div className="relative aspect-[3/2] w-full overflow-hidden">
                    <Image
                      src={cat.image}
                      alt={`Free ${categoryName(cat.slug)} templates`}
                      title={`Free ${categoryName(cat.slug)} templates`}
                      fill
                      loading="lazy"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 280px"
                    />
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent transition-opacity duration-300 group-hover:opacity-90" />
                  </div>

                  {/* Label area */}
                  <div className="absolute bottom-0 left-0 right-0 p-3.5">
                    <p className="block font-bold text-white text-xs sm:text-sm leading-tight drop-shadow transition-transform duration-300 group-hover:translate-x-0.5">
                      {categoryName(cat.slug)}
                    </p>
                    <div className="flex items-center gap-1 text-[10px] text-white/80 mt-0.5 font-medium">
                      <span>{allFallbackTemplates.filter(ft => ft.categorySlug === cat.slug).length} {c.templatesLabel}</span>
                      <ArrowRight className="h-2.5 w-2.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>

          </div>
        </section>

        {/* Featured Templates Grid — deferred paint until visible */}
        <section className="py-16 bg-zinc-50/50 dark:bg-zinc-900/20 border-t border-zinc-100 dark:border-zinc-900">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-10">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                  {t.featuredHeading}
                </h2>
                <p className="text-zinc-500 dark:text-zinc-400 mt-2 text-sm">
                  {t.featuredSubtitle}
                </p>
              </div>
              <Link
                href={`/${locale}/templates`}
                className="group shrink-0 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 flex items-center gap-1 transition-colors"
              >
                <span>{c.viewAll}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {templates.map((temp) => (
                <div
                  key={temp.id}
                  className="card-interactive group flex flex-col rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-xs"
                >
                  {/* Thumbnail — mini of the live document preview so the cover
                      matches the detail page for every module */}
                  <div className="cv-card aspect-[4/5] w-full border-b border-zinc-100 dark:border-zinc-800 relative overflow-hidden group-hover:opacity-95 transition-opacity" aria-hidden="true">
                    {(() => {
                      const fullContent = (temp as any).content ?? allFallbackTemplates.find((a) => a.slug === temp.slug)?.content;
                      const streamlinedContent = fullContent ? {
                        ...fullContent,
                        editorState: fullContent.editorState ? {
                          type: fullContent.editorState.type,
                          content: (fullContent.editorState.content || []).slice(0, 8),
                        } : undefined,
                      } : undefined;
                      return (
                        <TemplateThumbnail
                          template={{
                            slug: temp.slug,
                            categorySlug: temp.category?.slug,
                            title: temp.title,
                            categoryName: temp.category?.name,
                            content: streamlinedContent,
                          }}
                        />
                      );
                    })()}
                    <span className="animate-shimmer absolute top-3 right-3 px-2.5 py-0.5 rounded-md bg-gradient-to-r from-emerald-700 via-emerald-600 to-emerald-700 text-white font-bold text-[9px] uppercase tracking-wider shadow-sm z-10">
                      {c.free}
                    </span>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <span className="inline-block px-2.5 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-semibold">
                        {c.categoryNames[temp.category.slug as keyof typeof c.categoryNames] ?? temp.category.name}
                      </span>
                      <h3 className="font-bold text-zinc-900 dark:text-white text-lg group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {temp.title}
                      </h3>
                      <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed line-clamp-2">
                        {temp.description}
                      </p>
                    </div>

                    <Link
                      href={`/${locale}/templates/${temp.category?.slug ? `${temp.category.slug}/` : ""}${temp.slug}`}
                      className="btn-shimmer w-full h-11 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-white font-semibold text-sm transition-all flex items-center justify-center gap-1.5 shadow-sm"
                      aria-label={`Customize ${temp.title}`}
                    >
                      <span>{c.customizeTemplate} — {temp.title.split(" ")[0]}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* High-Intent Search Console & Newly Added Document Workflows */}
            <div className="mt-10 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-zinc-900 dark:text-white">
                    High-Demand Business &amp; Field-Service Templates
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Direct shortcuts to our highest-demand invoicing, work order, fulfillment, and contract layouts.
                  </p>
                </div>
                <Link
                  href={`/${locale}/sitemap`}
                  className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline shrink-0"
                >
                  Browse Full Template Directory →
                </Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 text-xs">
                {[
                  { label: "Plumbing Invoice Template", href: `/${locale}/templates/invoices/invoice-plumbing` },
                  { label: "Plumbing Work Order", href: `/${locale}/templates/invoices/plumbing-work-order` },
                  { label: "Freelancer Invoice Template", href: `/${locale}/templates/invoices/invoice-freelancer` },
                  { label: "Catering Invoice Template", href: `/${locale}/templates/invoices/invoice-catering` },
                  { label: "Event Proposal Maker", href: `/${locale}/templates/proposals/event-proposal` },
                  { label: "Timesheet Invoice (40h)", href: `/${locale}/templates/invoices/invoice-timesheet` },
                  { label: "HVAC Work Order Template", href: `/${locale}/templates/invoices/hvac-work-order` },
                  { label: "Maintenance Work Order", href: `/${locale}/templates/invoices/maintenance-work-order` },
                  { label: "Packing Slip (No Prices)", href: `/${locale}/templates/invoices/packing-slip-template` },
                  { label: "Cash & Payment Receipt", href: `/${locale}/templates/invoices/cash-payment-receipt` },
                  { label: "Bill of Sale Template", href: `/${locale}/templates/contracts/bill-of-sale-template` },
                  { label: "Vehicle Bill of Sale", href: `/${locale}/templates/contracts/vehicle-bill-of-sale` },
                  { label: "Promissory Note Template", href: `/${locale}/templates/contracts/promissory-note-template` },
                  { label: "Construction Change Order", href: `/${locale}/templates/proposals/construction-change-order` },
                  { label: "Subcontractor Scope (SOW)", href: `/${locale}/templates/proposals/subcontractor-scope-of-work` },
                  { label: "AI Consulting SOW", href: `/${locale}/templates/proposals/ai-consulting-statement-of-work` },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-lg border border-zinc-200/80 dark:border-zinc-800 px-3 py-2 font-medium text-zinc-700 dark:text-zinc-300 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors truncate"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Dynamic 3 Pillars Section — deferred paint until visible */}
        <section className="py-16 bg-white dark:bg-zinc-950 border-t border-zinc-100 dark:border-zinc-900">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-12">
            <div className="max-w-2xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                {t.pillarsHeading}
              </h2>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm">
                {t.pillarsSubtitle}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="card-interactive group p-7 rounded-2xl bg-zinc-50/60 dark:bg-zinc-900/50 space-y-4 text-center border border-zinc-100/80 dark:border-zinc-800/80">
                <div className="h-14 w-14 rounded-2xl bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 flex items-center justify-center mx-auto shadow-xs transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <FileText className="h-7 w-7" />
                </div>
                <h3 className="font-bold text-lg text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{t.pillar1Title}</h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
                  {t.pillar1Desc.replace("{count}", String(Math.floor(CATALOG_STATS.totalTemplates / 10) * 10))}
                </p>
              </div>

              <div className="card-interactive group p-7 rounded-2xl bg-zinc-50/60 dark:bg-zinc-900/50 space-y-4 text-center border border-zinc-100/80 dark:border-zinc-800/80">
                <div className="h-14 w-14 rounded-2xl bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 flex items-center justify-center mx-auto shadow-xs transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                  <Sparkles className="h-7 w-7" />
                </div>
                <h3 className="font-bold text-lg text-zinc-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">{t.pillar2Title}</h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
                  {t.pillar2Desc}
                </p>
              </div>

              <div className="card-interactive group p-7 rounded-2xl bg-zinc-50/60 dark:bg-zinc-900/50 space-y-4 text-center border border-zinc-100/80 dark:border-zinc-800/80">
                <div className="h-14 w-14 rounded-2xl bg-green-100 dark:bg-green-950/60 text-green-700 dark:text-green-300 flex items-center justify-center mx-auto shadow-xs transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <Zap className="h-7 w-7" />
                </div>
                <h3 className="font-bold text-lg text-zinc-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">{t.pillar3Title}</h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
                  {t.pillar3Desc}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Templix AI Section (100% Free & AI Powered) */}
        <section className="py-16 bg-gradient-to-b from-white to-zinc-50 dark:from-zinc-950 dark:to-zinc-900 border-t border-zinc-100 dark:border-zinc-900">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 shadow-xs">
                <ShieldCheck className="h-3.5 w-3.5 animate-bounce-subtle text-emerald-600" />
                {t.whyBadge}
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
                {t.whyHeading}
              </h2>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm max-w-xl mx-auto leading-relaxed">
                {t.whySubtitle}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Feature 1 */}
              <div className="card-interactive group p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-xs space-y-4">
                <div className="h-11 w-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 flex items-center justify-center transition-transform duration-300 group-hover:scale-115">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <p className="font-bold text-base text-zinc-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">{t.why1Title}</p>
                <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed">
                  {t.why1Desc}
                </p>
              </div>

              {/* Feature 2 */}
              <div className="card-interactive group p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-xs space-y-4">
                <div className="h-11 w-11 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 flex items-center justify-center transition-transform duration-300 group-hover:scale-115">
                  <Sparkles className="h-5 w-5" />
                </div>
                <p className="font-bold text-base text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{t.why2Title}</p>
                <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed">
                  {t.why2Desc}
                </p>
              </div>

              {/* Feature 2.5 (Zap/Speed) */}
              <div className="card-interactive group p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-xs space-y-4">
                <div className="h-11 w-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 flex items-center justify-center transition-transform duration-300 group-hover:scale-115">
                  <Zap className="h-5 w-5" />
                </div>
                <p className="font-bold text-base text-zinc-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{t.why3Title}</p>
                <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed">
                  {t.why3Desc}
                </p>
              </div>

              {/* Feature 3 */}
              <div className="card-interactive group p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-xs space-y-4">
                <div className="h-11 w-11 rounded-xl bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 flex items-center justify-center transition-transform duration-300 group-hover:scale-115">
                  <FileText className="h-5 w-5" />
                </div>
                <p className="font-bold text-base text-zinc-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">{t.why4Title}</p>
                <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed">
                  {t.why4Desc}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Blogs Section — deferred paint until visible */}
        <section className="py-16 bg-zinc-50/50 dark:bg-zinc-900/20 border-t border-zinc-100 dark:border-zinc-900">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-10">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                  {t.blogsHeading}
                </h2>
                <p className="text-zinc-500 dark:text-zinc-400 mt-2 text-sm">
                  {t.blogsSubtitle.replace("{count}", String(CATALOG_STATS.totalBlogPosts))}
                </p>
              </div>
              <Link
                href={`/${locale}/blog`}
                className="group shrink-0 text-sm font-semibold text-blue-700 dark:text-blue-300 hover:text-blue-800 dark:hover:text-blue-200 flex items-center gap-1 transition-colors"
                aria-label="Explore All Document Guides and Articles"
              >
                <span>{c.viewAllArticles}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogs.map((article) => (
                <Link
                  key={article.id}
                  href={`/${locale}/blog/${article.slug}`}
                  className="cv-card card-interactive group flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden"
                >
                  {/* Blog cover image */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <Image
                      src={article.image}
                      alt={`${article.title} — ${article.description.slice(0, 90)}`}
                      title={article.title}
                      fill
                      loading="lazy"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/20 text-white border border-white/30 backdrop-blur-md shadow-xs">
                      {article.category}
                    </span>
                  </div>

                  <div className="p-6 space-y-2.5">
                    <span className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                      {new Date(article.createdAt).toLocaleDateString(INTL_LOCALE[locale as keyof typeof INTL_LOCALE] ?? "en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric"
                      })}
                    </span>
                    <h3 className="font-bold text-zinc-900 dark:text-white text-lg group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed line-clamp-2">
                      {article.description}
                    </p>
                    <div className="pt-2 flex items-center gap-1 text-xs font-semibold text-blue-700 dark:text-blue-300">
                      <span>Read Guide</span> <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Industry Standards, Editorial Verification & Compliance Section */}
        <section className="py-16 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/40">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center space-y-4 max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold text-emerald-800 dark:text-emerald-300 shadow-xs hover:scale-105 transition-transform duration-300">
                <ShieldCheck className="h-4 w-4 animate-bounce-subtle text-emerald-600 dark:text-emerald-400" />
                <span>Document Structure &amp; Privacy Standards</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                {t.complianceHeading}
              </h2>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
                {t.complianceText1}<a href={`/${locale}/templates/invoices`} className="text-blue-700 dark:text-blue-300 underline underline-offset-2 font-semibold hover:text-blue-800 dark:hover:text-blue-200 transition-colors">{t.complianceInvoiceLink}</a>{t.complianceText2}<a href={`/${locale}/templates/resumes`} className="text-blue-700 dark:text-blue-300 underline underline-offset-2 font-semibold hover:text-blue-800 dark:hover:text-blue-200 transition-colors">{t.complianceResumeLink}</a>{t.complianceText3}<a href={`/${locale}/templates/contracts`} className="text-blue-700 dark:text-blue-300 underline underline-offset-2 font-semibold hover:text-blue-800 dark:hover:text-blue-200 transition-colors">{t.complianceContractLink}</a>{t.complianceText4}
              </p>
            </div>

            {/* Editorial & Security Standards Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              <div className="card-interactive rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-3 shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 shadow-xs">
                    <Scale className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-zinc-900 dark:text-white text-sm">Commercial Legal Structure</p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">Standard Agreement Formatting</p>
                  </div>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Commercial agreement blueprints and contract templates built following standard commercial formatting conventions and digital execution blocks.
                </p>
                <div className="pt-1">
                  <Link href={`/${locale}/about#editorial-standards`} className="group inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/60 dark:hover:bg-blue-900/60 text-[11px] font-semibold text-blue-700 dark:text-blue-300 border border-blue-200/60 dark:border-blue-900/50 transition-all">
                    <span>Explore Standards</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
                  </Link>
                </div>
              </div>

              <div className="card-interactive rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-3 shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 shadow-xs">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-zinc-900 dark:text-white text-sm">Privacy-First Architecture</p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">Browser-Local Processing</p>
                  </div>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Document previews and browser PDF tools process directly inside your local browser memory, while signed-in drafts persist privately inside your workspace.
                </p>
                <div className="pt-1">
                  <Link href={`/${locale}/about#editorial-standards`} className="group inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:hover:bg-emerald-900/60 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-900/50 transition-all">
                    <span>Privacy Architecture</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
                  </Link>
                </div>
              </div>

              <div className="card-interactive rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-3 shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300 shadow-xs">
                    <FileCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-zinc-900 dark:text-white text-sm">ATS-Friendly Layouts</p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">Single-Column Hierarchy</p>
                  </div>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Single-column resume structures designed with standard section headers so automated Applicant Tracking Systems parse skills and experience cleanly.
                </p>
                <div className="pt-1">
                  <Link href={`/${locale}/about#editorial-standards`} className="group inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-violet-50 hover:bg-violet-100 dark:bg-violet-950/60 dark:hover:bg-violet-900/60 text-[11px] font-semibold text-violet-700 dark:text-violet-300 border border-violet-200/60 dark:border-violet-900/50 transition-all">
                    <span>ATS Guidelines</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
                  </Link>
                </div>
              </div>
            </div>

            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 text-center max-w-2xl mx-auto italic">
              Disclaimer: Templix AI provides customizable document templates created in accordance with common commercial drafting conventions. Not a substitute for certified legal counsel.
            </p>
          </div>
        </section>

        {/* Document Quality Standards & Blueprint Overview */}
        <section className="py-14 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl space-y-2">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                  Built to Professional Drafting Standards
                </h2>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  Every template across our {CATALOG_STATS.totalTemplates}+ catalog is formatted for clean client billing, single-column ATS parsing, and clear tax breakdowns.
                </p>
              </div>
              <Link
                href={`/${locale}/about#editorial-standards`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
              >
                View our complete editorial &amp; compliance standards <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              <div className="card-interactive rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/40 dark:bg-zinc-900/30 p-5 space-y-2 shadow-xs">
                <div className="flex items-center gap-2 text-zinc-900 dark:text-white font-bold text-sm">
                  <Zap className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  <h3>1. Tax &amp; Invoicing Precision</h3>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Built-in formula reconciliation for GST, VAT, and sales taxes with automated line-item subtotals and Net payment terms.
                </p>
              </div>

              <div className="card-interactive rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/40 dark:bg-zinc-900/30 p-5 space-y-2 shadow-xs">
                <div className="flex items-center gap-2 text-zinc-900 dark:text-white font-bold text-sm">
                  <FileCheck className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                  <h3>2. ATS-Friendly Resumes</h3>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Single-column semantic heading hierarchy designed to pass Applicant Tracking Systems (Taleo, Greenhouse, Workday) with 0 formatting drops.
                </p>
              </div>

              <div className="card-interactive rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/40 dark:bg-zinc-900/30 p-5 space-y-2 shadow-xs">
                <div className="flex items-center gap-2 text-zinc-900 dark:text-white font-bold text-sm">
                  <Scale className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <h3>3. Commercial Contracts</h3>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Standardized commercial agreement clauses covering deliverables, payment milestones, IP transfer, and termination conditions.
                </p>
              </div>

              <div className="card-interactive rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/40 dark:bg-zinc-900/30 p-5 space-y-2 shadow-xs">
                <div className="flex items-center gap-2 text-zinc-900 dark:text-white font-bold text-sm">
                  <ShieldCheck className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  <h3>4. Privacy-First Drafting</h3>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Local browser rendering and direct client-side PDF/Word export guarantees your confidential figures never leave your device.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Social Community & Sharing Bar */}
        <section className="py-8 bg-zinc-50/70 dark:bg-zinc-900/30 border-t border-zinc-200 dark:border-zinc-800">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left space-y-1">
              <p className="font-bold text-sm text-zinc-900 dark:text-white">
                Share Templix AI with Your Network
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Help fellow freelancers, job seekers, and founders create free professional documents with zero paywalls.
              </p>
            </div>
            <div className="shrink-0">
              <SocialShare
                title="Templix AI — 100% Free Professional Document Templates & AI Editor"
                url={`${SITE_URL}/${locale}`}
              />
            </div>
          </div>
        </section>

        <FAQ locale={locale} />
      </main>

      <Footer />
    </>
  );
}

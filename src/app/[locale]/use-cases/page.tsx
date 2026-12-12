import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Schema from "@/components/seo/Schema";
import { siteConfig } from "@/config/site";
import { buildCanonical } from "@/lib/canonical";
import { ALL_USE_CASE_SLUGS, getUseCaseBySlug, type UseCaseData } from "@/lib/use-case-data";
import { Sparkles, ArrowRight } from "lucide-react";

export const dynamic = "force-static";

const CATEGORY_ORDER: { key: UseCaseData["category"]; heading: string; desc: string }[] = [
  {
    key: "Invoices",
    heading: "Invoices, Receipts & Billing Generators",
    desc: "Tax-ready PDF & Word invoices, GST billing, purchase orders, receipts, and contractor draw tools.",
  },
  {
    key: "Quotations",
    heading: "Quotations & Project Estimates",
    desc: "Itemized commercial quotations and contractor cost estimates built for clean client approvals.",
  },
  {
    key: "Proposals",
    heading: "Business & Project Proposals",
    desc: "High-converting proposals for startups, agencies, consultants, IT firms, and service providers.",
  },
  {
    key: "Contracts",
    heading: "Contracts, NDAs & Legal Agreements",
    desc: "Structured service contracts, employment agreements, NDAs, and residential lease workflows.",
  },
  {
    key: "Letters",
    heading: "Cover Letters & HR Correspondence",
    desc: "Tailored job application cover letters, offer letters, salary slips, experience letters, and HR certificates.",
  },
  {
    key: "Resumes",
    heading: "ATS-Friendly Resumes & CV Builders",
    desc: "Role-specific resume builders for engineers, nurses, teachers, accountants, freshers, and MBA graduates.",
  },
  {
    key: "Reports",
    heading: "Reports & Meeting Documentation",
    desc: "Clean operational summaries and structured team meeting minutes with tracked action owners.",
  },
  {
    key: "AI Tools",
    heading: "AI Document Writers & PDF Utilities",
    desc: "AI paragraph, email, and document writers alongside online PDF editors, converters, merge, split, and compression guides.",
  },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const url = buildCanonical(locale, "use-cases");
  const count = ALL_USE_CASE_SLUGS.length;

  return {
    title: "Document Use Cases & AI Blueprint Directory",
    description: `Browse ${count} tailored document use cases across invoices, quotations, proposals, contracts, resumes, HR letters, PDF tools, and AI writers.`,
    alternates: {
      canonical: url,
    },
  };
}

export default async function UseCasesIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const allUseCases = ALL_USE_CASE_SLUGS
    .map((slug) => getUseCaseBySlug(slug))
    .filter((u): u is UseCaseData => Boolean(u));

  const groupedSections = CATEGORY_ORDER.map((cat) => ({
    ...cat,
    items: allUseCases.filter((u) => u.category === cat.key),
  })).filter((group) => group.items.length > 0);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/${locale}` },
      { "@type": "ListItem", position: 2, name: "Use Cases", item: `${siteConfig.url}/${locale}/use-cases` },
    ],
  };

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Document Use Cases & Blueprint Directory",
    description: `Complete directory of ${allUseCases.length} role-specific document workflows, templates, and PDF/AI utilities.`,
    url: `${siteConfig.url}/${locale}/use-cases`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: allUseCases.length,
      itemListElement: allUseCases.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: item.title.replace(/\s*—\s*Guide & Templates$/i, ""),
        url: `${siteConfig.url}/${locale}/use-cases/${item.slug}`,
      })),
    },
  };

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex flex-col font-sans">
      <Navbar />
      <Schema data={[breadcrumbSchema, collectionSchema]} />

      <main className="flex-1 pb-16">
        {/* Hero */}
        <div className="bg-zinc-50 dark:bg-zinc-900/60 border-b border-zinc-200 dark:border-zinc-800 py-16 text-center">
          <div className="max-w-4xl mx-auto px-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{`${allUseCases.length} Specialized Document & Tool Blueprints`}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-zinc-900 dark:text-white tracking-tight mb-4">
              Document Use Cases &amp; Blueprint Directory
            </h1>
            <p className="text-zinc-600 dark:text-zinc-300 text-base sm:text-lg max-w-2xl mx-auto">
              Find step-by-step workflows, live document previews, and practical guides tailored to invoices, quotes, contracts, HR letters, resumes, and PDF tasks.
            </p>
          </div>
        </div>

        {/* Directory Grid */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 space-y-12">
          {groupedSections.map((cat) => (
            <section key={cat.key} className="space-y-4">
              <div className="border-b border-zinc-200 dark:border-zinc-800 pb-3 flex items-baseline justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-zinc-900 dark:text-white">{cat.heading}</h2>
                  <p className="text-xs text-zinc-500 mt-1">{cat.desc}</p>
                </div>
                <span className="text-xs font-semibold text-zinc-500 shrink-0">
                  {cat.items.length} workflows
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {cat.items.map((item) => {
                  const displayTitle = item.title.replace(/\s*—\s*Guide & Templates$/i, "");
                  return (
                    <Link
                      key={item.slug}
                      href={`/${locale}/use-cases/${item.slug}`}
                      className="group p-4 rounded-xl border border-zinc-200 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/40 hover:border-emerald-500/50 hover:bg-emerald-50/30 dark:hover:bg-emerald-950/20 transition-all flex justify-between items-center gap-3"
                    >
                      <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        {displayTitle}
                      </span>
                      <ArrowRight className="w-4 h-4 shrink-0 text-zinc-400 group-hover:text-emerald-500 group-hover:translate-x-0.5 transition-all" />
                    </Link>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

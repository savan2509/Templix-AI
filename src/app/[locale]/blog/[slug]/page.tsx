import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogGetInTouch from "@/components/BlogGetInTouch";
import BlogReadPopup from "@/components/BlogReadPopup";
import SocialShare from "@/components/SocialShare";
import Schema from "@/components/seo/Schema";
import AuthorBio from "@/components/AuthorBio";
import { db } from "@/lib/db";
import {
  getBlogPost,
  getRelatedPosts,
  STATIC_BLOG_POSTS,
  type BlogPost,
  resolvePostImage,
  resolveImagePath,
} from "@/lib/blog-data";
import { comparisonPosts } from "@/lib/blog/posts-comparisons";
import { SEOEngine } from "@/services/seo";
import { getRelatedTemplates } from "@/lib/seo/internal-linking";
import { generateBlogAlt } from "@/lib/image-alt";

import {
  withHeadingIds,
  extractFaqs,
  buildFaqSchema,
  getBlogFaqs,
  readingTime,
  wordCount,
} from "@/lib/blog-seo";
import { siteConfig } from "@/config/site";
import { getTool } from "@/data/tools";
import { getDictionary, INTL_LOCALE } from "@/lib/i18n";
import {
  ArrowRight,
  ArrowLeft,
  Clock,
  Calendar,
  BookOpen,
  Home,
  Tag,
  Sparkles,
  FileText,
  PenLine,
  Wrench,
  CheckCircle2,
  ListChecks,
  Zap,
  GitCompare,
} from "lucide-react";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

// ── Metadata ──────────────────────────────────────────────────────────────────
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getBlogPost(slug);
  if (!post) {
    notFound();
  }
  return SEOEngine.generateMetadata({
    title: post.title,
    metaTitle: post.metaTitle,
    description: post.metaDescription || post.description,
    keywords: post.keywords,
    canonical: post.canonicalUrl,
    image: resolvePostImage(post),
    slug: `/blog/${slug}`,
    locale,
    isBlogPost: true,
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt ?? post.publishedAt,
  }) as Metadata;
}

// ── Static generation hint ────────────────────────────────────────────────────
export async function generateStaticParams() {
  return STATIC_BLOG_POSTS
    .filter((p) => !p.slug.startsWith("templix-ai-vs-"))
    .map((p) => ({ locale: "en", slug: p.slug }));
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function formatDate(iso: string, locale: string) {
  return new Date(iso).toLocaleDateString(
    INTL_LOCALE[locale as keyof typeof INTL_LOCALE] ?? "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    },
  );
}

const CATEGORY_ACCENT: Record<string, string> = {
  Invoices:  "bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400 border-blue-200 dark:border-blue-900",
  Resumes:   "bg-violet-50 text-violet-600 dark:bg-violet-950/40 dark:text-violet-400 border-violet-200 dark:border-violet-900",
  Contracts: "bg-teal-50 text-teal-600 dark:bg-teal-950/40 dark:text-teal-400 border-teal-200 dark:border-teal-900",
  Proposals: "bg-orange-50 text-orange-600 dark:bg-orange-950/40 dark:text-orange-400 border-orange-200 dark:border-orange-900",
  Letters:   "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900",
  "AI Tools":"bg-pink-50 text-pink-600 dark:bg-pink-950/40 dark:text-pink-400 border-pink-200 dark:border-pink-900",
  Guides:    "bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400 border-amber-200 dark:border-amber-900",
};

const CATEGORY_GRADIENT: Record<string, string> = {
  Invoices:  "from-blue-600 to-indigo-600",
  Resumes:   "from-violet-600 to-purple-600",
  Contracts: "from-teal-600 to-cyan-600",
  Proposals: "from-orange-500 to-amber-500",
  Letters:   "from-emerald-600 to-green-600",
  "AI Tools":"from-pink-600 to-rose-600",
  Guides:    "from-amber-500 to-yellow-500",
};

const CATEGORY_CHECKLISTS: Record<string, { title: string; subtitle: string; items: { label: string; desc: string }[] }> = {
  Invoices: {
    title: "2026 Invoice Compliance & Fast Settlement Checklist",
    subtitle: "Verify these core line items before dispatching your billing documentation:",
    items: [
      { label: "Sequential & Distinct ID", desc: "Maintain structured, unbroken numbering (e.g. INV-2026-001) for clean tax audits." },
      { label: "Direct Payment Rails & Pay Now Button", desc: "Embed Stripe, ACH, or instant wire links directly on the PDF for 1-click settlement." },
      { label: "Itemized Tax & SAC/HSN Codes", desc: "Clearly isolate gross subtotal from applicable GST/VAT percentages and line deductions." },
      { label: "Explicit Due Dates & Late Terms", desc: "State exact calendar deadlines and recurring late-interest policies upfront." },
    ],
  },
  Resumes: {
    title: "2026 ATS Parsing & Recruiter Review Checklist",
    subtitle: "Ensure your career blueprint achieves 100% parseability across modern AI screening bots:",
    items: [
      { label: "Single-Column Linear Layout", desc: "Avoid multi-column tables, text boxes, and floating shapes that break ATS reading order." },
      { label: "X-Y-Z Action Formula Bullets", desc: "Structure bullet points as 'Accomplished [X], as measured by [Y], by doing [Z]'." },
      { label: "Value-Driven Professional Summary", desc: "Replace outdated objective statements with a 3-sentence summary of proven ROI." },
      { label: "Standardized Clean Typography", desc: "Export in clean PDF or Word format using system-safe, clean typography." },
    ],
  },
  Contracts: {
    title: "2026 Legal Protection & Payment Guarantee Checklist",
    subtitle: "Protect your intellectual property and guarantee payment before project kickoff:",
    items: [
      { label: "AI Confidentiality Clause", desc: "Ensure client proprietary assets are never fed into public LLM training datasets." },
      { label: "IP Transfer on Final Settlement", desc: "Condition deliverable copyright transfers strictly upon 100% receipt of final payment." },
      { label: "Deposit & Phased Milestone Gates", desc: "Mandate a 30% to 50% upfront deposit before commencing any project execution." },
      { label: "Revision Limits & Kill Fees", desc: "Cap feedback cycles (e.g. 2 rounds) and specify out-of-scope compensation rates." },
    ],
  },
  Proposals: {
    title: "2026 Proposal Conversion & RFP Win Checklist",
    subtitle: "Transform dense document pitches into high-converting visual sales narratives:",
    items: [
      { label: "Client-Centric Problem Framing", desc: "Mirror the client's exact operational friction points before presenting your solution." },
      { label: "Visual Milestones & Timelines", desc: "Use structured phases and deliverables matrices rather than dense walls of text." },
      { label: "Tiered Pricing Menu (3 Tiers)", desc: "Provide Core / Growth / Premium options to anchor value and increase deal size." },
      { label: "1-Click Digital Signoff", desc: "Include clear acceptance terms, validity expiry window, and digital signature blocks." },
    ],
  },
  Letters: {
    title: "2026 Professional Correspondence Checklist",
    subtitle: "Ensure your formal letters and applications stand out with authentic authority:",
    items: [
      { label: "Concise Half-Page Length", desc: "Keep cover letters and formal notes under 150-220 words for rapid mobile scanning." },
      { label: "Authentic Human Voice", desc: "Avoid robotic AI boilerplate, monotonous sentences, and exaggerated flattery." },
      { label: "Concrete Proof Metrics", desc: "Back career claims with quantifiable achievements and specific tooling expertise." },
      { label: "Clear Next-Step Call to Action", desc: "Conclude with an explicit request for an introductory or strategic discussion." },
    ],
  },
  "AI Tools": {
    title: "2026 Privacy-First AI Document Checklist",
    subtitle: "Protect confidential information while utilizing modern AI drafting speed:",
    items: [
      { label: "Client-Side Processing", desc: "Verify sensitive financial and career data is processed in local browser memory." },
      { label: "Zero-Data Retention", desc: "Ensure models do not retain confidential drafts for training or public completion." },
      { label: "Clean Export Capabilities", desc: "Support instant watermark-free exports to standard PDF and editable DOCX formats." },
      { label: "GDPR & Privacy Compliance", desc: "Ensure explicit consent governance and transparent cookie policies." },
    ],
  },
  Guides: {
    title: "2026 Executive Documentation Standards Checklist",
    subtitle: "Format business reports and operational guides for immediate stakeholder impact:",
    items: [
      { label: "Inverted Pyramid Structure", desc: "Front-load key findings and executive summaries on page 1 for 30-second reviews." },
      { label: "Structured Tabular Data", desc: "Convert long explanatory paragraphs into clear, comparative data tables." },
      { label: "Actionable Recommendations", desc: "End every section with concrete, assignable next steps and clear milestones." },
      { label: "Compliance & Audit Timestamps", desc: "Maintain revision timestamps to ensure institutional compliance." },
    ],
  },
};

// ── Page ──────────────────────────────────────────────────────────────────────
export default async function BlogArticlePage({ params }: PageProps) {
  const { locale, slug } = await params;
  const t = getDictionary(locale).blog;
  const c = getDictionary(locale).common;

  // Try DB first, fall back to static
  let post: BlogPost | null = null;

  try {
    if (process.env.DATABASE_URL) {
      const dbPost = await db.blog.findUnique({ where: { slug } });
      if (dbPost && (dbPost as any).published) {
        post = {
          id: dbPost.id,
          slug: dbPost.slug,
          title: dbPost.title,
          description: dbPost.description,
          category: "Guides",
          tags: [],
          readTime: 6,
          publishedAt: (dbPost.createdAt as Date).toISOString().slice(0, 10),
          image: "/blog/blog-business-proposal.jpg", // generic fallback for DB posts
          content: dbPost.content,
        };

      }
    }
  } catch {
    // silently fall back
  }

  if (!post) post = getBlogPost(slug) ?? null;

  // Return a real 404 for unknown articles (avoids an indexable soft-404).
  if (!post) notFound();

  const related = getRelatedPosts(slug, 3);
  const gradient = CATEGORY_GRADIENT[post.category] ?? "from-blue-600 to-indigo-600";

  // Free tools relevant to the article's topic — a contextual internal link to
  // our best link-magnet utilities. Falls back to a general set for Guides/AI.
  const TOOLS_BY_CATEGORY: Record<string, string[]> = {
    Invoices: ["invoice-number-generator", "gst-calculator", "pricing-calculator"],
    Resumes: ["resume-ats-checker", "pdf-to-jpg", "merge-pdf"],
    Contracts: ["contract-generator", "nda-generator", "terms-generator"],
    Proposals: ["proposal-builder", "pricing-calculator", "scope-generator"],
    Letters: ["letter-generator", "resignation-letter-generator", "recommendation-letter-generator"],
    "AI Tools": ["resume-ats-checker", "merge-pdf", "pdf-to-jpg"],
  };
  const relatedTools = (TOOLS_BY_CATEGORY[post.category] ?? ["merge-pdf", "gst-calculator", "resume-ats-checker"])
    .map((s) => getTool(s))
    .filter((tl): tl is NonNullable<typeof tl> => Boolean(tl));

  const categorySlugMap: Record<string, string> = {
    Invoices: "invoices",
    Resumes: "resumes",
    Contracts: "contracts",
    Proposals: "proposals",
    Letters: "letters",
    Reports: "reports",
  };
  const targetCategory = categorySlugMap[post.category] || "invoices";
  const contextualTemplates = getRelatedTemplates(post.slug, targetCategory, 3);
  const relatedComparisons = comparisonPosts
    .filter((c) => c.category === post.category || c.category === "AI Tools")
    .slice(0, 3);


  // Resolve links first, then add anchors — so the ids match what renders.
  const linkedHtml = SEOEngine.injectLinks(post.content, locale);
  const parsedHeadings = withHeadingIds(linkedHtml);
  const toc = parsedHeadings.toc;
  let articleHtml = parsedHeadings.html;

  // Replace any broken inline image paths in content with resolved images
  articleHtml = articleHtml.replace(/src=["'](\/blog\/[^"']+)["']/g, (_, srcPath) => {
    return `src="${resolveImagePath(srcPath, post?.category)}"`;
  });
  // Every article gets an FAQ. If the post already ships its own "Frequently
  // Asked Questions" section, use those; otherwise generate a category-specific
  // set to render below the article + emit FAQPage schema.
  const inlineFaqs = extractFaqs(articleHtml);
  const generatedFaqs = inlineFaqs.length > 0 ? [] : getBlogFaqs(post);
  const faqs = inlineFaqs.length > 0 ? inlineFaqs : generatedFaqs;
  const minutes = readingTime(post.content);
  const words = wordCount(post.content);

  // A 1- or 2-entry table of contents is noise, so short posts keep the plain
  // two-column layout. Placement classes are written out per branch because
  // Tailwind only ships classes it can see as literal strings.
  const hasToc = toc.length >= 3;
  const gridClass = hasToc
    ? "grid gap-8 lg:gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] xl:grid-cols-[16rem_minmax(0,1fr)_20rem]"
    : "grid gap-8 lg:gap-10 lg:grid-cols-[minmax(0,1fr)_18rem]";
  const articleClass = hasToc
    ? "min-w-0 lg:col-start-1 lg:row-start-2 xl:col-start-2 xl:row-start-1"
    : "min-w-0 lg:col-start-1 lg:row-start-1";
  const asideClass = hasToc
    ? "space-y-6 lg:col-start-2 lg:row-start-1 lg:row-span-2 xl:col-start-3 xl:row-span-1"
    : "space-y-6 lg:col-start-2 lg:row-start-1";

  // JSON-LD
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    image: `${siteConfig.url}${resolvePostImage(post)}`,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    author: { "@type": "Organization", name: "Templix AI", url: siteConfig.url },
    publisher: {
      "@type": "Organization",
      name: "Templix AI",
      logo: { "@type": "ImageObject", url: `${siteConfig.url}/icon-512.png` },
    },
    url: `${siteConfig.url}/${locale}/blog/${slug}`,
    mainEntityOfPage: `${siteConfig.url}/${locale}/blog/${slug}`,
    articleSection: post.category,
    wordCount: words,
    timeRequired: `PT${minutes}M`,
    keywords: post.tags.join(", "),
    // Voice-search: point assistants at the headline + summary of the article.
    // The classes below tag the exact elements those selectors resolve to.
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".speakable-title", ".speakable-summary"],
    },
  };

  // Only emit FAQPage when the post actually has a Q&A section — an empty
  // mainEntity is a structured-data error in Search Console.
  const faqSchema = faqs.length > 0 ? buildFaqSchema(faqs) : null;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/${locale}` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${siteConfig.url}/${locale}/blog` },
      { "@type": "ListItem", position: 3, name: post.category, item: `${siteConfig.url}/${locale}/blog?category=${encodeURIComponent(post.category)}` },
      { "@type": "ListItem", position: 4, name: post.title, item: `${siteConfig.url}/${locale}/blog/${slug}` },
    ],
  };

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-white dark:bg-zinc-950 min-h-screen">
        {/* JSON-LD: Article + BreadcrumbList (+ FAQPage when the post has Q&A) */}
        <Schema data={[articleSchema, breadcrumbSchema, faqSchema]} />

        {/* ── Hero ── */}
        {/* `isolate` keeps the background layers inside this section's own
            stacking context so the page's white background can't paint over
            the hero (which made the white heading invisible in light mode). */}
        <section className="relative isolate overflow-hidden pt-14 pb-16">
          {/* Abstract background image with category gradient overlay */}
          <div className="absolute inset-0 z-0">
            {/* Decorative, sits under a 90%-opaque gradient — never needs a 4K
                source. Cap the requested width and drop quality to protect LCP. */}
            <Image
              src="/blog/blog-hero-bg.jpg"
              alt="Header Background"
              aria-hidden="true"
              fill
              sizes="(max-width: 768px) 100vw, 1280px"
              quality={55}
              className="object-cover"
              priority
            />
            <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-90`} />
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white dark:from-zinc-950 to-transparent" />
          </div>

          <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs text-white/70 font-medium flex-wrap">
              <Link href={`/${locale}`} className="hover:text-white flex items-center gap-1 transition-colors">
                <Home className="h-3 w-3" /> {c.homeBreadcrumb}
              </Link>
              <span>/</span>
              <Link href={`/${locale}/blog`} className="hover:text-white transition-colors">{t.blogBreadcrumb}</Link>
              <span>/</span>
              <Link href={`/${locale}/blog?category=${encodeURIComponent(post.category)}`} className="hover:text-white transition-colors">{post.category}</Link>
              <span>/</span>
              <span className="text-white/90 truncate max-w-[200px]">{post.title}</span>
            </nav>

            {/* Category + meta */}
            <div className="flex flex-wrap items-center gap-3">
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border bg-white/20 text-white border-white/30`}>
                {post.category}
              </span>
              <span className="text-white/70 text-xs flex items-center gap-1">
                <Calendar className="h-3 w-3" /> Published {formatDate(post.publishedAt, locale)}
              </span>
              {(post as any).updatedAt && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                  <Sparkles className="h-3 w-3 text-emerald-400" /> Updated {formatDate((post as any).updatedAt, locale)} (2026 Verified)
                </span>
              )}
              <span className="text-white/70 text-xs flex items-center gap-1">
                <Clock className="h-3 w-3" /> {minutes} {t.minRead}
              </span>
              <span className="text-white/70 text-xs flex items-center gap-1">
                <PenLine className="h-3 w-3" /> {t.byline}
              </span>
            </div>

            {/* Title — .speakable-title is referenced by the Article schema's
                SpeakableSpecification for voice assistants. */}
            <h1 className="speakable-title text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
              {post.title}
            </h1>

            {/* Description — .speakable-summary, the second speakable selector. */}
            <p className="speakable-summary text-white/80 text-base leading-relaxed max-w-2xl">
              {post.description}
            </p>

            {/* Interactive Social Share */}
            <div className="pt-2">
              <SocialShare title={`${post.title} | Templix AI Guides`} url={`${siteConfig.url}/${locale}/blog/${slug}`} />
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/15 text-white/80 text-[11px] font-medium">
                  <Tag className="h-2.5 w-2.5" /> {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── Cover Image Panel ── */}
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 mt-0 mb-2">
          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden shadow-xl border border-zinc-200 dark:border-zinc-800">
            <Image
              src={resolvePostImage(post)}
              // The article's own cover — the single most Google-Images-eligible
              // image on the page, so it gets a descriptive alt, not alt="".
              alt={generateBlogAlt(post.title)}
              title={generateBlogAlt(post.title)}
              fill
              className="object-cover"
              sizes="(max-width: 896px) 100vw, 896px"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </div>
        </div>

        {/* ── Body Layout ── */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className={gridClass}>

            {/* ── Table of contents ──
                Generated from the article's own H2s. Helps readers skim and
                gives Google jump-to-section links. Becomes a sticky left rail
                once there is room for a third column (xl); above that width it
                sits over the article, as it did before. `self-start` is what
                lets `sticky` work — a stretched grid item has nowhere to stick. */}
            {hasToc && (
              <nav
                aria-label={t.tocTitle}
                className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-5 dark:border-zinc-800 dark:bg-zinc-900/50 lg:col-start-1 lg:row-start-1 xl:col-start-1 xl:row-start-1 xl:sticky xl:top-24 xl:self-start xl:max-h-[calc(100vh-7rem)] xl:overflow-y-auto"
              >
                <p className="mb-3 flex items-center gap-2 text-base font-bold text-zinc-900 dark:text-white">
                  <BookOpen className="h-4 w-4 text-blue-500" />
                  {t.tocTitle}
                </p>
                <ol className="space-y-1.5">
                  {toc.map((item, i) => (
                    <li key={item.id} className="flex gap-2.5 text-sm">
                      <span className="shrink-0 font-mono text-xs text-zinc-400 dark:text-zinc-600">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <a
                        href={`#${item.id}`}
                        className="text-zinc-600 hover:text-blue-600 hover:underline dark:text-zinc-400 dark:hover:text-blue-400"
                      >
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            {/* ── Article Content ── */}
            <article className={articleClass}>
              {/* Back link */}
              <Link
                href={`/${locale}/blog`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors mb-6"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> {t.backToBlog}
              </Link>

              {/* 2026 Freshness & Changelog Banner */}
              <div className="mb-6 p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/30 flex items-start gap-3">
                <Sparkles className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-xs leading-relaxed text-emerald-900 dark:text-emerald-200">
                  <span className="font-bold">2026 Standards &amp; Compliance Audit:</span> This guide was reviewed and updated on <strong>{formatDate((post as any).updatedAt ?? post.publishedAt, locale)}</strong> to ensure all tax formulas (GST/VAT), ATS algorithm guidelines, and document template downloads align with current legal and commercial requirements.
                </div>
              </div>

              {/* Executive Summary & Key Takeaways (SEO Featured Snippet Magnet) */}
              <div className="mb-8 rounded-2xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/40 dark:bg-blue-950/20 p-6 space-y-4 shadow-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-blue-800 dark:text-blue-300 font-bold text-sm">
                    <Zap className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    <span>Executive Summary &amp; Key Takeaways</span>
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300">
                    2026 Core Insights
                  </span>
                </div>
                <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed font-medium">
                  {post.metaDescription || post.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-blue-100 dark:border-blue-900/40 text-xs text-zinc-600 dark:text-zinc-400">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                    <span>Industry &amp; Legal Compliance Verified</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                    <span>Free Downloadable Templates Attached</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                    <span>Step-by-Step Practical Blueprint</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                    <span>Zero Data-Retention Local Privacy</span>
                  </div>
                </div>
              </div>

              {/* Prose content */}
              <div
                className="prose-article"
                dangerouslySetInnerHTML={{ __html: articleHtml }}
              />

              {/* Category-Specific 2026 Best Practices & Quality Checklist */}
              {CATEGORY_CHECKLISTS[post.category] && (
                <section className="mt-12 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40 space-y-5">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-zinc-900 dark:text-white font-bold text-lg">
                      <ListChecks className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                      <h2>{CATEGORY_CHECKLISTS[post.category].title}</h2>
                    </div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {CATEGORY_CHECKLISTS[post.category].subtitle}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {CATEGORY_CHECKLISTS[post.category].items.map((item, idx) => (
                      <div
                        key={item.label}
                        className="p-4 rounded-xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/90 space-y-1.5 shadow-xs"
                      >
                        <div className="flex items-center gap-2">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-50 text-[11px] font-bold text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                            {idx + 1}
                          </span>
                          <h3 className="text-xs font-bold text-zinc-900 dark:text-white">
                            {item.label}
                          </h3>
                        </div>
                        <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed pl-7">
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Generated FAQ — only for posts that don't already ship their own
                  FAQ section. The FAQPage schema above covers whichever set. */}
              {generatedFaqs.length > 0 && (
                <section className="mt-12 pt-8 border-t border-zinc-100 dark:border-zinc-800 space-y-4">
                  <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-4">
                    {generatedFaqs.map((faq) => (
                      <div key={faq.question} className="rounded-xl border border-zinc-200 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
                        <h3 className="font-semibold text-zinc-900 dark:text-white">{faq.question}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Author E-E-A-T Bio Box */}
              <AuthorBio
                publishedAt={post.publishedAt}
                updatedAt={post.updatedAt}
                category={post.category}
                readTime={minutes}
              />

              {/* Share row */}
              <div className="mt-12 pt-8 border-t border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-zinc-900 dark:text-white">{t.foundHelpful}</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">{t.shareNetwork}</p>
                </div>
                <SocialShare title={post.title} url={`${siteConfig.url}/${locale}/blog/${slug}`} />
              </div>

              {/* CTA block */}
              <div className={`mt-10 rounded-2xl bg-gradient-to-r ${gradient} p-7 text-white space-y-4 shadow-lg`}>
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 opacity-80" />
                  <span className="text-sm font-bold uppercase tracking-wider opacity-80">{t.freeTemplatesLabel}</span>
                </div>
                <h3 className="text-xl font-extrabold">{t.ctaPracticeHeading}</h3>
                <p className="text-white/80 text-sm leading-relaxed">
                  {t.ctaPracticeText}
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href={`/${locale}/templates`}
                    className="px-5 py-2.5 rounded-xl bg-white text-blue-600 font-bold text-sm hover:bg-blue-50 transition-colors shadow"
                  >
                    {t.browseAllTemplates}
                  </Link>
                  <Link
                    href={`/${locale}/templates/${
                      post.category === "Invoices" ? "invoices"
                      : post.category === "Resumes" ? "resumes"
                      : post.category === "Contracts" ? "contracts"
                      : post.category === "Proposals" ? "proposals"
                      : post.category === "Letters" ? "letters"
                      : post.category === "AI Tools" ? "resumes"
                      : "invoices"
                    }`}
                    className="px-5 py-2.5 rounded-xl border border-white/30 text-white font-semibold text-sm hover:bg-white/10 transition-colors flex items-center gap-1"
                  >
                    {t.templatesCta[post.category as keyof typeof t.templatesCta] ?? t.templatesCta.Invoices} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>

            {/* ── Sidebar ── */}
            <aside className={asideClass}>

              {/* Article info card */}
              <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{t.aboutArticle}</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-zinc-400" />
                    <span className="text-zinc-600 dark:text-zinc-400">{formatDate(post.publishedAt, locale)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-zinc-400" />
                    <span className="text-zinc-600 dark:text-zinc-400">{minutes} {t.minuteRead}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-zinc-400" />
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${CATEGORY_ACCENT[post.category] ?? ""}`}>{post.category}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1 pt-1 border-t border-zinc-100 dark:border-zinc-800">
                  {post.tags.map((tag) => (
                    <span key={tag} className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Quick links & Recommended Templates for this Guide */}
              <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {t.freeTemplatesLabel}
                </h3>
                {contextualTemplates.length > 0 ? (
                  contextualTemplates.map((tpl) => (
                    <Link
                      key={tpl.href}
                      href={`/${locale}${tpl.href.replace(/^\/en/, "")}`}
                      className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors group"
                    >
                      <FileText className="h-3.5 w-3.5 text-blue-500 shrink-0" />
                      <span className="truncate">{tpl.title}</span>
                      <ArrowRight className="h-3 w-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-blue-500 shrink-0" />
                    </Link>
                  ))
                ) : (
                  [
                    { name: t.templatesCta.Invoices, href: `/${locale}/templates/invoices` },
                    { name: t.templatesCta.Resumes, href: `/${locale}/templates/resumes` },
                    { name: t.templatesCta.Contracts, href: `/${locale}/templates/contracts` },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors group"
                    >
                      <FileText className="h-3.5 w-3.5 text-zinc-300 dark:text-zinc-600 group-hover:text-blue-500 transition-colors" />
                      {link.name}
                      <ArrowRight className="h-3 w-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-blue-500" />
                    </Link>
                  ))
                )}
              </div>


              {/* Free tools — contextual to the article topic */}
              {relatedTools.length > 0 && (
                <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{t.freeToolsLabel}</h3>
                  {relatedTools.map((tool) => (
                    <Link
                      key={tool.slug}
                      href={`/${locale}/tools/${tool.slug}`}
                      className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors group"
                    >
                      <Wrench className="h-3.5 w-3.5 text-zinc-300 dark:text-zinc-600 group-hover:text-blue-500 transition-colors" />
                      {tool.short}
                      <ArrowRight className="h-3 w-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-blue-500" />
                    </Link>
                  ))}
                </div>
              )}

              {/* Software & Platform Comparisons */}
              {relatedComparisons.length > 0 && (
                <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                    <GitCompare className="h-3.5 w-3.5 text-purple-500" />
                    <span>Tool &amp; Software Comparisons</span>
                  </h3>
                  {relatedComparisons.map((comp) => (
                    <Link
                      key={comp.slug}
                      href={`/${locale}/compare/${comp.slug}`}
                      className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors group"
                    >
                      <span className="truncate text-xs font-medium">{comp.title}</span>
                      <ArrowRight className="h-3 w-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-purple-500 shrink-0" />
                    </Link>
                  ))}
                </div>
              )}

              {/* Related posts — hidden if none */}
              {related.length > 0 && (
                <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{t.relatedArticles}</h3>
                  <div className="space-y-3">
                    {related.map((rel) => (
                      <Link
                        key={rel.id}
                        href={
                          rel.slug.startsWith("templix-ai-vs-")
                            ? `/${locale}/compare/${rel.slug}`
                            : `/${locale}/blog/${rel.slug}`
                        }
                        className="group block space-y-1"
                      >
                        <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2 leading-snug">
                          {rel.title}
                        </p>
                        <span className="text-[10px] text-zinc-400 flex items-center gap-1">
                          <Clock className="h-2.5 w-2.5" /> {readingTime(rel.content)} {t.min}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>

          {/* ── More Articles ── */}
          <div className="mt-16 pt-10 border-t border-zinc-100 dark:border-zinc-800">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white">{t.moreArticles}</h2>
              <Link href={`/${locale}/blog`} className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1">
                {c.viewAll} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {STATIC_BLOG_POSTS.filter((p) => p.slug !== slug)
                .slice(0, 3)
                .map((p) => (
                  <Link
                    key={p.id}
                    href={
                      p.slug.startsWith("templix-ai-vs-")
                        ? `/${locale}/compare/${p.slug}`
                        : `/${locale}/blog/${p.slug}`
                    }
                    className="group flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden hover:shadow-md hover:-translate-y-0.5 transition-all"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden">
                      <Image
                        src={resolvePostImage(p)}
                        alt={`${p.title} — illustration`}
                        title={`${p.title} — illustration`}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute top-2 left-2">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border backdrop-blur-sm ${CATEGORY_ACCENT[p.category] ?? ""}`}>
                          {p.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-4 space-y-2">
                      <h3 className="font-bold text-zinc-900 dark:text-white text-sm leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                        {p.title}
                      </h3>
                      <p className="text-xs text-zinc-400 flex items-center gap-1 pt-1 border-t border-zinc-100 dark:border-zinc-800">
                        <Clock className="h-2.5 w-2.5" /> {readingTime(p.content)} {t.minRead}
                      </p>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </main>

      <BlogGetInTouch articleTitle={post.title} />
      <BlogReadPopup />

      <Footer />
    </>
  );
}

import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Schema from "@/components/seo/Schema";
import Footer from "@/components/Footer";
import { db, isDbOnline } from "@/lib/db";
import { STATIC_BLOG_POSTS, BLOG_CATEGORIES, type BlogPost, resolvePostImage } from "@/lib/blog-data";
import { SEOEngine } from "@/services/seo";
import { fitSeoTitle, fitSeoDescription } from "@/lib/seo/fit-metadata";
import { generateBlogAlt } from "@/lib/image-alt";
import { readingTime } from "@/lib/blog-seo";
import { siteConfig } from "@/config/site";
import { getDictionary, INTL_LOCALE } from "@/lib/i18n";
import {
  BookOpen,
  ArrowRight,
  Clock,
  Calendar,
  TrendingUp,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface PageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string; page?: string }>;
}

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const { category, page } = await searchParams;
  const currentPage = Math.max(1, parseInt(page || "1", 10) || 1);
  const activeCategory = category && category !== "All" ? category.trim() : "";

  let rawTitle = "Free Document Templates Blog — Guides & Tips";
  if (activeCategory && currentPage > 1) {
    rawTitle = `${activeCategory} Guides & Tips — Page ${currentPage}`;
  } else if (activeCategory) {
    rawTitle = `${activeCategory} Document Guides & Templates`;
  } else if (currentPage > 1) {
    rawTitle = `Document Templates Blog — Page ${currentPage}`;
  }

  const rawDesc = activeCategory
    ? `Page ${currentPage}: Practical ${activeCategory.toLowerCase()} guides, formatting tips, and ready-to-edit document templates from Templix AI.`
    : currentPage > 1
      ? `Browse page ${currentPage} of expert guides on invoices, resumes, contracts, proposals, and free customizable templates on Templix AI.`
      : "Explore expert guides on invoices, resumes, contracts, proposals, and more. Professional writing tips and document templates from Templix AI.";

  const canonical =
    !activeCategory && currentPage > 1
      ? `${siteConfig.url}/${locale}/blog?page=${currentPage}`
      : undefined;

  return SEOEngine.generateMetadata({
    title: fitSeoTitle(rawTitle, 52),
    description: fitSeoDescription(rawDesc, 158),
    canonical,
    slug: "/blog",
    locale,
  }) as Metadata;
}

// Accent colour map per category
const CATEGORY_ACCENT: Record<string, string> = {
  Invoices:  "bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400 border-blue-200 dark:border-blue-900/50",
  Resumes:   "bg-violet-50 text-violet-600 dark:bg-violet-950/40 dark:text-violet-400 border-violet-200 dark:border-violet-900/50",
  Contracts: "bg-teal-50 text-teal-600 dark:bg-teal-950/40 dark:text-teal-400 border-teal-200 dark:border-teal-900/50",
  Proposals: "bg-orange-50 text-orange-600 dark:bg-orange-950/40 dark:text-orange-400 border-orange-200 dark:border-orange-900/50",
  Letters:   "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/50",
  "AI Tools":"bg-pink-50 text-pink-600 dark:bg-pink-950/40 dark:text-pink-400 border-pink-200 dark:border-pink-900/50",
  Guides:    "bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400 border-amber-200 dark:border-amber-900/50",
};

const CATEGORY_DOT: Record<string, string> = {
  Invoices:  "bg-blue-500",
  Resumes:   "bg-violet-500",
  Contracts: "bg-teal-500",
  Proposals: "bg-orange-500",
  Letters:   "bg-emerald-500",
  "AI Tools":"bg-pink-500",
  Guides:    "bg-amber-500",
};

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

function getPaginationRange(activePage: number, totalPages: number): (number | string)[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  if (activePage <= 4) {
    return [1, 2, 3, 4, 5, "...", totalPages];
  }
  if (activePage >= totalPages - 3) {
    return [1, "...", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
  }
  return [1, "...", activePage - 1, activePage, activePage + 1, "...", totalPages];
}

export default async function BlogListingPage({ params, searchParams }: PageProps) {
  const { locale } = await params;
  const { category = "All", page = "1" } = await searchParams;
  const currentPage = Math.max(1, parseInt(page, 10) || 1);
  const POSTS_PER_PAGE = 18;
  const t = getDictionary(locale).blog;
  const c = getDictionary(locale).common;

  // Load from DB if available, always fall back to static data
  // Show newest posts first — sort by publishedAt descending (non-mutating)
  let posts: BlogPost[] = STATIC_BLOG_POSTS.slice().sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
  try {
    if (isDbOnline && process.env.DATABASE_URL) {
      const dbPosts = await db.blog.findMany({
        where: { published: true },
        orderBy: { createdAt: "desc" },
      });
      if (dbPosts && dbPosts.length > 0) {
        posts = dbPosts.map((p: any) => ({
          id: p.id,
          slug: p.slug,
          title: p.title,
          description: p.description,
          category: "Guides",
          tags: [],
          readTime: 6,
          publishedAt: p.createdAt.toISOString().slice(0, 10),
          image: "/blog/blog-business-proposal.jpg", // generic fallback for DB posts
          content: p.content,
        })).sort((a: BlogPost, b: BlogPost) =>
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
        );
      }
    }
  } catch {
    // silently fall back to static data
  }

  // Category filter
  const filtered =
    category === "All"
      ? posts
      : posts.filter((p) => p.category === category);

  // If filtering by category, show ALL posts in that category (no featured exclusion)
  const featured = posts.find((p) => p.featured) ?? posts[0] ?? null;
  const grid = category === "All" && featured
    ? filtered.filter((p) => p.slug !== featured.slug)
    : filtered;

  const totalPosts = grid.length;
  const totalPages = Math.ceil(totalPosts / POSTS_PER_PAGE) || 1;
  const activePage = Math.min(currentPage, totalPages);
  const startIndex = (activePage - 1) * POSTS_PER_PAGE;
  const endIndex = startIndex + POSTS_PER_PAGE;
  const paginatedPosts = grid.slice(startIndex, endIndex);

  const buildPageUrl = (pNum: number) => {
    const query = new URLSearchParams();
    if (category && category !== "All") query.set("category", category);
    if (pNum > 1) query.set("page", String(pNum));
    const qStr = query.toString();
    return `/${locale}/blog${qStr ? `?${qStr}` : ""}`;
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/${locale}` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${siteConfig.url}/${locale}/blog` },
    ],
  };

  // Blog index as a CollectionPage of its articles.
  const blogCollectionSchema = SEOEngine.generateCollectionSchema({
    name: t.heroTitle,
    description: t.heroSubtitle,
    url: `${siteConfig.url}/${locale}/blog`,
    locale,
    items: filtered.map((p) => ({
      name: p.title,
      url: p.slug.startsWith("templix-ai-vs-")
        ? `${siteConfig.url}/${locale}/compare/${p.slug}`
        : `${siteConfig.url}/${locale}/blog/${p.slug}`,
    })),
  });

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-white dark:bg-zinc-950 min-h-screen">
        {/* JSON-LD: BreadcrumbList + CollectionPage(ItemList of articles) */}
        <Schema data={[breadcrumbSchema, blogCollectionSchema]} />

        {/* ── Hero Banner ── */}
        {/* `isolate` keeps the background layers inside this section's own
            stacking context — otherwise a negative z-index escapes and the
            page's white background paints over the hero (invisible white text
            in light mode). */}
        <section className="relative isolate overflow-hidden border-b border-zinc-200 dark:border-zinc-900 pt-20 pb-16">
          {/* Background Image with Dark Overlay */}
          <div className="absolute inset-0 z-0">
            {/* Decorative, sits under an ~80%-opaque overlay — cap the requested
                width and quality so mobile never downloads a 4K background. */}
            <Image
              src="/blog/blog-hero-bg.jpg"
              alt="Templix AI Document Guides & Editorial Articles"
              title="Templix AI Document Guides & Editorial Articles"
              fill
              sizes="(max-width: 768px) 100vw, 1280px"
              quality={75}
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-slate-950/80 dark:bg-zinc-950/85 backdrop-blur-[1px]" />
            {/* Fade into the page background. Height must stay <= the section's
                bottom padding, or it washes out the light-on-dark stats row. */}
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white dark:from-zinc-950 to-transparent" />
          </div>

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-xs font-semibold text-blue-400 shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-blue-400" />
              <span>{t.heroBadge}</span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl drop-shadow-md">
              {t.heroTitle}
            </h1>
            <p className="text-zinc-300 text-lg max-w-2xl mx-auto leading-relaxed drop-shadow-sm">
              {t.heroSubtitle}
            </p>

            {/* Stats row */}
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2 text-sm text-zinc-400">
              <span className="flex items-center gap-1.5"><BookOpen className="h-4 w-4 text-blue-400" />{posts.length} {t.statArticles}</span>
              <span className="w-px h-4 bg-zinc-700" />
              <span className="flex items-center gap-1.5"><TrendingUp className="h-4 w-4 text-blue-400" />{t.statWeekly}</span>
              <span className="w-px h-4 bg-zinc-700" />
              <span className="flex items-center gap-1.5"><Sparkles className="h-4 w-4 text-blue-400" />{t.statFree}</span>
            </div>
          </div>
        </section>

        {/* ── Category Filter Chips ── */}
        <section className="sticky top-16 z-30 border-b border-zinc-100 dark:border-zinc-900 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 overflow-x-auto py-3 scrollbar-none">
              {BLOG_CATEGORIES.map((cat) => (
                <Link
                  key={cat}
                  href={`/${locale}/blog${cat === "All" ? "" : `?category=${encodeURIComponent(cat)}`}`}
                  className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                    category === cat
                      ? "bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-500/20"
                      : "bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:border-blue-400/50 hover:text-blue-600 dark:hover:text-blue-400"
                  }`}
                >
                  {cat !== "All" && (
                    <span className={`w-1.5 h-1.5 rounded-full ${CATEGORY_DOT[cat] ?? "bg-zinc-400"} ${category === cat ? "bg-white" : ""}`} />
                  )}
                  {t.categories[cat] ?? cat}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-14">

          {/* ── Featured Article ── */}
          {category === "All" && featured && (
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-5 flex items-center gap-2">
                <TrendingUp className="h-3.5 w-3.5" /> {t.featuredLabel}
              </p>
              <Link
                href={
                  featured.slug.startsWith("templix-ai-vs-")
                    ? `/${locale}/compare/${featured.slug}`
                    : `/${locale}/blog/${featured.slug}`
                }
                className="group relative flex flex-col md:flex-row gap-0 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                {/* Cover Image */}
                <div className="md:w-64 lg:w-80 shrink-0 relative h-56 md:h-auto overflow-hidden">
                  <Image
                    src={resolvePostImage(featured)}
                    alt={generateBlogAlt(featured.title)}
                    title={generateBlogAlt(featured.title)}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 320px"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10" />
                </div>

                {/* Content */}
                <div className="flex flex-col justify-between p-7 flex-1 space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${CATEGORY_ACCENT[featured.category] ?? "bg-zinc-100 text-zinc-600"}`}>
                        {featured.category}
                      </span>
                      <span className="text-xs text-zinc-400 flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> {formatDate(featured.publishedAt, locale)}
                      </span>
                      <span className="text-xs text-zinc-400 flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {readingTime(featured.content)} {t.minRead}
                      </span>
                    </div>
                    <h2 className="text-2xl lg:text-3xl font-extrabold text-zinc-900 dark:text-white leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {featured.title}
                    </h2>
                    <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed line-clamp-3">
                      {featured.metaDescription || featured.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400">
                    <span>{t.readFullArticle}</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </div>
          )}

          {/* ── Articles Grid ── */}
          <div>
            {category !== "All" && (
              <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-5">
                {filtered.length} {filtered.length !== 1 ? t.articlePlural : t.articleSingular} {t.inWord} {t.categories[category as keyof typeof t.categories] ?? category}
              </p>
            )}
            {category === "All" && (
              <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-5">
                {t.allArticles}
              </p>
            )}

            {filtered.length === 0 ? (
              <div className="py-20 text-center text-zinc-500 dark:text-zinc-400 space-y-3">
                <BookOpen className="h-10 w-10 mx-auto opacity-40" />
                <p className="text-sm font-medium">{t.emptyState}</p>
                <Link href={`/${locale}/blog`} className="text-xs text-blue-500 underline">{c.viewAllArticles}</Link>
              </div>
            ) : (
              <>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {paginatedPosts.map((post) => (
                    <Link
                      key={post.id}
                      href={
                        post.slug.startsWith("templix-ai-vs-")
                          ? `/${locale}/compare/${post.slug}`
                          : `/${locale}/blog/${post.slug}`
                      }
                      className="group flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
                    >
                      {/* Cover image */}
                      <div className="relative aspect-[16/9] w-full overflow-hidden">
                        <Image
                          src={resolvePostImage(post)}
                          alt={generateBlogAlt(post.title)}
                          title={generateBlogAlt(post.title)}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                        {/* Category badge over image */}
                        <div className="absolute top-2 left-2">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border backdrop-blur-sm ${CATEGORY_ACCENT[post.category] ?? "bg-zinc-100/80 text-zinc-600"}`}>
                            {post.category}
                          </span>
                        </div>
                        {/* Subtle gradient at bottom */}
                        <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-white/60 dark:from-zinc-900/60 to-transparent" />
                      </div>

                      <div className="p-5 flex flex-col flex-1 space-y-3">
                        {/* Meta — category badge removed here (already shown over image) */}
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[10px] text-zinc-400 flex items-center gap-1 ml-auto">
                            <Clock className="h-2.5 w-2.5" /> {readingTime(post.content)} {t.min}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="font-bold text-zinc-900 dark:text-white text-base leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                          {post.title}
                        </h3>

                        {/* Description */}
                        <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed line-clamp-3 flex-1">
                          {post.metaDescription || post.description}
                        </p>

                        {/* Footer */}
                        <div className="flex items-center justify-between pt-2 border-t border-zinc-100 dark:border-zinc-800">
                          <span className="text-[10px] text-zinc-400 flex items-center gap-1">
                            <Calendar className="h-2.5 w-2.5" /> {formatDate(post.publishedAt, locale)}
                          </span>
                          <span className="flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400">
                            {t.read} <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>

                {/* ── Pagination Bar ── */}
                {totalPages > 1 && (
                  <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-zinc-200 dark:border-zinc-800 pt-6">
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                      Showing <span className="font-semibold text-zinc-900 dark:text-white">{startIndex + 1}–{Math.min(endIndex, totalPosts)}</span> of <span className="font-semibold text-zinc-900 dark:text-white">{filtered.length}</span> articles{category === "All" && featured ? " (+ 1 featured)" : ""}
                    </p>

                    <div className="flex items-center gap-1.5">
                      {/* Previous */}
                      {activePage > 1 ? (
                        <Link
                          href={buildPageUrl(activePage - 1)}
                          className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors shadow-sm"
                        >
                          <ChevronLeft className="h-4 w-4" />
                          <span>Previous</span>
                        </Link>
                      ) : (
                        <span className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold border border-zinc-100 dark:border-zinc-900 bg-zinc-50 dark:bg-zinc-900/50 text-zinc-400 dark:text-zinc-600 cursor-not-allowed">
                          <ChevronLeft className="h-4 w-4" />
                          <span>Previous</span>
                        </span>
                      )}

                      {/* Number buttons with ellipsis */}
                      {getPaginationRange(activePage, totalPages).map((item, idx) => {
                        if (item === "...") {
                          return (
                            <span
                              key={`ellipsis-${idx}`}
                              className="flex h-9 w-9 items-center justify-center text-xs font-bold text-zinc-400 dark:text-zinc-500 select-none"
                            >
                              •••
                            </span>
                          );
                        }
                        const pNum = item as number;
                        return (
                          <Link
                            key={pNum}
                            href={buildPageUrl(pNum)}
                            className={`flex h-9 w-9 items-center justify-center rounded-xl text-xs font-bold border transition-colors shadow-sm ${
                              pNum === activePage
                                ? "bg-blue-600 text-white border-blue-600 shadow-blue-500/20"
                                : "bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400"
                            }`}
                          >
                            {pNum}
                          </Link>
                        );
                      })}

                      {/* Next */}
                      {activePage < totalPages ? (
                        <Link
                          href={buildPageUrl(activePage + 1)}
                          className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors shadow-sm"
                        >
                          <span>Next</span>
                          <ChevronRight className="h-4 w-4" />
                        </Link>
                      ) : (
                        <span className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold border border-zinc-100 dark:border-zinc-900 bg-zinc-50 dark:bg-zinc-900/50 text-zinc-400 dark:text-zinc-600 cursor-not-allowed">
                          <span>Next</span>
                          <ChevronRight className="h-4 w-4" />
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* ── Newsletter / CTA Banner ── */}
          <div className="rounded-3xl border border-blue-200 dark:border-blue-900/40 bg-gradient-to-r from-blue-600 to-indigo-600 p-8 md:p-12 text-center text-white space-y-5 shadow-xl shadow-blue-500/10">
            <Sparkles className="h-8 w-8 mx-auto opacity-80" />
            <h2 className="text-2xl md:text-3xl font-extrabold">
              {t.ctaHeading}
            </h2>
            <p className="text-blue-100 text-sm max-w-lg mx-auto leading-relaxed">
              {t.ctaText}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href={`/${locale}/templates`}
                className="px-6 py-3 rounded-xl bg-white text-blue-600 font-bold text-sm hover:bg-blue-50 transition-colors shadow-md"
              >
                {c.browseTemplates}
              </Link>
              <Link
                href={`/${locale}/templates/invoices`}
                className="px-6 py-3 rounded-xl border border-white/30 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
              >
                {t.ctaInvoiceTemplates}
              </Link>
            </div>
          </div>

          {/* SEO & Professional Document Writing Guides */}
          <div className="border-t border-zinc-200 dark:border-zinc-800 pt-12 space-y-6">
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                {t.seoHeading}
              </h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                {t.seoText1}<a href={`/${locale}/templates`} className="text-blue-600 dark:text-blue-400 hover:underline">{t.seoTemplatesLink}</a>{t.seoText2}<a href="https://en.wikipedia.org/wiki/Invoice" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">{t.seoWikiLink}</a>{t.seoText3}<a href="https://www.w3.org/standards/" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">{t.seoLinkedInLink}</a>{t.seoText4}
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                High-Demand Templates &amp; Workflow Hubs
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "Plumbing Invoice Template", href: `/${locale}/templates/invoices/invoice-plumbing` },
                  { label: "Timesheet Invoice Template", href: `/${locale}/templates/invoices/invoice-timesheet` },
                  { label: "Freelancer Invoice Template", href: `/${locale}/templates/invoices/invoice-freelancer` },
                  { label: "Catering Invoice Template", href: `/${locale}/templates/invoices/invoice-catering` },
                  { label: "Event Proposal Template", href: `/${locale}/templates/proposals/event-proposal` },
                  { label: "AI Consulting SOW Template", href: `/${locale}/templates/proposals/ai-consulting-statement-of-work` },
                  { label: "Conditional Lien Waiver", href: `/${locale}/templates/contracts/conditional-lien-waiver` },
                  { label: "Statement of Account", href: `/${locale}/templates/invoices/statement-of-account` },
                  { label: "All 95 Use-Case Blueprints", href: `/${locale}/use-cases` },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}

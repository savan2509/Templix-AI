import { siteConfig } from "@/config/site";
import { buildCanonical } from "@/lib/canonical";
import { STATIC_BLOG_POSTS } from "@/lib/blog-data";
import { allFallbackTemplates } from "@/data/templates-fallback";
import { STRATEGIC_KEYWORD_CLUSTERS } from "@/data/keywords";

// Template category -> blog category, so a template's "related guides" are
// topically relevant instead of a fixed list. Reports/business-plans have no
// dedicated blog category, so they draw from the general guides.
const BLOG_CATEGORY_FOR_TEMPLATE: Record<string, string> = {
  invoices: "Invoices",
  quotations: "Invoices",
  resumes: "Resumes",
  contracts: "Contracts",
  proposals: "Proposals",
  letters: "Letters",
  reports: "Guides",
  "business-plans": "Guides",
  // Tool categories are singular, so they share this map without colliding with
  // the plural template categories above.
  ai: "AI Tools",
  pdf: "Guides",
  resume: "Resumes",
  invoice: "Invoices",
  proposal: "Proposals",
  contract: "Contracts",
  letter: "Letters",
};

// Stable, non-random offset per slug so each template surfaces a *different*
// slice of the matching posts. Without this, one hardcoded set of 8 posts got
// every internal link and the other ~70 were effectively orphaned.
function slugOffset(slug: string, modulo: number): number {
  if (modulo <= 0) return 0;
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return h % modulo;
}

export interface SEOPageData {
  title: string;
  description: string;
  slug: string;
  locale: string;
  categoryName?: string;
  categorySlug?: string;
  isTemplate?: boolean;
  isBlogPost?: boolean;
  publishedTime?: string;
  modifiedTime?: string;   // article:modified_time for blog posts
  metaTitle?: string;    // explicit <title>/OG title override
  keywords?: string[];   // meta keywords
  canonical?: string;    // explicit canonical URL override
  image?: string;        // social share image (absolute URL or /public path)
  // Locales this exact page is translated for (always includes "en"). When set,
  // each locale self-canonicalizes and the pages cross-reference via hreflang.
  // Omit it and the page consolidates on /en (correct for not-yet-translated
  // pages, so they never create duplicate-content across locales).
  hreflangLocales?: string[];
  // Robots directives — default: index + follow. Pass noIndex:true for
  // auth/dashboard/search pages that shouldn't be indexed.
  noIndex?: boolean;
  noFollow?: boolean;
  noArchive?: boolean;
  noImagePreview?: boolean;
  noSnippet?: boolean;
}

export interface InternalLinkingData {
  relatedTemplates: { title: string; href: string }[];
  relatedBlogs: { title: string; href: string }[];
  relatedCategories: { name: string; href: string }[];
  relatedTools: { title: string; href: string }[];
}

// Open Graph requires language_TERRITORY (e.g. en_US), not a bare "en".
const OG_LOCALES: Record<string, string> = {
  en: "en_US", es: "es_ES", de: "de_DE", fr: "fr_FR", ar: "ar_AR",
};

export class SEOEngine {
  // One source of truth. Reading the env var separately here is how the two
  // could ever disagree; siteConfig already rejects platform hostnames.
  private static APP_URL = siteConfig.url;

  /**
   * Generates standard head meta attributes (used in Next.js generateMetadata lifecycle)
   */
  static generateMetadata(data: SEOPageData) {
    // Canonical + hreflang resolution:
    //  • explicit `canonical` always wins;
    //  • a page translated for several locales (`hreflangLocales`) self-
    //    canonicalizes and cross-references the others via hreflang alternates;
    //  • everything else consolidates on /en, so not-yet-translated locale
    //    variants never split ranking signals or create duplicate content.
    const locale = data.locale || "en";
    const slugPath = data.slug || "";
    const currentLocaleUrl = buildCanonical(locale, slugPath);
    const enUrl = buildCanonical("en", slugPath);
    
    let canonical: string;
    if (data.canonical) {
      canonical = data.canonical;
    } else {
      canonical = currentLocaleUrl; // Self-referential canonical per locale
    }

    // Build hreflang cluster ONLY for pages explicitly translated across locales;
    // single-locale/consolidated pages get a bare canonical without language alternates.
    const languages: Record<string, string> = {};
    if (data.hreflangLocales && data.hreflangLocales.length > 1) {
      for (const loc of data.hreflangLocales) {
        languages[loc] = buildCanonical(loc, slugPath);
      }
      languages["x-default"] = enUrl;
    }
    // The root layout applies a `%s | Templix AI` title template, so the document
    // <title> must NOT include the brand (otherwise it doubles). Open Graph and
    // Twitter titles are not templated, so we brand those explicitly.
    const rawTitle = data.metaTitle || data.title || "";
    const pageTitle = rawTitle.replace(/\s*[|\-]\s*Templix\s*AI.*$/i, "").trim() || rawTitle;
    const fullTitle = `${pageTitle} | Templix AI`;

    // Resolve the social image to an absolute URL (required by OG/Twitter),
    // falling back to a branded default so every page has a share preview.
    const rawImage = data.image || "/og-default.jpg";
    const ogImage = rawImage.startsWith("http") ? rawImage : `${this.APP_URL}${rawImage}`;

    // Resolve clean, strictly page-relevant keywords (no bloated stuffing)
    const resolvedKeywords = data.keywords ? [...data.keywords] : [];
    if (resolvedKeywords.length === 0 && (data.categorySlug || data.categoryName)) {
      const catLower = (data.categorySlug || data.categoryName || "").toLowerCase();
      for (const cluster of STRATEGIC_KEYWORD_CLUSTERS) {
        if (catLower === cluster.category.toLowerCase()) {
          resolvedKeywords.push(cluster.pillarKeyword, ...cluster.semanticLsiKeywords.slice(0, 3));
          break;
        }
      }
    }
    const finalKeywords = Array.from(new Set(resolvedKeywords)).slice(0, 6);

    return {
      title: pageTitle,
      description: data.description,
      keywords: finalKeywords.length > 0 ? finalKeywords : undefined,
      alternates: {
        canonical: canonical,
        languages: Object.keys(languages).length > 0 ? languages : {
          [locale]: canonical,
          "x-default": enUrl,
        },
      },
      // Robots: default is index+follow. Explicit overrides for noindex pages.
      robots: {
        index: !data.noIndex,
        follow: !data.noFollow,
        googleBot: {
          index: !data.noIndex,
          follow: !data.noFollow,
          ...(data.noArchive ? { noarchive: true } : {}),
          ...(data.noImagePreview ? { noimagepreview: true } : {}),
          ...(data.noSnippet ? { nosnippet: true } : {}),
          "max-video-preview": -1,
          "max-image-preview": "large" as const,
          "max-snippet": -1,
        },
      },
      openGraph: {
        title: fullTitle,
        description: data.description,
        url: canonical,
        siteName: "Templix AI",
        locale: OG_LOCALES[data.locale] || "en_US",
        type: data.isBlogPost ? "article" : "website",
        images: [{ url: ogImage, width: 1200, height: 630, alt: pageTitle }],
        ...(data.isBlogPost && data.publishedTime ? {
          publishedTime: data.publishedTime,
        } : {}),
        ...(data.isBlogPost && data.modifiedTime ? {
          modifiedTime: data.modifiedTime,
        } : {}),
        ...(data.isBlogPost ? {
          authors: [`${this.APP_URL}/en/about`],
        } : {}),
      },
      twitter: {
        card: "summary_large_image",
        site: "@templixai",
        creator: "@templixai",
        title: fullTitle,
        description: data.description,
        images: [ogImage],
      },
    };
  }

  /**
   * Generates JSON-LD Breadcrumbs structured data script
   */
  static generateBreadcrumbSchema(data: SEOPageData) {
    const items = [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${this.APP_URL}/${data.locale}`,
      },
    ];

    if (data.categorySlug && data.categoryName) {
      items.push({
        "@type": "ListItem",
        position: 2,
        name: data.categoryName,
        item: `${this.APP_URL}/${data.locale}/templates/${data.categorySlug}`,
      });

      if (data.isTemplate) {
        items.push({
          "@type": "ListItem",
          position: 3,
          name: data.title,
          item: `${this.APP_URL}/${data.locale}/templates/${data.categorySlug}${data.slug}`,
        });
      }
    }

    return {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: items,
    };
  }

  /**
   * Injects Product / SoftwareApplication schema for template indexing
   */
  static generateTemplateSchema(data: SEOPageData) {
    return {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: data.title,
      operatingSystem: "All",
      browserRequirements: "Requires a modern browser with JavaScript enabled",
      applicationCategory: "BusinessApplication",
      softwareVersion: "1.0",
      featureList: [
        "Editable template fields",
        "PDF export",
        "Word/DOCX export",
        "AI-powered content customization",
        "Free preview (sign in to edit & export)",
        "No watermark",
      ].join(", "),
      offers: {
        "@type": "Offer",
        price: "0.00",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      },
      description: data.description,
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        bestRating: "5",
        worstRating: "1",
        ratingCount: "820",
      },
      publisher: {
        "@type": "Organization",
        name: "Templix AI",
        url: this.APP_URL,
      },
    };
  }

  /**
   * CollectionPage schema for a category listing, wrapping the templates as an
   * ItemList so Google understands the page as an ordered collection.
   */
  static generateCollectionSchema(data: {
    name: string;
    description: string;
    url: string;
    locale: string;
    items: { name: string; url: string }[];
  }) {
    return {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: data.name,
      description: data.description,
      url: data.url,
      isPartOf: {
        "@type": "WebSite",
        name: "Templix AI",
        url: `${this.APP_URL}/${data.locale}`,
      },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: data.items.length,
        itemListElement: data.items.map((it, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: it.name,
          url: it.url,
        })),
      },
    };
  }

  /**
   * SoftwareApplication schema for a free tool (GST calculator, etc.), with a
   * zero-price Offer so search can surface it as "Free".
   */
  static generateToolSchema(data: {
    name: string;
    description: string;
    url: string;
    category?: string;
    featureList?: string[];
  }) {
    return {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: data.name,
      description: data.description,
      url: data.url,
      applicationCategory: data.category || "BusinessApplication",
      operatingSystem: "All",
      browserRequirements: "Requires a modern browser with JavaScript enabled",
      softwareVersion: "1.0",
      ...(data.featureList && data.featureList.length > 0
        ? { featureList: data.featureList.join(", ") }
        : {}),
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock" },
      publisher: {
        "@type": "Organization",
        name: "Templix AI",
        url: this.APP_URL,
      },
    };
  }

  /**
   * Generates contextual internal linking directories
   */
  static generateInternalLinks(
    categorySlug: string,
    currentSlug: string,
    locale: string
  ): InternalLinkingData {
    // Build the related-templates list from the full fallback dataset (181+
    // templates) instead of a hardcoded 30-item list. This way every template
    // automatically gets internal links as the library grows — no edits here.
    const CATEGORY_ALIAS: Record<string, string> = {
      invoices: "invoices",
      invoice: "invoices",
      quotations: "quotations",
      quotation: "quotations",
      resumes: "resumes",
      resume: "resumes",
      contracts: "contracts",
      contract: "contracts",
      proposals: "proposals",
      proposal: "proposals",
      letters: "letters",
      letter: "letters",
      reports: "reports",
      "business-plans": "business-plans",
      ai: "proposals",
      "ai tools": "proposals",
      pdf: "contracts",
      guides: "invoices",
    };
    const resolvedCategory = CATEGORY_ALIAS[categorySlug.toLowerCase()] || categorySlug;

    const categoryTemplates = allFallbackTemplates.filter(
      (t) => t.categorySlug === resolvedCategory && t.slug !== currentSlug
    );
    const otherTemplates = allFallbackTemplates.filter(
      (t) => t.categorySlug !== resolvedCategory && t.slug !== currentSlug
    );

    const priorityByCategory: Record<string, string[]> = {
      invoices: ["invoice-plumbing", "plumbing-work-order", "invoice-freelancer", "invoice-catering", "invoice-timesheet", "packing-slip-template", "cash-payment-receipt"],
      proposals: ["event-proposal", "construction-change-order", "subcontractor-scope-of-work", "ai-consulting-statement-of-work"],
      contracts: ["bill-of-sale-template", "vehicle-bill-of-sale", "promissory-note-template", "catering-contract", "subcontractor-agreement"],
    };
    const prioritySet = new Set(priorityByCategory[resolvedCategory] || []);
    const priorityTemplates = categoryTemplates.filter((t) => prioritySet.has(t.slug));
    const regularCategoryTemplates = categoryTemplates.filter((t) => !prioritySet.has(t.slug));

    // Rotate within regular category templates so every template in the category
    // receives internal links while keeping core search-priority pages surfaced.
    const catOffset = slugOffset(currentSlug, regularCategoryTemplates.length);
    const rotatedCategoryTemplates = regularCategoryTemplates.length
      ? regularCategoryTemplates.slice(catOffset).concat(regularCategoryTemplates.slice(0, catOffset))
      : [];

    // Prioritize same-category templates (core + rotated), then cross-category to fill 8 slots.
    const sortedTemplates = [
      ...priorityTemplates,
      ...rotatedCategoryTemplates,
      ...otherTemplates,
    ].slice(0, 8);

    const relatedTemplates = sortedTemplates.map((t) => ({
      title: t.title,
      href: `/${locale}/templates/${t.categorySlug}/${t.slug}`,
    }));

    // Built from STATIC_BLOG_POSTS itself, so hrefs are always real slugs (a
    // hardcoded list silently rots into dead links / soft-404s when a post is
    // renamed) and every post gets internal links as the blog grows.
    const wantedBlogCategory = BLOG_CATEGORY_FOR_TEMPLATE[categorySlug];
    const onTopic = STATIC_BLOG_POSTS.filter((p) => p.category === wantedBlogCategory);
    const offTopic = STATIC_BLOG_POSTS.filter((p) => p.category !== wantedBlogCategory);
    // Rotate within the on-topic pool so sibling templates don't all link to the
    // same posts, then top up from the rest to always fill 8 slots.
    const rotated = onTopic.length
      ? onTopic
          .slice(slugOffset(currentSlug, onTopic.length))
          .concat(onTopic.slice(0, slugOffset(currentSlug, onTopic.length)))
      : [];
    const relatedBlogs = [...rotated, ...offTopic]
      .filter((p) => p.slug !== currentSlug)
      .slice(0, 8)
      .map((p) => ({
        title: p.title,
        href: p.slug.startsWith("templix-ai-vs-")
          ? `/${locale}/compare/${p.slug}`
          : `/${locale}/blog/${p.slug}`,
      }));

    const relatedCategories = [
      { name: "Invoices & Billings", href: `/${locale}/templates/invoices` },
      { name: "Resumes & CVs", href: `/${locale}/templates/resumes` },
      { name: "Agreements & Contracts", href: `/${locale}/templates/contracts` },
      { name: "Business Proposals", href: `/${locale}/templates/proposals` },
      { name: "Letters & Cover Letters", href: `/${locale}/templates/letters` },
    ];

    // Cross-link each template category to the free tools that complete the job
    // (e.g. an invoice template links to the GST calculator + invoice number
    // generator). Every slug below is a real tool page.
    const TOOL_TITLES: Record<string, string> = {
      "gst-calculator": "GST & Tax Calculator",
      "invoice-number-generator": "Invoice Number Generator",
      "pricing-calculator": "Pricing Calculator",
      "hourly-rate-calculator": "Freelance Rate Calculator",
      "resume-ats-checker": "Resume ATS Checker",
      "ai-resume-summary-generator": "Resume Summary Generator",
      "ai-cover-letter-generator": "AI Cover Letter Generator",
      "contract-generator": "Contract Generator",
      "nda-generator": "NDA Generator",
      "terms-generator": "Terms & Conditions Generator",
      "proposal-builder": "Proposal Builder",
      "ai-proposal-generator": "AI Proposal Generator",
      "scope-generator": "Scope of Work Generator",
      "letter-generator": "Letter Generator",
      "recommendation-letter-generator": "Recommendation Letter Generator",
      "resignation-letter-generator": "Resignation Letter Generator",
      "ai-business-plan-generator": "AI Business Plan Generator",
      "ai-writer": "AI Writer",
      "ai-summarizer": "AI Summarizer",
      "grammar-checker": "Grammar Checker",
    };
    const TOOLS_BY_CATEGORY: Record<string, string[]> = {
      invoices: ["gst-calculator", "invoice-number-generator", "pricing-calculator", "hourly-rate-calculator"],
      resumes: ["resume-ats-checker", "ai-resume-summary-generator", "ai-cover-letter-generator", "grammar-checker"],
      contracts: ["contract-generator", "nda-generator", "terms-generator", "ai-writer"],
      proposals: ["proposal-builder", "ai-proposal-generator", "scope-generator", "pricing-calculator"],
      letters: ["letter-generator", "ai-cover-letter-generator", "recommendation-letter-generator", "resignation-letter-generator"],
      reports: ["ai-writer", "ai-summarizer", "grammar-checker"],
      "business-plans": ["ai-business-plan-generator", "ai-writer", "pricing-calculator"],
      quotations: ["pricing-calculator", "gst-calculator", "invoice-number-generator"],
    };
    const toolSlugs = (TOOLS_BY_CATEGORY[categorySlug] || ["ai-writer", "grammar-checker", "resume-ats-checker"]).slice(0, 4);
    const relatedTools = toolSlugs.map((s) => ({
      title: TOOL_TITLES[s] || s,
      href: `/${locale}/tools/${s}`,
    }));

    return {
      relatedTemplates,
      relatedBlogs,
      relatedCategories,
      relatedTools,
    };
  }

  /**
   * Automatically parses and injects high-authority external links and related internal links
   * into HTML content dynamically (without custom layout config)
   */
  static injectLinks(html: string, locale: string): string {
    if (!html) return "";

    // Resolve locale-aware href tokens authored inside post content, e.g.
    // <a href="/%LOCALE%/templates/invoices"> → <a href="/en/templates/invoices">
    html = html.replace(/%LOCALE%/g, locale);

    // Split HTML into tags and text nodes to avoid injecting inside tag attributes/names
    const segments = html.split(/(<[^>]+>)/g);
    
    let invoiceTemplatesReplaced = false;
    let resumeTemplatesReplaced = false;
    let contractTemplatesReplaced = false;
    let proposalTemplatesReplaced = false;
    let letterTemplatesReplaced = false;
    let editorReplaced = false;

    // Tool cross-links: when an article mentions one of our free tools by name,
    // link the first mention to that tool page. Bounded to one link per tool per
    // article. Phrases are ordered most-specific-first; word boundaries guard the
    // short tokens (e.g. "nda") from matching inside unrelated words.
    const toolLinked = new Set<string>();
    const TOOL_RULES: { re: RegExp; slug: string }[] = [
      { re: /invoice number generator/i, slug: "invoice-number-generator" },
      { re: /invoice number/i, slug: "invoice-number-generator" },
      { re: /gst calculator/i, slug: "gst-calculator" },
      { re: /resume ats checker|ats resume checker|\bats checker\b/i, slug: "resume-ats-checker" },
      { re: /applicant tracking system/i, slug: "resume-ats-checker" },
      { re: /merge pdf/i, slug: "merge-pdf" },
      { re: /split pdf/i, slug: "split-pdf" },
      { re: /pdf to jpg/i, slug: "pdf-to-jpg" },
      { re: /jpg to pdf/i, slug: "jpg-to-pdf" },
      { re: /profit margin/i, slug: "profit-margin-calculator" },
      { re: /hourly rate/i, slug: "hourly-rate-calculator" },
      { re: /non-disclosure agreement|\bnda\b/i, slug: "nda-generator" },
      { re: /resignation letter/i, slug: "resignation-letter-generator" },
      { re: /recommendation letter|reference letter/i, slug: "recommendation-letter-generator" },
      { re: /scope of work/i, slug: "scope-generator" },
    ];

    let wikiInvoiceReplaced = false;
    let wikiResumeReplaced = false;
    let wikiContractReplaced = false;
    let wikiProposalReplaced = false;

    // Track anchor nesting so we never inject a link inside an already-authored
    // <a>…</a> (which would produce invalid nested anchors and hijack the href).
    let anchorDepth = 0;

    const processed = segments.map((seg) => {
      if (seg.startsWith("<")) {
        if (/^<a[\s>]/i.test(seg)) anchorDepth++;
        else if (/^<\/a>/i.test(seg)) anchorDepth = Math.max(0, anchorDepth - 1);
        return seg;
      }

      // Skip text that lives inside an existing link.
      if (anchorDepth > 0) return seg;

      let text = seg;

      // 1. Internal Links
      if (!invoiceTemplatesReplaced && text.toLowerCase().includes("invoice templates")) {
        text = text.replace(/invoice templates/i, `<a href="/${locale}/templates/invoices" class="text-blue-600 dark:text-blue-400 hover:underline font-semibold">invoice templates</a>`);
        invoiceTemplatesReplaced = true;
      }
      if (!resumeTemplatesReplaced && text.toLowerCase().includes("resume templates")) {
        text = text.replace(/resume templates/i, `<a href="/${locale}/templates/resumes" class="text-blue-600 dark:text-blue-400 hover:underline font-semibold">resume templates</a>`);
        resumeTemplatesReplaced = true;
      }
      if (!contractTemplatesReplaced && text.toLowerCase().includes("contract templates")) {
        text = text.replace(/contract templates/i, `<a href="/${locale}/templates/contracts" class="text-blue-600 dark:text-blue-400 hover:underline font-semibold">contract templates</a>`);
        contractTemplatesReplaced = true;
      }
      if (!proposalTemplatesReplaced && text.toLowerCase().includes("proposal templates")) {
        text = text.replace(/proposal templates/i, `<a href="/${locale}/templates/proposals" class="text-blue-600 dark:text-blue-400 hover:underline font-semibold">proposal templates</a>`);
        proposalTemplatesReplaced = true;
      }
      if (!letterTemplatesReplaced && text.toLowerCase().includes("cover letter templates")) {
        text = text.replace(/cover letter templates/i, `<a href="/${locale}/templates/letters" class="text-blue-600 dark:text-blue-400 hover:underline font-semibold">cover letter templates</a>`);
        letterTemplatesReplaced = true;
      }
      if (!editorReplaced && text.toLowerCase().includes("document editor")) {
        text = text.replace(/document editor/i, `<a href="/${locale}/templates" class="text-blue-600 dark:text-blue-400 hover:underline font-semibold">document editor</a>`);
        editorReplaced = true;
      }

      // 1b. Tool cross-links — funnel readers to the free tool the article names.
      for (const rule of TOOL_RULES) {
        if (toolLinked.has(rule.slug)) continue;
        if (rule.re.test(text)) {
          text = text.replace(rule.re, (m) => `<a href="/${locale}/tools/${rule.slug}" class="text-blue-600 dark:text-blue-400 hover:underline font-semibold">${m}</a>`);
          toolLinked.add(rule.slug);
        }
      }

      // 2. External Links (Authority links)
      if (!wikiInvoiceReplaced && text.toLowerCase().includes("billing document")) {
        text = text.replace(/billing document/i, `<a href="https://en.wikipedia.org/wiki/Invoice" target="_blank" rel="noopener noreferrer" class="text-blue-600 dark:text-blue-400 hover:underline font-medium">billing document</a>`);
        wikiInvoiceReplaced = true;
      }
      if (!wikiResumeReplaced && text.toLowerCase().includes("curriculum vitae")) {
        text = text.replace(/curriculum vitae/i, `<a href="https://en.wikipedia.org/wiki/Resume" target="_blank" rel="noopener noreferrer" class="text-blue-600 dark:text-blue-400 hover:underline font-medium">curriculum vitae</a>`);
        wikiResumeReplaced = true;
      }
      if (!wikiContractReplaced && text.toLowerCase().includes("legal record")) {
        text = text.replace(/legal record/i, `<a href="https://en.wikipedia.org/wiki/Contract" target="_blank" rel="noopener noreferrer" class="text-blue-600 dark:text-blue-400 hover:underline font-medium">legal record</a>`);
        wikiContractReplaced = true;
      }
      if (!wikiProposalReplaced && text.toLowerCase().includes("business proposal")) {
        text = text.replace(/business proposal/i, `<a href="https://en.wikipedia.org/wiki/Proposal_(business)" target="_blank" rel="noopener noreferrer" class="text-blue-600 dark:text-blue-400 hover:underline font-medium">business proposal</a>`);
        wikiProposalReplaced = true;
      }
      // (Removed the generic Schema.org / W3C "authority" links: developer
      // standards are off-topic for business-document articles and the
      // formulaic repetition read as link stuffing. Only topically-relevant
      // Wikipedia links above remain.)

      return text;
    });

    let result = processed.join("");

    // Consider both auto-injected links AND links already authored in the content,
    // so posts that ship their own internal/external links don't get duplicate fallbacks.
    const hasInternalLink =
      invoiceTemplatesReplaced || resumeTemplatesReplaced || contractTemplatesReplaced ||
      proposalTemplatesReplaced || letterTemplatesReplaced || editorReplaced ||
      /href="\/[^"]/.test(result);

    // Only a single, genuinely-useful internal fallback remains. The former
    // external "W3C standards" fallback was off-topic filler and was removed.
    if (!hasInternalLink) {
      result += `<p class="mt-6 text-sm text-zinc-500 border-t border-zinc-100 dark:border-zinc-800/50 pt-4">For more ready-to-use layouts, check out our collection of free <a href="/${locale}/templates" class="text-blue-600 dark:text-blue-400 hover:underline font-semibold">document templates</a> to speed up your paperwork.</p>`;
    }

    return result;
  }
}

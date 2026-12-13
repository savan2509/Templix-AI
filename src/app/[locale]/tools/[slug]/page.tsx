import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SEOEngine } from "@/services/seo";
import InfoPageShell, { Section } from "@/components/InfoPageShell";
import ToolWidget from "@/components/tools/ToolWidget";
import AiToolWidget from "@/components/tools/AiToolWidget";
import Schema from "@/components/seo/Schema";
import SocialShare from "@/components/SocialShare";
import { buildFaqSchema } from "@/lib/blog-seo";
import { ALL_TOOLS, getTool } from "@/data/tools";
import { getAiTool } from "@/data/ai-tools";
import { getLocalizedTool } from "@/lib/i18n/content";

// Answer-Engine Optimization: give every tool page a short, honest FAQ so AI
// search (Google AI Overview, ChatGPT, Perplexity, etc.) and Google's Q&A rich
// result can directly answer "what is it / is it free / is it private / how".
function buildToolFaqs(
  tool: { title: string; description: string; slug: string },
  isAi: boolean,
  howTo: string,
): { question: string; answer: string }[] {
  const isGst = tool.slug === "gst-calculator";
  const whatIs = isGst
    ? `The GST & Tax Calculator is an instant financial utility that computes Goods and Services Tax (GST), Value Added Tax (VAT), and general sales taxes. It allows business owners, freelancers, and accounting teams to easily add tax to net amounts or extract tax from gross amounts.`
    : `The ${tool.title} is a specialized document tool from Templix AI designed for fast, accurate calculation and formatting. It helps you generate precise business figures and structured outputs online instantly.`;

  const howToAnswer = isGst
    ? `1. Enter your starting amount in the value field.\n2. Enter or select your applicable tax rate percentage.\n3. Select "Add tax" (Exclusive) to add GST to a net price, or "Remove tax" (Inclusive) to calculate tax included in a gross total.\n4. View the net amount, calculated tax, and final gross total updated live.`
    : isAi
    ? `Enter your details in the field above and generate a draft in seconds. Your input is sent securely to the AI model to produce the result — it isn't stored or used for training.`
    : howTo;

  return [
    { question: `What is the ${tool.title}?`, answer: whatIs },
    {
      question: `Is the ${tool.title} free to use?`,
      answer: `Yes. The ${tool.title} is completely free with no sign-up, no watermarks, and zero usage limits.`,
    },
    {
      question: "Is my data private?",
      answer: isAi
        ? "Your input is sent securely to generate the result and is not stored or used to train AI models."
        : "Your calculation inputs and document text stay in your browser and are never uploaded to a server. We use privacy-friendly anonymous analytics to improve our tools.",
    },
    { question: `How do I use the ${tool.title}?`, answer: howToAnswer },
  ];
}
import { getDictionary } from "@/lib/i18n";
import { siteConfig } from "@/config/site";
import { fitSeoTitle, fitSeoDescription } from "@/lib/seo/fit-metadata";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams(): Promise<{ locale: string; slug: string }[]> {
  return ALL_TOOLS.map((tool) => ({ locale: "en", slug: tool.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const base = getTool(slug);
  if (!base) notFound();
  const tool = getLocalizedTool(base, locale);
  return SEOEngine.generateMetadata({
    title: fitSeoTitle(base.metaTitle || tool.title, 52),
    metaTitle: base.metaTitle ? fitSeoTitle(base.metaTitle, 52) : undefined,
    description: fitSeoDescription(tool.description, 158),
    slug: `/tools/${tool.slug}`,
    locale,
  }) as Metadata;
}

export default async function ToolPage({ params }: PageProps) {
  const { locale, slug } = await params;
  const t = getDictionary(locale).tools;
  const c = getDictionary(locale).common;
  const base = getTool(slug);
  if (!base) notFound();
  const tool = getLocalizedTool(base, locale);
  const aiTool = getAiTool(slug);

  // Related: deterministically rotate across same-category peers, then fill from remaining tools.
  const sameCatTools = ALL_TOOLS.filter((tl) => tl.slug !== tool.slug && tl.category === tool.category);
  const otherCatTools = ALL_TOOLS.filter((tl) => tl.slug !== tool.slug && tl.category !== tool.category);
  const toolPool = sameCatTools.length >= 4 ? sameCatTools : [...sameCatTools, ...otherCatTools];
  const toolHash = tool.slug.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const toolOffset = toolPool.length > 0 ? toolHash % toolPool.length : 0;
  const related = Array.from(
    { length: Math.min(4, toolPool.length) },
    (_, idx) => toolPool[(toolOffset + idx) % toolPool.length]
  );

  const toolUrl = `${siteConfig.url}/${locale}/tools/${tool.slug}`;
  // Map our internal category to a schema.org applicationCategory so each tool's
  // SoftwareApplication is classified specifically (not a generic default).
  const APP_CATEGORY: Record<string, string> = {
    ai: "BusinessApplication",
    pdf: "UtilitiesApplication",
    resume: "BusinessApplication",
    invoice: "FinanceApplication",
    proposal: "BusinessApplication",
    contract: "BusinessApplication",
    letter: "BusinessApplication",
  };
  const softwareSchema = SEOEngine.generateToolSchema({
    name: tool.title,
    description: tool.description,
    url: toolUrl,
    category: APP_CATEGORY[tool.category],
  });
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/${locale}` },
      { "@type": "ListItem", position: 2, name: t.toolsCrumb ?? "Tools", item: `${siteConfig.url}/${locale}/tools` },
      { "@type": "ListItem", position: 3, name: tool.title, item: toolUrl },
    ],
  };

  const faqs = buildToolFaqs(tool, !!aiTool, t.howToBody);
  const faqSchema = buildFaqSchema(faqs);

  // Link tools cleanly to both topically-matching guides and customizable templates.
  const internalLinks = SEOEngine.generateInternalLinks(tool.category, tool.slug, locale);
  const guides = internalLinks.relatedBlogs.slice(0, 4);
  const recommendedTemplates = internalLinks.relatedTemplates.slice(0, 4);

  return (
    <InfoPageShell
      locale={locale}
      eyebrow={t.toolEyebrow}
      title={tool.title}
      subtitle={tool.description}
      breadcrumbs={[
        { label: c.homeBreadcrumb, href: `/${locale}` },
        { label: t.toolsCrumb ?? "Tools", href: `/${locale}/tools` },
        { label: tool.title },
      ]}
    >
      <Schema data={[softwareSchema, breadcrumbSchema, faqSchema]} />
      {aiTool ? (
        <AiToolWidget
          slug={aiTool.slug}
          inputLabel={aiTool.inputLabel}
          inputPlaceholder={aiTool.inputPlaceholder}
          outputLabel={aiTool.outputLabel}
          options={aiTool.options}
        />
      ) : (
        <ToolWidget slug={tool.slug} />
      )}

      <Section heading={t.howToHeading}>
        <p>
          {/* howToBody says "nothing is sent to a server", true only for the
              client-side tools. AI tools call a model, so use the accurate copy. */}
          {aiTool
            ? "Enter your details in the field above and generate a draft in seconds. Your input is sent securely to the AI model to produce the result — it isn't stored or used for training. Edit the output as much as you like, free and without an account."
            : t.howToBody}
        </p>
      </Section>

      <Section heading="Frequently Asked Questions">
        <div className="space-y-4">
          {faqs.map((f) => (
            <div key={f.question}>
              <h3 className="font-semibold text-zinc-900 dark:text-white">{f.question}</h3>
              <p className="mt-1 text-zinc-600 dark:text-zinc-400 leading-relaxed">{f.answer}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section heading={t.relatedHeading}>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {related.map((tl) => (
            <li key={tl.slug}>
              <Link href={`/${locale}/tools/${tl.slug}`} className="text-blue-600 dark:text-blue-400 hover:underline font-semibold">
                {getLocalizedTool(tl, locale).title}
              </Link>
            </li>
          ))}
        </ul>
        <p className="pt-2">
          {t.orCreatePre}
          <Link href={`/${locale}/templates`} className="text-blue-600 dark:text-blue-400 hover:underline font-semibold">{t.orCreateLink}</Link>
          {t.orCreatePost}
        </p>
      </Section>

      {guides.length > 0 && (
        <Section heading="Related guides">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {guides.map((g) => (
              <li key={g.href}>
                <Link href={g.href} className="text-blue-600 dark:text-blue-400 hover:underline font-semibold">
                  {g.title}
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {recommendedTemplates.length > 0 && (
        <Section heading="Matching Templates">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {recommendedTemplates.map((tpl) => (
              <li key={tpl.href}>
                <Link href={tpl.href} className="text-blue-600 dark:text-blue-400 hover:underline font-semibold">
                  {tpl.title}
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section heading="Share this tool">
        <SocialShare
          title={`${tool.title} — Free Online Tool | Templix AI`}
          url={toolUrl}
          slug={tool.slug}
        />
      </Section>
    </InfoPageShell>
  );
}

// Per-template expert insight sections, merged from the per-batch files. Rendered
// on the template detail page so each page carries genuinely-unique, useful copy
// (US + India specifics where relevant) instead of only the category-shared
// framing — directly addressing the "pages look near-duplicate, so most don't get
// indexed" problem from the keyword-map plan.
import type { TemplateInsight } from "./template-insights-types";
import { insights1 } from "./insights-1";
import { insights2 } from "./insights-2";
import { insights3 } from "./insights-3";
import { insights4 } from "./insights-4";
import { insights5 } from "./insights-5";
import { insights6 } from "./insights-6";
import { insights7 } from "./insights-7";
import { insights8 } from "./insights-8";
import { insights9 } from "./insights-9";
import { insights10 } from "./insights-10";
import { insights11 } from "./insights-11";
import { insights12 } from "./insights-12";
import { insights13 } from "./insights-13";
import { insights14 } from "./insights-14";
import { insights15 } from "./insights-15";
import { insights16 } from "./insights-16";
import { insights17 } from "./insights-17";
import { insights18 } from "./insights-18";
import { insights19 } from "./insights-19";
import { insights20 } from "./insights-20";
import { insights21 } from "./insights-21";

export type { TemplateInsight };

const TEMPLATE_INSIGHTS: Record<string, TemplateInsight> = {
  ...insights1,
  ...insights2,
  ...insights3,
  ...insights4,
  ...insights5,
  ...insights6,
  ...insights7,
  ...insights8,
  ...insights9,
  ...insights10,
  ...insights11,
  ...insights12,
  ...insights13,
  ...insights14,
  ...insights15,
  ...insights16,
  ...insights17,
  ...insights18,
  ...insights19,
  ...insights20,
  ...insights21,
};

/** Unique expert section for a template slug (undefined when none is written). */
export function getTemplateInsight(slug: string | null | undefined): TemplateInsight | undefined {
  return slug ? TEMPLATE_INSIGHTS[slug] : undefined;
}

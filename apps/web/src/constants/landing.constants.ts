import type { FaqItem, LandingPoint } from "@/interfaces/landing.interface";

/** The public repository's README, linked as "Documentation" from the landing page. */
export const DOCUMENTATION_URL =
  "https://github.com/atorkayesh/DEMATELab#readme";

/**
 * The landing page's sections, in page order: anchor ids (targets of the top bar's links) and labels
 * (the top bar's link text and each section's eyebrow). The top bar's `HEADER_NAV` is built from
 * this; this file must not import `layout.constants.ts`, or the two would import each other.
 */
export const LANDING_SECTIONS = {
  WHY: { id: "why-it-matters", label: "Why it matters" },
  HOW: { id: "how-it-works", label: "How it works" },
  FAQ: { id: "faq", label: "FAQ" },
} as const;

export const LANDING_META = {
  DESCRIPTION:
    "Turn expert judgments into clear cause-and-effect relationships with classical, fuzzy, grey and fuzzy Z-DEMATEL.",
} as const;

export const HERO_TEXT = {
  EYEBROW: "Causal analysis · Research software",
  TITLE_LINES: ["See what", "drives change."],
  BODY: "Turn expert judgments into clear cause-and-effect relationships, with transparent methods and interpretable results.",
  EXPLORE: "Explore the method",
  META: ["Four analysis methods", "Multi-expert assessment"],
} as const;

export const METHOD_STRIP_TEXT = {
  METHODS: ["DEMATEL", "Fuzzy", "Grey", "Fuzzy Z"],
  TAGLINE: "Research-grade causal analysis",
} as const;

export const WHY_TEXT = {
  TITLE: "Complex problems have many moving parts.",
  BODY: "When factors influence each other, it is hard to tell which ones drive a system and which ones follow. DEMATEL turns expert judgments into a map of those influences, so you can see which factors drive the others.",
} as const;

export const WHY_POINTS: readonly LandingPoint[] = [
  {
    title: "Find the drivers",
    body: "Split your factors into a cause group, the driving factors, and an effect group, the dependent factors, and see how strongly each one influences the others.",
  },
  {
    title: "Combine several experts",
    body: "Collect one judgment matrix from each of up to 50 experts and give each expert a weight. Weights start as equal shares and must add up to 1.",
  },
  {
    title: "Handle uncertainty",
    body: "Use fuzzy or grey DEMATEL when judgments are vague, or fuzzy Z-DEMATEL to record how reliable each judgment is.",
  },
];

export const HOW_TEXT = {
  TITLE: "From judgments to influence in four steps.",
  BODY: "DEMATELab asks one question at a time and shows the direct, normalized and total relation matrices behind the results, so you can check how each conclusion was reached.",
} as const;

export const HOW_STEPS: readonly LandingPoint[] = [
  {
    title: "Set up the analysis",
    body: "Pick a method (classical, fuzzy, grey or fuzzy Z-DEMATEL) and a threshold method (average, a quartile, the median or MMDE), then name 2 to 100 factors and your experts.",
  },
  {
    title: "Enter expert judgments",
    body: "Rate how strongly each factor influences every other one, from No influence upwards. Pick the terms in the matrix, or import them from Excel (not available for fuzzy Z-DEMATEL).",
  },
  {
    title: "Run the analysis",
    body: "DEMATELab computes the total relation matrix, each factor's prominence (R\u00a0+\u00a0C) and relation (R\u00a0−\u00a0C), the threshold, and the cause and effect groups.",
  },
  {
    title: "Read and share the results",
    body: "Explore the summary, scores, causal diagram and heatmaps. Export the matrices, scores and groups to Excel, the summary and charts as PNG, and optionally ask an AI model for a written explanation.",
  },
];

export const FAQ_TEXT = {
  TITLE: "Questions you may have.",
} as const;

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: "What is DEMATEL?",
    answer:
      "DEMATEL (Decision-Making Trial and Evaluation Laboratory) structures the cause-and-effect relationships between factors from expert judgments of how strongly each factor influences the others.",
  },
  {
    question: "Which method should I choose?",
    answer:
      "Classical DEMATEL turns each judgment into a single score. Fuzzy DEMATEL uses a triangular fuzzy number and grey DEMATEL an interval, which suits vague assessments. Fuzzy Z-DEMATEL also asks how reliable each judgment is.",
  },
  {
    question: "Can I import my data?",
    answer:
      "Yes, for classical, fuzzy and grey DEMATEL: one .xlsx file per expert (its first sheet is read), or one workbook with exactly one sheet per expert. Each sheet holds the matrix of terms, from No influence to Extreme influence, optionally with factor names in the first row and column.",
  },
  {
    question: "Is my project saved?",
    answer:
      "No. Your answers stay in this browser tab while you work, and the server computes each result from your request without saving your project. A reload starts a new analysis, so export your results to keep them.",
  },
  {
    question: "What does the AI explanation send?",
    answer:
      "Only when you ask for it. DEMATELab's server then sends your factor names and results (method, threshold, prominence, relation, and the cause and effect groups) to the provider you choose. Your expert names and judgments are not sent to the provider.",
  },
  {
    question: "What happens to my API key?",
    answer:
      "You use your own provider key. It is sent with that one request, used for the provider call, and never stored. No account is needed to use DEMATELab.",
  },
];

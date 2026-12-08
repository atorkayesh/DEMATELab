import { ArrowUpRightIcon } from "lucide-react";
import { PreviewCausalDiagram } from "@/components/page-specific/landing/PreviewCausalDiagram";
import { PreviewMatrix } from "@/components/page-specific/landing/PreviewMatrix";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DOCUMENTATION_URL } from "@/constants/landing.constants";
import { PREVIEW_TEXT } from "@/constants/landing-preview.constants";
import { APP_NAME } from "@/constants/layout.constants";

const TRIGGER_CLASS =
  "h-8 flex-none rounded-md border-border bg-card px-3 text-xs font-semibold max-sm:px-2.5 data-active:border-primary data-active:bg-primary data-active:text-primary-foreground data-active:hover:text-primary-foreground";

/**
 * The hero's illustrative preview: a sample causal diagram and its total relation matrix, in two tabs.
 * Below `sm` the "Illustrative preview" badge is hidden (the footnote still says so) and the tabs wrap;
 * the matrix tab may grow past the diagram's height when its caption wraps.
 */
export function PreviewCard() {
  return (
    <Card className="w-full gap-0 py-0 shadow-xl shadow-primary/5">
      <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-4 sm:px-6">
        <span className="flex items-center gap-2 text-sm font-bold tracking-[-0.02em]">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-primary"
          />
          {APP_NAME}
        </span>
        <span className="hidden text-[0.65rem] font-semibold tracking-[0.16em] whitespace-nowrap text-muted-foreground uppercase sm:inline">
          {PREVIEW_TEXT.BADGE}
        </span>
      </div>
      <div className="flex flex-col gap-5 px-4 pt-6 pb-4 sm:px-6">
        <div className="flex flex-col gap-1.5">
          <p className="text-[0.65rem] font-bold tracking-[0.16em] text-muted-foreground uppercase">
            {PREVIEW_TEXT.KICKER}
          </p>
          <p className="text-xl font-extrabold tracking-[-0.03em] sm:text-2xl">
            {PREVIEW_TEXT.TITLE}
          </p>
          <p className="text-xs text-muted-foreground">
            {PREVIEW_TEXT.SUBTITLE}
          </p>
        </div>
        <Tabs defaultValue="diagram" className="gap-4">
          <TabsList className="h-auto max-w-full flex-wrap justify-start gap-2 bg-transparent p-0 group-data-horizontal/tabs:h-auto">
            <TabsTrigger value="diagram" className={TRIGGER_CLASS}>
              {PREVIEW_TEXT.TAB_DIAGRAM}
            </TabsTrigger>
            <TabsTrigger value="matrix" className={TRIGGER_CLASS}>
              {PREVIEW_TEXT.TAB_MATRIX}
            </TabsTrigger>
          </TabsList>
          <TabsContent value="diagram" className="h-64 flex-none">
            <PreviewCausalDiagram />
          </TabsContent>
          <TabsContent value="matrix" className="min-h-64 flex-none">
            <PreviewMatrix />
          </TabsContent>
        </Tabs>
      </div>
      <div className="mx-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-border py-4 text-[0.7rem] sm:mx-6">
        <span className="text-muted-foreground">{PREVIEW_TEXT.FOOTNOTE}</span>
        <a
          href={DOCUMENTATION_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold underline underline-offset-4 hover:text-primary/80"
        >
          {PREVIEW_TEXT.DOCS}{" "}
          <span className="sr-only">{PREVIEW_TEXT.NEW_TAB}</span>
          <ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
        </a>
      </div>
    </Card>
  );
}

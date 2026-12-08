import { Link } from "@tanstack/react-router";
import { ArrowRightIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { HEADER_TEXT } from "@/constants/layout.constants";
import { cn } from "@/lib/utils";

/**
 * The primary "Open DEMATELab →" link to the analysis at `/lab` (top bar and landing hero). `compact`
 * hides the arrow below 360px, where the top bar has no room for it.
 */
export function OpenLabButton({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <Link to="/lab" className={cn(buttonVariants(), className)}>
      {HEADER_TEXT.OPEN_LAB}
      <ArrowRightIcon
        data-icon="inline-end"
        aria-hidden="true"
        className={cn(compact && "max-[359px]:hidden")}
      />
    </Link>
  );
}

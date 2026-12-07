import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors font-mono-metric",
  {
    variants: {
      variant: {
        default: "bg-[#FF441A]/15 text-[#FF441A] border border-[#FF441A]/35",
        solid: "bg-[#FF441A] text-white",
        glass:
          "bg-white/[0.06] backdrop-blur-2xl border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] text-white/90",
        muted: "bg-white/[0.05] text-[#B8AEA8] border border-white/10",
      },
    },
    defaultVariants: {
      variant: "glass",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div className="relative">
        <select
          ref={ref}
          className={cn(
            "flex h-11 w-full appearance-none rounded-xl bg-[#160E0B]/90 border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] px-4 pr-10 py-2 text-sm text-white focus:outline-none focus:border-[#FF441A] focus:ring-1 focus:ring-[#FF441A]/50 transition-colors cursor-pointer",
            className
          )}
          {...props}
        >
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B8AEA8]" />
      </div>
    );
  }
);
Select.displayName = "Select";

export { Select };

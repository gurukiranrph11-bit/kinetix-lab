import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-11 w-full rounded-xl bg-[#160E0B]/80 border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] px-4 py-2 text-sm text-white placeholder:text-[#B8AEA8]/50 focus:outline-none focus:border-[#FF441A] focus:ring-1 focus:ring-[#FF441A]/50 transition-colors",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };

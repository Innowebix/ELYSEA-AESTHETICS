import * as React from "react";
import { cn } from "@/lib/utils";

export type InputProps =
    React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, type, ...props }, ref) => (
        <input
            type={type}
            ref={ref}
            className={cn(
                "flex h-12 w-full rounded-xl border border-plum/60 bg-porcelain/70 px-4 py-2 text-sm text-plum transition-colors placeholder:text-plum/80 focus-visible:border-copper-text disabled:cursor-not-allowed disabled:opacity-50",
                className
            )}
            {...props}
        />
    )
);
Input.displayName = "Input";

export { Input };
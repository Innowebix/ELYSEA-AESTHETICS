import * as React from "react";
import { cn } from "@/lib/utils";

export type TextareaProps =
    React.TextareaHTMLAttributes<HTMLTextAreaElement>;

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ className, ...props }, ref) => (
        <textarea
            ref={ref}
            className={cn(
                "flex min-h-[88px] w-full rounded-xl border border-plum/60 bg-porcelain/70 px-4 py-3 text-sm text-plum transition-colors placeholder:text-plum/80 focus-visible:border-copper-text disabled:cursor-not-allowed disabled:opacity-50",
                className
            )}
            {...props}
        />
    )
);
Textarea.displayName = "Textarea";

export { Textarea };
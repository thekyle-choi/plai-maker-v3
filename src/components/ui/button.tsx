import React, { memo } from "react";

import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "destructive";
  size?: "default" | "sm" | "icon" | "icon-sm";
}

const Button = memo(
  ({
    className,
    variant = "default",
    size = "default",
    ...props
  }: ButtonProps) => {
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center gap-1.5 rounded-lg border border-transparent font-medium transition-all select-none disabled:opacity-50 disabled:pointer-events-none",
          "focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:border-ring",
          variant === "default" &&
            "bg-primary text-primary-foreground hover:bg-primary/80",
          variant === "outline" &&
            "border-border bg-background text-foreground hover:bg-muted",
          variant === "ghost" &&
            "text-muted-foreground hover:bg-muted hover:text-foreground",
          variant === "destructive" &&
            "bg-destructive/10 text-destructive hover:bg-destructive/20",
          size === "default" && "h-8 px-2.5 text-sm",
          size === "sm" && "h-7 px-2.5 text-[0.8rem] rounded-[min(var(--radius-md),12px)]",
          size === "icon" && "size-8",
          size === "icon-sm" && "size-7",
          className,
        )}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button };

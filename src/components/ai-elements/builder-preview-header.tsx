"use client";

import { cn } from "@/lib/utils";

type BuilderPreviewHeaderProps = {
  mode: "workflow" | "advanced-chat" | "agent-chat" | "coding";
  title?: string | null;
  description?: string | null;
  createdAt?: number | null;
  createdByName?: string | null;
};

const MODE_LABEL_MAP: Record<BuilderPreviewHeaderProps["mode"], string> = {
  workflow: "워크플로우",
  "advanced-chat": "챗플로우",
  "agent-chat": "에이전트",
  coding: "코딩",
};

const MODE_BAR_CLASS_MAP: Record<BuilderPreviewHeaderProps["mode"], string> = {
  workflow: "bg-[oklch(0.65_0.15_250)]",
  "advanced-chat": "bg-[oklch(0.65_0.15_160)]",
  "agent-chat": "bg-[oklch(0.65_0.15_300)]",
  coding: "bg-primary",
};

const MODE_TEXT_CLASS_MAP: Record<BuilderPreviewHeaderProps["mode"], string> = {
  workflow: "text-[oklch(0.65_0.15_250)]",
  "advanced-chat": "text-[oklch(0.65_0.15_160)]",
  "agent-chat": "text-[oklch(0.65_0.15_300)]",
  coding: "text-primary",
};

const formatCreatedAt = (value?: number | null) => {
  if (typeof value !== "number" || Number.isNaN(value) || value <= 0) {
    return "-";
  }

  const milliseconds = value < 10_000_000_000 ? value * 1000 : value;
  const date = new Date(milliseconds);

  if (Number.isNaN(date.getTime())) {
    return "-";
  }

  return date
    .toLocaleDateString("ko-KR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    })
    .replace(/\. /g, "-")
    .replace(".", "");
};

export function BuilderPreviewHeader({
  mode,
  title,
  description,
  createdAt,
  createdByName,
}: BuilderPreviewHeaderProps) {
  return (
    <div className="border-b border-border/80 bg-background px-4 py-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span
            className={cn(
              "mt-0.5 h-10 w-[4px] shrink-0 rounded-full",
              MODE_BAR_CLASS_MAP[mode],
            )}
            aria-hidden
          />
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-foreground">
              {title || MODE_LABEL_MAP[mode]}
            </h3>
            <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs">
              <span
                className={cn("font-medium", MODE_TEXT_CLASS_MAP[mode])}
              >
                {MODE_LABEL_MAP[mode]}
              </span>
              {createdByName && (
                <span className="text-muted-foreground">{createdByName}</span>
              )}
              {createdAt && (
                <span className="text-muted-foreground">
                  {formatCreatedAt(createdAt)}
                </span>
              )}
            </div>
          </div>
        </div>

        {description && (
          <div className="min-w-[260px] max-w-[560px]">
            <p className="line-clamp-2 text-xs leading-5 text-foreground/80">
              {description}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default BuilderPreviewHeader;

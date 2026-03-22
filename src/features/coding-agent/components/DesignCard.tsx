"use client";

import React, { memo } from "react";

import { FileText, Loader2, Palette } from "lucide-react";

import type { DesignGuide } from "../types/coding-agent.type";

// ─── Design Guide Rows ─── //

const GUIDE_LABELS = [
  { key: "color", label: "컬러" },
  { key: "layout", label: "레이아웃" },
  { key: "typography", label: "서체" },
  { key: "components", label: "구성요소" },
] as const;

// ─── DesignCard ─── //

interface DesignCardProps {
  guide?: DesignGuide;
  isLoading?: boolean;
}

const DesignCard = memo(({ guide, isLoading }: DesignCardProps) => (
  <div className="flex max-w-[360px] flex-col gap-2">
    <div className="overflow-hidden rounded-xl border border-border/60 bg-background">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-border/40 bg-muted/20 px-3.5 py-2.5">
        <Palette className="size-3.5 text-primary" />
        <div className="flex flex-1 items-center gap-1.5">
          <FileText className="size-3 text-muted-foreground" />
          <span className="text-xs font-medium text-foreground">design.md</span>
        </div>
        {isLoading && (
          <Loader2 className="size-3.5 animate-spin text-muted-foreground" />
        )}
      </div>

      {/* Content */}
      {guide && (
        <div className="px-3.5 py-3">
          <dl className="flex flex-col gap-2">
            {GUIDE_LABELS.map(({ key, label }) => (
              <div key={key} className="flex gap-3 text-xs">
                <dt className="w-14 shrink-0 font-medium text-muted-foreground">
                  {label}
                </dt>
                <dd className="animate-fade-in text-foreground">
                  {guide[key]}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      {/* Loading skeleton */}
      {isLoading && !guide && (
        <div className="flex flex-col gap-2.5 px-3.5 py-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex gap-3">
              <div className="h-3.5 w-14 shrink-0 rounded bg-muted" />
              <div
                className="h-3.5 rounded bg-muted"
                style={{ width: `${60 + i * 15}%` }}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
));
DesignCard.displayName = "DesignCard";

export default DesignCard;

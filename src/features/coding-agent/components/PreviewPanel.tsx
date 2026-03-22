"use client";

import React, { memo, useState, useCallback, useRef, useEffect } from "react";

import {
  Check,
  ChevronDown,
  Monitor,
  RotateCw,
  Smartphone,
  Tablet,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { GeneratedFile, PreviewTab } from "../types/coding-agent.type";
import CodeEditor from "./CodeEditor";
import GeneratingPreview from "./GeneratingPreview";

// ─── Viewport Options ─── //

const VIEWPORT_OPTIONS = [
  { id: "desktop", label: "PC 화면", icon: Monitor, width: null },
  { id: "tablet", label: "태블릿", icon: Tablet, width: "768px" },
  { id: "mobile", label: "모바일", icon: Smartphone, width: "375px" },
] as const;

// ─── Empty State ─── //

const EmptyPreview = memo(() => (
  <div className="flex h-full flex-col items-center justify-center bg-muted/20">
    <div className="w-full max-w-[520px] overflow-hidden rounded-xl border border-border bg-background shadow-sm">
      <div className="flex h-7 items-center gap-1.5 border-b border-border bg-muted/50 px-2.5">
        <div className="flex gap-1">
          <div className="size-2 rounded-full bg-muted-foreground/20" />
          <div className="size-2 rounded-full bg-muted-foreground/20" />
          <div className="size-2 rounded-full bg-muted-foreground/20" />
        </div>
        <div className="mx-4 flex-1">
          <div className="flex h-3.5 items-center justify-center rounded-sm bg-muted px-2">
            <div className="h-1.5 w-20 rounded bg-muted-foreground/15" />
          </div>
        </div>
      </div>
      <div className="space-y-3 p-5">
        <div className="h-3 w-3/4 rounded bg-muted" />
        <div className="h-3 w-1/2 rounded bg-muted" />
        <div className="mt-4 h-20 rounded-lg bg-muted/60" />
        <div className="flex gap-2.5">
          <div className="h-7 flex-1 rounded bg-muted/40" />
          <div className="h-7 flex-1 rounded bg-muted/40" />
        </div>
        <div className="h-3 w-2/3 rounded bg-muted" />
      </div>
    </div>
    <div className="mt-6 flex flex-col items-center gap-2">
      <Monitor className="size-5 text-muted-foreground/40" />
      <p className="text-sm text-muted-foreground">
        채팅으로 요청하면 여기에 결과가 표시돼요
      </p>
    </div>
  </div>
));
EmptyPreview.displayName = "EmptyPreview";

// ─── PreviewPanel ─── //

interface PreviewPanelProps {
  activeTab: PreviewTab;
  onTabChange: (tab: PreviewTab) => void;
  previewHtml: string;
  files: GeneratedFile[];
  hasContent: boolean;
  isGenerating: boolean;
}

const PreviewPanel = memo(
  ({
    activeTab,
    onTabChange,
    previewHtml,
    files,
    hasContent,
    isGenerating,
  }: PreviewPanelProps) => {
    const [viewport, setViewport] = useState("desktop");
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [versionOpen, setVersionOpen] = useState(false);
    const [currentVersion, setCurrentVersion] = useState(1);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const versionRef = useRef<HTMLDivElement>(null);

    const versions = Array.from({ length: currentVersion }, (_, i) => i + 1).reverse();

    const current = VIEWPORT_OPTIONS.find((o) => o.id === viewport) ?? VIEWPORT_OPTIONS[0];
    const CurrentIcon = current.icon;
    const iframeMaxWidth = current.width ?? undefined;

    const handleSelect = useCallback((id: string) => {
      setViewport(id);
      setDropdownOpen(false);
    }, []);

    // Close dropdowns on outside click
    useEffect(() => {
      if (!dropdownOpen && !versionOpen) return;
      const handler = (e: MouseEvent) => {
        const target = e.target as Node;
        if (dropdownOpen && dropdownRef.current && !dropdownRef.current.contains(target)) {
          setDropdownOpen(false);
        }
        if (versionOpen && versionRef.current && !versionRef.current.contains(target)) {
          setVersionOpen(false);
        }
      };
      document.addEventListener("mousedown", handler);
      return () => document.removeEventListener("mousedown", handler);
    }, [dropdownOpen, versionOpen]);

    return (
      <div className="flex h-full flex-col">
        {/* ── Toolbar ── */}
        <div className="flex h-11 shrink-0 items-center gap-2 border-b border-border bg-background px-3">
          {/* 미리보기 / 코드 탭 */}
          <div className="flex items-center overflow-hidden rounded-lg border border-border">
            <button
              type="button"
              onClick={() => onTabChange("preview")}
              className={cn(
                "h-8 px-3 text-[13px] font-medium transition-colors",
                activeTab === "preview"
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
              )}
            >
              미리보기
            </button>
            <div className="h-5 w-px bg-border" />
            <button
              type="button"
              onClick={() => onTabChange("code")}
              className={cn(
                "h-8 px-3 text-[13px] font-medium transition-colors",
                activeTab === "code"
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
              )}
            >
              코드
            </button>
          </div>

          {/* 뷰포트 선택 (경로 영역 자리) */}
          <div ref={dropdownRef} className="relative">
            <div className="flex h-8 items-center overflow-hidden rounded-lg border border-border">
              {/* 뷰포트 드롭다운 트리거 */}
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="flex shrink-0 items-center gap-1.5 px-3 text-[13px] text-muted-foreground transition-colors hover:text-foreground"
              >
                <CurrentIcon className="size-3.5" />
                <span>{current.label}</span>
                <ChevronDown
                  className={cn(
                    "size-3 transition-transform",
                    dropdownOpen && "rotate-180",
                  )}
                />
              </button>
              <div className="h-5 w-px bg-border" />
              <span className="w-[280px] truncate px-3 text-[13px] text-muted-foreground">
                / home
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="새로고침"
                className="shrink-0 rounded-none border-l border-border"
              >
                <RotateCw className="size-3.5" />
              </Button>
            </div>

            {/* Dropdown */}
            {dropdownOpen && (
              <div className="absolute left-0 top-full z-50 mt-1.5 w-40 overflow-hidden rounded-xl border border-border bg-background py-1 shadow-lg">
                {VIEWPORT_OPTIONS.map((option) => {
                  const Icon = option.icon;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => handleSelect(option.id)}
                      className={cn(
                        "flex w-full items-center gap-2.5 px-3 py-2 text-[13px] transition-colors",
                        option.id === viewport
                          ? "bg-muted font-medium text-foreground"
                          : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                      )}
                    >
                      <Icon className="size-4" />
                      <span>{option.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* 우측 액션 */}
          <div className="ml-auto flex items-center gap-2">
            {/* 버전 선택 */}
            <div ref={versionRef} className="relative">
              <button
                type="button"
                onClick={() => setVersionOpen((prev) => !prev)}
                className="flex h-8 items-center gap-1 rounded-lg border border-border px-3 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground"
              >
                <span>v{currentVersion}</span>
                <ChevronDown
                  className={cn(
                    "size-3 transition-transform",
                    versionOpen && "rotate-180",
                  )}
                />
              </button>

              {versionOpen && (
                <div className="absolute right-0 top-full z-50 mt-1.5 w-32 overflow-hidden rounded-xl border border-border bg-background py-1 shadow-lg">
                  {versions.map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => {
                        setCurrentVersion(v);
                        setVersionOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-center justify-between px-3 py-2 text-[13px] transition-colors",
                        v === currentVersion
                          ? "bg-muted font-medium text-foreground"
                          : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                      )}
                    >
                      <span>v{v}</span>
                      {v === currentVersion && (
                        <Check className="size-3.5 text-primary" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 환경설정 */}
            <button
              type="button"
              className="h-8 rounded-lg border border-border px-3 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground"
            >
              환경설정
            </button>

            {/* 발행하기 */}
            <button
              type="button"
              className="h-8 rounded-lg bg-foreground px-3 text-[13px] font-medium text-background transition-colors hover:bg-foreground/80"
            >
              발행하기
            </button>
          </div>
        </div>

        {/* ── Content ── */}
        <div className="flex flex-1 justify-center overflow-hidden bg-muted/10">
          {isGenerating ? (
            <GeneratingPreview />
          ) : !hasContent ? (
            <EmptyPreview />
          ) : activeTab === "preview" ? (
            <iframe
              srcDoc={previewHtml}
              title="미리보기"
              className="h-full border-none transition-[max-width] duration-300"
              style={{ width: "100%", maxWidth: iframeMaxWidth }}
              sandbox="allow-scripts"
            />
          ) : (
            <div className="size-full">
              <CodeEditor files={files} />
            </div>
          )}
        </div>
      </div>
    );
  },
);
PreviewPanel.displayName = "PreviewPanel";

export default PreviewPanel;

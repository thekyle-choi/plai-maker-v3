"use client";

import React, { memo, useState, useCallback, useRef, useEffect } from "react";

import {
  Bot,
  ChevronDown,
  Eye,
  EyeOff,
  KeyRound,
  Link2,
  MessageSquare,
  MoreHorizontal,
  Plus,
  Trash2,
  Workflow,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

// ─── Types ─── //

type SettingsTab = "apps" | "env";
type AppType = "agent" | "chat-workflow" | "workflow";

interface MisoApp {
  id: string;
  name: string;
  type: AppType;
}

interface LinkedApp {
  id: string;
  appId: string;
  name: string;
  type: AppType;
  description: string;
}

interface EnvVariable {
  id: string;
  key: string;
  value: string;
  visible: boolean;
}

// ─── Constants ─── //

const TABS = [
  { id: "apps" as const, label: "앱 연동 관리", icon: Link2 },
  { id: "env" as const, label: "환경변수", icon: KeyRound },
] as const;

const APP_TYPE_CONFIG: Record<AppType, { label: string; icon: typeof Bot }> = {
  agent: { label: "에이전트", icon: Bot },
  "chat-workflow": { label: "챗워크플로우", icon: MessageSquare },
  workflow: { label: "워크플로우", icon: Workflow },
};

/** Mock: 사용자가 권한을 가진 발행된 앱 목록 */
const AVAILABLE_APPS: MisoApp[] = [
  { id: "app-1", name: "고객 상담 에이전트", type: "agent" },
  { id: "app-2", name: "주문 처리 워크플로우", type: "workflow" },
  { id: "app-3", name: "FAQ 챗봇", type: "chat-workflow" },
  { id: "app-4", name: "리드 수집 에이전트", type: "agent" },
  { id: "app-5", name: "알림 발송 워크플로우", type: "workflow" },
  { id: "app-6", name: "상품 추천 챗봇", type: "chat-workflow" },
];

let idCounter = 0;
function createId(prefix: string): string {
  idCounter += 1;
  return `${prefix}-${Date.now()}-${idCounter}`;
}

// ─── App Type Badge ─── //

const AppTypeBadge = memo(({ type }: { type: AppType }) => {
  const config = APP_TYPE_CONFIG[type];
  const Icon = config.icon;

  return (
    <span className="inline-flex items-center gap-1 rounded-md bg-muted px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground">
      <Icon className="size-3" />
      {config.label}
    </span>
  );
});
AppTypeBadge.displayName = "AppTypeBadge";

// ─── App Integration Tab ─── //

interface LinkedAppCardProps {
  app: LinkedApp;
  onRemove: (id: string) => void;
  onUpdateDescription: (id: string, value: string) => void;
}

const LinkedAppCard = memo(({ app, onRemove, onUpdateDescription }: LinkedAppCardProps) => {
  const config = APP_TYPE_CONFIG[app.type];
  const Icon = config.icon;

  return (
    <div className="group flex flex-col gap-2.5 rounded-xl border border-border/60 bg-background p-3.5">
      <div className="flex items-center gap-2.5">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted">
          <Icon className="size-4 text-muted-foreground" />
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <span className="truncate text-[13px] font-semibold text-foreground">
            {app.name}
          </span>
          <AppTypeBadge type={app.type} />
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="연동 해제"
          onClick={() => onRemove(app.id)}
          className="size-7 shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
        >
          <X className="size-3.5 text-muted-foreground" />
        </Button>
      </div>
      <textarea
        value={app.description}
        onChange={(e) => onUpdateDescription(app.id, e.target.value)}
        rows={2}
        className="resize-none rounded-lg border border-border/60 bg-muted/30 px-3 py-2 text-[12px] leading-relaxed text-foreground outline-none placeholder:text-muted-foreground focus:border-ring"
        placeholder="AI에게 알려줄 내용을 적어주세요 (예: 이 앱은 고객 문의를 분류하는 역할이에요)"
      />
    </div>
  );
});
LinkedAppCard.displayName = "LinkedAppCard";

const AppIntegrationContent = memo(() => {
  const [linkedApps, setLinkedApps] = useState<LinkedApp[]>([
    {
      id: "linked-default",
      appId: "app-1",
      name: "고객 상담 에이전트",
      type: "agent",
      description: "고객 문의를 분류하고 적절한 답변을 생성하는 앱이에요.",
    },
  ]);
  const [addDropdownOpen, setAddDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const addRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const linkedAppIds = new Set(linkedApps.map((a) => a.appId));
  const availableToAdd = AVAILABLE_APPS.filter((a) => !linkedAppIds.has(a.id));
  const filteredApps = searchQuery.trim()
    ? availableToAdd.filter((a) => a.name.includes(searchQuery.trim()))
    : availableToAdd;

  const handleAdd = useCallback((app: MisoApp) => {
    setLinkedApps((prev) => [
      ...prev,
      {
        id: createId("linked"),
        appId: app.id,
        name: app.name,
        type: app.type,
        description: "",
      },
    ]);
    setAddDropdownOpen(false);
    setSearchQuery("");
  }, []);

  const handleRemove = useCallback((id: string) => {
    setLinkedApps((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const handleUpdateDescription = useCallback((id: string, value: string) => {
    setLinkedApps((prev) =>
      prev.map((a) => (a.id === id ? { ...a, description: value } : a)),
    );
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    if (!addDropdownOpen) return;
    // Auto-focus search input when dropdown opens
    requestAnimationFrame(() => searchInputRef.current?.focus());
    const handler = (e: MouseEvent) => {
      if (addRef.current && !addRef.current.contains(e.target as Node)) {
        setAddDropdownOpen(false);
        setSearchQuery("");
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [addDropdownOpen]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h3 className="text-[13px] font-medium text-foreground">
          연동된 앱
        </h3>
        <p className="text-[12px] leading-relaxed text-muted-foreground">
          이 프로젝트에 연결할 미소 앱을 선택하고, AI가 참고할 내용을 적어주세요.
          <br />
          발행된 앱만 추가할 수 있어요.
        </p>
      </div>

      <div className="flex flex-col gap-2.5">
        {linkedApps.map((app) => (
          <LinkedAppCard
            key={app.id}
            app={app}
            onRemove={handleRemove}
            onUpdateDescription={handleUpdateDescription}
          />
        ))}
      </div>

      {/* Add App Button + Dropdown */}
      <div ref={addRef} className="relative">
        <button
          type="button"
          onClick={() => setAddDropdownOpen((prev) => !prev)}
          disabled={availableToAdd.length === 0}
          className={cn(
            "flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-dashed text-[13px] font-medium transition-colors",
            availableToAdd.length === 0
              ? "cursor-not-allowed border-border/40 text-muted-foreground/40"
              : "border-border/80 text-muted-foreground hover:border-border hover:bg-muted/30 hover:text-foreground",
          )}
        >
          <Plus className="size-3.5" />
          앱 추가하기
        </button>

        {addDropdownOpen && availableToAdd.length > 0 && (
          <div className="absolute inset-x-0 top-full z-10 mt-1.5 overflow-hidden rounded-xl border border-border bg-background shadow-lg">
            {/* Search */}
            <div className="border-b border-border px-3 py-2">
              <Input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="앱 이름으로 검색"
                className="h-8 text-[13px]"
              />
            </div>

            {/* Results */}
            <div className="max-h-[200px] overflow-y-auto py-1">
              {filteredApps.length === 0 ? (
                <p className="px-3 py-3 text-center text-[12px] text-muted-foreground">
                  검색 결과가 없어요
                </p>
              ) : (
                filteredApps.map((app) => {
                  const config = APP_TYPE_CONFIG[app.type];
                  const Icon = config.icon;
                  return (
                    <button
                      key={app.id}
                      type="button"
                      onClick={() => handleAdd(app)}
                      className="flex w-full items-center gap-2.5 px-3 py-2 text-[13px] text-foreground transition-colors hover:bg-muted/50"
                    >
                      <Icon className="size-4 shrink-0 text-muted-foreground" />
                      <span className="flex-1 truncate text-left">{app.name}</span>
                      <span className="shrink-0 text-[11px] text-muted-foreground">
                        {config.label}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
});
AppIntegrationContent.displayName = "AppIntegrationContent";

// ─── Environment Variables Tab ─── //

interface EnvRowProps {
  envVar: EnvVariable;
  onToggleVisibility: (id: string) => void;
  onRemove: (id: string) => void;
  onUpdate: (id: string, field: "key" | "value", value: string) => void;
}

const EnvRow = memo(({ envVar, onToggleVisibility, onRemove, onUpdate }: EnvRowProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu on outside click
  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [menuOpen]);

  return (
    <div className="group rounded-xl border border-border/60 bg-background px-4 py-3">
      <div className="flex items-center gap-2">
        <Input
          type="text"
          value={envVar.key}
          onChange={(e) => onUpdate(envVar.id, "key", e.target.value)}
          placeholder="변수 이름"
          className="h-7 min-w-0 flex-1 border-none bg-transparent px-0 text-[13px] font-medium shadow-none focus-visible:ring-0"
        />
        <div ref={menuRef} className="relative shrink-0">
          <button
            type="button"
            aria-label="더보기"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex size-7 items-center justify-center rounded-md text-muted-foreground opacity-0 transition-all hover:bg-muted hover:text-foreground group-hover:opacity-100"
          >
            <MoreHorizontal className="size-4" />
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-full z-10 mt-1 w-24 overflow-hidden rounded-lg border border-border bg-background py-1 shadow-lg">
              <button
                type="button"
                onClick={() => {
                  onRemove(envVar.id);
                  setMenuOpen(false);
                }}
                className="flex w-full items-center gap-2 px-3 py-1.5 text-[13px] text-destructive transition-colors hover:bg-muted"
              >
                <Trash2 className="size-3.5" />
                삭제
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="mt-1 flex items-center gap-2">
        <button
          type="button"
          aria-label={envVar.visible ? "값 숨기기" : "값 보기"}
          onClick={() => onToggleVisibility(envVar.id)}
          className="shrink-0 text-muted-foreground transition-colors hover:text-foreground"
        >
          {envVar.visible ? (
            <Eye className="size-3.5" />
          ) : (
            <EyeOff className="size-3.5" />
          )}
        </button>
        {envVar.visible ? (
          <Input
            type="text"
            value={envVar.value}
            onChange={(e) => onUpdate(envVar.id, "value", e.target.value)}
            placeholder="값을 입력하세요"
            className="h-7 min-w-0 flex-1 border-none bg-transparent px-0 text-[13px] shadow-none focus-visible:ring-0"
          />
        ) : (
          <span className="text-[13px] tracking-widest text-muted-foreground">
            ••••••••••••••••
          </span>
        )}
      </div>
      <span className="mt-1 block text-[11px] text-muted-foreground">모든 환경</span>
    </div>
  );
});
EnvRow.displayName = "EnvRow";

const EnvVariablesContent = memo(() => {
  const [envVars, setEnvVars] = useState<EnvVariable[]>([
    {
      id: "env-default",
      key: "API_KEY",
      value: "sk-example-key-12345",
      visible: false,
    },
  ]);

  const handleAdd = useCallback(() => {
    setEnvVars((prev) => [
      ...prev,
      { id: createId("env"), key: "", value: "", visible: true },
    ]);
  }, []);

  const handleRemove = useCallback((id: string) => {
    setEnvVars((prev) => prev.filter((v) => v.id !== id));
  }, []);

  const handleToggleVisibility = useCallback((id: string) => {
    setEnvVars((prev) =>
      prev.map((v) => (v.id === id ? { ...v, visible: !v.visible } : v)),
    );
  }, []);

  const handleUpdate = useCallback((id: string, field: "key" | "value", value: string) => {
    setEnvVars((prev) =>
      prev.map((v) => (v.id === id ? { ...v, [field]: value } : v)),
    );
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h3 className="text-[13px] font-medium text-foreground">
          환경변수
        </h3>
        <p className="text-[12px] text-muted-foreground">
          외부 서비스 연결에 필요한 키를 안전하게 관리해요.
        </p>
      </div>

      <button
        type="button"
        onClick={handleAdd}
        className="flex h-10 items-center justify-center gap-2 rounded-xl border border-dashed border-border/80 text-[13px] font-medium text-muted-foreground transition-colors hover:border-border hover:bg-muted/30 hover:text-foreground"
      >
        <Plus className="size-3.5" />
        추가하기
      </button>

      <div className="flex flex-col gap-2.5">
        {envVars.map((envVar) => (
          <EnvRow
            key={envVar.id}
            envVar={envVar}
            onToggleVisibility={handleToggleVisibility}
            onRemove={handleRemove}
            onUpdate={handleUpdate}
          />
        ))}
      </div>
    </div>
  );
});
EnvVariablesContent.displayName = "EnvVariablesContent";

// ─── Main Modal ─── //

interface SettingsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SettingsModal = memo(({ open, onOpenChange }: SettingsModalProps) => {
  const [activeTab, setActiveTab] = useState<SettingsTab>("apps");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex h-[560px] max-w-[720px] flex-row gap-0 overflow-hidden rounded-xl p-0 [&>button:last-child]:hidden">
        <DialogTitle className="sr-only">설정</DialogTitle>

        {/* ── Left Sidebar ── */}
        <div className="flex w-[200px] shrink-0 flex-col border-r border-border bg-muted/20 px-3 py-5">
          <span className="mb-3 px-2 text-[13px] font-semibold text-foreground">
            설정
          </span>
          <nav className="flex flex-col gap-0.5">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors",
                    activeTab === tab.id
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                  )}
                >
                  <Icon className="size-4 shrink-0" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* ── Right Content ── */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Header */}
          <div className="flex h-14 shrink-0 items-center justify-between border-b border-border px-6">
            <h2 className="text-[15px] font-semibold text-foreground">
              {TABS.find((t) => t.id === activeTab)?.label}
            </h2>
            <button
              type="button"
              aria-label="닫기"
              onClick={() => onOpenChange(false)}
              className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-6 py-5">
            {activeTab === "apps" ? (
              <AppIntegrationContent />
            ) : (
              <EnvVariablesContent />
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
});
SettingsModal.displayName = "SettingsModal";

export default SettingsModal;

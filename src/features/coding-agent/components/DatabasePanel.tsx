"use client";

import React, { memo, useState } from "react";

import {
  ChevronDown,
  ChevronRight,
  Database,
  Filter,
  Key,
  MoreHorizontal,
  Plus,
  Search,
  SortAsc,
  Table2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// ─── Types ─── //

interface Column {
  name: string;
  type: string;
  isPrimary?: boolean;
}

interface Row {
  [key: string]: string | number | boolean | null;
}

interface TableDef {
  name: string;
  columns: Column[];
  rows: Row[];
}

// ─── Mock Data ─── //

const MOCK_TABLES: TableDef[] = [
  {
    name: "users",
    columns: [
      { name: "id", type: "uuid", isPrimary: true },
      { name: "email", type: "text" },
      { name: "name", type: "text" },
      { name: "avatar_url", type: "text" },
      { name: "created_at", type: "timestamptz" },
    ],
    rows: [
      { id: "a1b2c3d4", email: "kim@example.com", name: "김민수", avatar_url: null, created_at: "2025-01-15 09:30:00" },
      { id: "e5f6g7h8", email: "lee@example.com", name: "이서연", avatar_url: "https://...", created_at: "2025-01-16 14:22:00" },
      { id: "i9j0k1l2", email: "park@example.com", name: "박지훈", avatar_url: null, created_at: "2025-02-01 08:15:00" },
      { id: "m3n4o5p6", email: "choi@example.com", name: "최유진", avatar_url: "https://...", created_at: "2025-02-03 11:45:00" },
      { id: "q7r8s9t0", email: "jung@example.com", name: "정하은", avatar_url: null, created_at: "2025-02-10 16:30:00" },
      { id: "u1v2w3x4", email: "han@example.com", name: "한도현", avatar_url: "https://...", created_at: "2025-03-01 10:00:00" },
      { id: "y5z6a7b8", email: "song@example.com", name: "송예린", avatar_url: null, created_at: "2025-03-05 13:20:00" },
    ],
  },
  {
    name: "projects",
    columns: [
      { name: "id", type: "uuid", isPrimary: true },
      { name: "name", type: "text" },
      { name: "description", type: "text" },
      { name: "owner_id", type: "uuid" },
      { name: "is_public", type: "boolean" },
      { name: "created_at", type: "timestamptz" },
    ],
    rows: [
      { id: "p1a2b3c4", name: "랜딩페이지", description: "회사 소개 랜딩", owner_id: "a1b2c3d4", is_public: true, created_at: "2025-01-20 10:00:00" },
      { id: "p5d6e7f8", name: "대시보드", description: "관리자 대시보드", owner_id: "e5f6g7h8", is_public: false, created_at: "2025-02-05 14:30:00" },
      { id: "p9g0h1i2", name: "설문 폼", description: "고객 만족도 조사", owner_id: "a1b2c3d4", is_public: true, created_at: "2025-02-15 09:00:00" },
      { id: "p3j4k5l6", name: "블로그", description: "기술 블로그", owner_id: "i9j0k1l2", is_public: true, created_at: "2025-03-01 11:20:00" },
    ],
  },
  {
    name: "pages",
    columns: [
      { name: "id", type: "uuid", isPrimary: true },
      { name: "project_id", type: "uuid" },
      { name: "title", type: "text" },
      { name: "slug", type: "text" },
      { name: "published", type: "boolean" },
      { name: "created_at", type: "timestamptz" },
    ],
    rows: [
      { id: "pg1a2b3c", project_id: "p1a2b3c4", title: "메인", slug: "/", published: true, created_at: "2025-01-20 10:30:00" },
      { id: "pg4d5e6f", project_id: "p1a2b3c4", title: "소개", slug: "/about", published: true, created_at: "2025-01-21 09:00:00" },
      { id: "pg7g8h9i", project_id: "p5d6e7f8", title: "개요", slug: "/overview", published: false, created_at: "2025-02-06 15:00:00" },
      { id: "pg0j1k2l", project_id: "p9g0h1i2", title: "설문지", slug: "/survey", published: true, created_at: "2025-02-16 10:00:00" },
      { id: "pg3m4n5o", project_id: "p3j4k5l6", title: "첫 번째 글", slug: "/first-post", published: true, created_at: "2025-03-02 14:00:00" },
    ],
  },
  {
    name: "components",
    columns: [
      { name: "id", type: "uuid", isPrimary: true },
      { name: "page_id", type: "uuid" },
      { name: "type", type: "text" },
      { name: "props", type: "jsonb" },
      { name: "order_index", type: "int4" },
    ],
    rows: [
      { id: "c1a2b3c4", page_id: "pg1a2b3c", type: "hero", props: "{...}", order_index: 0 },
      { id: "c5d6e7f8", page_id: "pg1a2b3c", type: "features", props: "{...}", order_index: 1 },
      { id: "c9g0h1i2", page_id: "pg1a2b3c", type: "cta", props: "{...}", order_index: 2 },
      { id: "c3j4k5l6", page_id: "pg4d5e6f", type: "text", props: "{...}", order_index: 0 },
      { id: "c7m8n9o0", page_id: "pg7g8h9i", type: "chart", props: "{...}", order_index: 0 },
    ],
  },
];

// ─── Table List Item ─── //

const TableListItem = memo(
  ({
    table,
    isActive,
    onClick,
  }: {
    table: TableDef;
    isActive: boolean;
    onClick: () => void;
  }) => (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-[13px] transition-colors",
        isActive
          ? "bg-primary/10 font-medium text-primary"
          : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
      )}
    >
      <Table2 className="size-4 shrink-0" />
      <span className="flex-1 truncate">{table.name}</span>
      <span className="text-[11px] text-muted-foreground/60">
        {table.rows.length}
      </span>
    </button>
  ),
);
TableListItem.displayName = "TableListItem";

// ─── Cell Value ─── //

function formatCellValue(value: string | number | boolean | null): string {
  if (value === null) return "NULL";
  if (typeof value === "boolean") return value ? "true" : "false";
  return String(value);
}

// ─── Main DatabasePanel ─── //

const DatabasePanel = memo(() => {
  const [activeTable, setActiveTable] = useState(MOCK_TABLES[0].name);
  const [schemaOpen, setSchemaOpen] = useState(true);

  const currentTable = MOCK_TABLES.find((t) => t.name === activeTable) ?? MOCK_TABLES[0];

  return (
    <div className="flex h-full">
      {/* ── Sidebar: Table List ── */}
      <div className="flex w-[220px] shrink-0 flex-col border-r border-border bg-background">
        <div className="flex h-9 shrink-0 items-center justify-between border-b border-border px-3">
          <span className="text-[13px] font-semibold text-foreground">
            테이블
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="테이블 추가"
            className="size-6"
          >
            <Plus className="size-3.5" />
          </Button>
        </div>

        <div className="border-b border-border px-3 py-2">
          <div className="flex h-7 items-center gap-1.5 rounded-md border border-border bg-muted/30 px-2">
            <Search className="size-3 text-muted-foreground/50" />
            <input
              type="text"
              placeholder="테이블 검색"
              className="w-full bg-transparent text-[12px] text-foreground outline-none placeholder:text-muted-foreground/40"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2">
          <button
            type="button"
            onClick={() => setSchemaOpen((prev) => !prev)}
            className="mb-1 flex w-full items-center gap-1 px-1 text-[12px] font-medium text-muted-foreground"
          >
            {schemaOpen ? (
              <ChevronDown className="size-3" />
            ) : (
              <ChevronRight className="size-3" />
            )}
            <Database className="size-3" />
            <span>public</span>
            <span className="ml-auto text-[11px] text-muted-foreground/50">
              {MOCK_TABLES.length}
            </span>
          </button>

          {schemaOpen && (
            <div className="mt-0.5 flex flex-col gap-0.5 pl-2">
              {MOCK_TABLES.map((table) => (
                <TableListItem
                  key={table.name}
                  table={table}
                  isActive={table.name === activeTable}
                  onClick={() => setActiveTable(table.name)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Main: Data Grid ── */}
      <div className="flex min-w-0 flex-1 flex-col bg-background">
        {/* Toolbar */}
        <div className="flex h-9 shrink-0 items-center justify-between border-b border-border px-4">
          <div className="flex items-center gap-2">
            <Table2 className="size-4 text-muted-foreground" />
            <span className="text-[13px] font-semibold text-foreground">
              {currentTable.name}
            </span>
            <span className="text-[12px] text-muted-foreground">
              {currentTable.rows.length}개 행
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Button type="button" variant="ghost" size="icon-sm" aria-label="필터" className="size-6">
              <Filter className="size-3.5" />
            </Button>
            <Button type="button" variant="ghost" size="icon-sm" aria-label="정렬" className="size-6">
              <SortAsc className="size-3.5" />
            </Button>
            <Button type="button" variant="ghost" size="icon-sm" aria-label="더보기" className="size-6">
              <MoreHorizontal className="size-3.5" />
            </Button>
          </div>
        </div>

        {/* Data table */}
        <div className="flex-1 overflow-auto">
          <table className="w-full border-collapse">
            {/* Column headers: name + type */}
            <thead className="sticky top-0 z-[1]">
              <tr className="border-b border-border bg-muted/40">
                {/* Row number */}
                <th className="w-10 border-r border-border/50 bg-muted/40 px-2 py-2 text-center text-[11px] font-normal text-muted-foreground/50">
                  #
                </th>
                {currentTable.columns.map((col) => (
                  <th
                    key={col.name}
                    className="min-w-[140px] border-r border-border/50 px-3 py-1.5 text-left"
                  >
                    <div className="flex items-center gap-1.5">
                      {col.isPrimary && (
                        <Key className="size-3 shrink-0 text-[var(--warning)]" />
                      )}
                      <span className="text-[12px] font-semibold text-foreground">
                        {col.name}
                      </span>
                    </div>
                    <span className="text-[10px] font-normal text-muted-foreground/60">
                      {col.type}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>

            {/* Data rows */}
            <tbody>
              {currentTable.rows.map((row, rowIdx) => (
                <tr
                  key={rowIdx}
                  className="border-b border-border/30 transition-colors hover:bg-muted/20"
                >
                  <td className="border-r border-border/50 px-2 py-2 text-center text-[11px] text-muted-foreground/40">
                    {rowIdx + 1}
                  </td>
                  {currentTable.columns.map((col) => {
                    const value = row[col.name] ?? null;
                    const isNull = value === null;
                    return (
                      <td
                        key={col.name}
                        className="border-r border-border/30 px-3 py-2"
                      >
                        <span
                          className={cn(
                            "text-[13px]",
                            isNull
                              ? "italic text-muted-foreground/40"
                              : "text-foreground",
                          )}
                        >
                          {formatCellValue(value)}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))}

              {/* Add row hint */}
              <tr>
                <td
                  colSpan={currentTable.columns.length + 1}
                  className="px-3 py-2"
                >
                  <button
                    type="button"
                    className="flex items-center gap-1.5 text-[12px] text-muted-foreground/50 transition-colors hover:text-muted-foreground"
                  >
                    <Plus className="size-3" />
                    <span>행 추가</span>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
});
DatabasePanel.displayName = "DatabasePanel";

export default DatabasePanel;

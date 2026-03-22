"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import React, { memo, useCallback, useState } from "react";

import { ChevronDown } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { cn } from "@/lib/utils";

// ─── Nav ─── //

interface NavItem {
  label: string;
  href: string;
  matchPrefix: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "PLAI MAKER", href: "/plaimaker", matchPrefix: "/plaimaker" },
  { label: "코딩 에이전트", href: "/coding-agent", matchPrefix: "/coding-agent" },
];

// ─── Mock data ─── //

const MOCK_USER = {
  name: "Kyle",
};

const MOCK_WORKSPACES = [
  { id: "1", name: "미소 기획" },
  { id: "2", name: "개인 워크스페이스" },
];

// ─── User / Workspace area (mockup) ─── //

const HeaderSetting = memo(() => {
  const [workspace, setWorkspace] = useState(MOCK_WORKSPACES[0].id);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleMouseEnter = useCallback(() => setIsDropdownOpen(true), []);
  const handleMouseLeave = useCallback(() => setIsDropdownOpen(false), []);

  return (
    <div className="flex items-center gap-2">
      {/* Workspace Selector */}
      <Select value={workspace} onValueChange={setWorkspace}>
        <SelectTrigger className="h-9 w-[160px] border-border/90 bg-background px-2.5 text-sm text-foreground hover:bg-muted/40">
          <SelectValue placeholder="워크스페이스" />
        </SelectTrigger>
        <SelectContent className="bg-popover text-popover-foreground">
          {MOCK_WORKSPACES.map((ws) => (
            <SelectItem key={ws.id} value={ws.id}>
              {ws.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* User Profile Dropdown */}
      <div onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
        <DropdownMenu open={isDropdownOpen} modal={false}>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex items-center gap-2 rounded-lg px-2 py-1 transition-colors hover:bg-accent"
            >
              <span className="text-sm font-semibold">{MOCK_USER.name}</span>
              <ChevronDown className="size-4 text-muted-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56 z-[1001]" align="end" sideOffset={5}>
            <DropdownMenuItem>내 정보 수정</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">로그아웃</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
});
HeaderSetting.displayName = "HeaderSetting";

// ─── GnbHeader ─── //

interface GnbHeaderProps {
  rightContent?: React.ReactNode;
}

const GnbHeader = memo(({ rightContent }: GnbHeaderProps) => {
  const pathname = usePathname();

  return (
    <header className="flex shrink-0 h-14 bg-background text-foreground border-b border-border z-[49]">
      <div className="flex-1 flex items-center px-10">
        {/* Left: MISO Logo + Nav Items */}
        <div className="flex items-center gap-0">
          <div className="flex items-center w-18 h-5">
            <Link
              href="/plaimaker"
              className="flex items-center w-full h-full cursor-pointer"
            >
              <img
                src="/images/miso-logo.svg"
                alt="MISO"
                className="h-5 w-auto"
              />
            </Link>
          </div>
          <nav className="flex items-center">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname.startsWith(item.matchPrefix);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center justify-center h-14 px-4 text-sm font-medium transition-colors border-b-2",
                    isActive
                      ? "border-primary text-primary font-semibold"
                      : "border-transparent text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right: page-specific content + user/workspace */}
        <div className="ml-auto flex items-center gap-6">
          {rightContent}
          <HeaderSetting />
        </div>
      </div>
    </header>
  );
});
GnbHeader.displayName = "GnbHeader";

export default GnbHeader;

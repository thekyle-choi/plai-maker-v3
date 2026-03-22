"use client";

import React, { memo, useState, useMemo, useCallback } from "react";

import {
  ChevronDown,
  ChevronRight,
  File,
  FileCode2,
  FileJson,
  FileText,
  Folder,
  MoreHorizontal,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { GeneratedFile } from "../types/coding-agent.type";

// ─── Tree Building ─── //

interface TreeNode {
  name: string;
  path: string;
  isFolder: boolean;
  children: TreeNode[];
  file?: GeneratedFile;
}

function buildTree(files: GeneratedFile[]): TreeNode[] {
  const root: TreeNode[] = [];

  for (const file of files) {
    const filePath = file.path || file.name;
    const parts = filePath.split("/");
    let current = root;

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      const isLast = i === parts.length - 1;
      const currentPath = parts.slice(0, i + 1).join("/");

      const existing = current.find((n) => n.name === part);

      if (isLast) {
        if (existing) {
          existing.file = file;
        } else {
          current.push({
            name: part,
            path: currentPath,
            isFolder: false,
            children: [],
            file,
          });
        }
      } else {
        if (existing) {
          current = existing.children;
        } else {
          const folder: TreeNode = {
            name: part,
            path: currentPath,
            isFolder: true,
            children: [],
          };
          current.push(folder);
          current = folder.children;
        }
      }
    }
  }

  return sortTree(root);
}

function sortTree(nodes: TreeNode[]): TreeNode[] {
  return nodes
    .map((n) =>
      n.isFolder ? { ...n, children: sortTree(n.children) } : n,
    )
    .sort((a, b) => {
      if (a.isFolder && !b.isFolder) return -1;
      if (!a.isFolder && b.isFolder) return 1;
      return a.name.localeCompare(b.name);
    });
}

// ─── File Icon ─── //

function getFileIcon(name: string) {
  if (name.endsWith(".tsx") || name.endsWith(".ts")) {
    return <FileCode2 className="size-4 text-primary/70" />;
  }
  if (name.endsWith(".css")) {
    return <FileCode2 className="size-4 text-[var(--success)]/70" />;
  }
  if (name.endsWith(".json")) {
    return <FileJson className="size-4 text-[var(--warning)]/70" />;
  }
  if (name.endsWith(".html")) {
    return <FileText className="size-4 text-destructive/70" />;
  }
  return <File className="size-4 text-muted-foreground" />;
}

// ─── Tree Item ─── //

interface TreeItemProps {
  node: TreeNode;
  depth: number;
  selectedFileId: string;
  expandedFolders: Set<string>;
  onSelectFile: (fileId: string) => void;
  onToggleFolder: (path: string) => void;
}

const TreeItem = memo(
  ({
    node,
    depth,
    selectedFileId,
    expandedFolders,
    onSelectFile,
    onToggleFolder,
  }: TreeItemProps) => {
    const isExpanded = expandedFolders.has(node.path);
    const isSelected = !node.isFolder && node.file?.id === selectedFileId;

    const handleClick = useCallback(() => {
      if (node.isFolder) {
        onToggleFolder(node.path);
      } else if (node.file) {
        onSelectFile(node.file.id);
      }
    }, [node, onSelectFile, onToggleFolder]);

    return (
      <>
        <button
          type="button"
          onClick={handleClick}
          className={cn(
            "flex w-full items-center gap-1.5 py-[5px] pr-3 text-left text-[13px] transition-colors hover:bg-muted/60",
            isSelected && "bg-primary/10 text-primary font-medium",
          )}
          style={{ paddingLeft: `${12 + depth * 16}px` }}
        >
          {node.isFolder ? (
            <>
              {isExpanded ? (
                <ChevronDown className="size-3.5 shrink-0 text-muted-foreground" />
              ) : (
                <ChevronRight className="size-3.5 shrink-0 text-muted-foreground" />
              )}
              <Folder
                className={cn(
                  "size-4 shrink-0",
                  isExpanded
                    ? "text-primary/70"
                    : "text-muted-foreground",
                )}
              />
            </>
          ) : (
            <>
              <span className="w-3.5 shrink-0" />
              {getFileIcon(node.name)}
            </>
          )}
          <span className="truncate">{node.name}</span>
        </button>

        {node.isFolder && isExpanded && (
          <div>
            {node.children.map((child) => (
              <TreeItem
                key={child.path}
                node={child}
                depth={depth + 1}
                selectedFileId={selectedFileId}
                expandedFolders={expandedFolders}
                onSelectFile={onSelectFile}
                onToggleFolder={onToggleFolder}
              />
            ))}
          </div>
        )}
      </>
    );
  },
);
TreeItem.displayName = "TreeItem";

// ─── Code View ─── //

const CodeView = memo(({ file }: { file: GeneratedFile }) => {
  const lines = file.content.split("\n");

  return (
    <div className="flex h-full flex-col">
      {/* File name tab */}
      <div className="flex h-9 shrink-0 items-center border-b border-border bg-muted/30 px-4">
        <span className="text-[13px] font-medium text-foreground">
          {file.name}
        </span>
      </div>

      {/* Code with line numbers */}
      <div className="flex-1 overflow-auto">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, i) => (
              <tr key={i} className="leading-6">
                <td className="w-12 select-none pr-4 text-right align-top text-[13px] text-muted-foreground/50">
                  {i + 1}
                </td>
                <td className="whitespace-pre text-[13px] text-foreground">
                  {line || "\u00A0"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
});
CodeView.displayName = "CodeView";

// ─── Main CodeEditor ─── //

interface CodeEditorProps {
  files: GeneratedFile[];
}

function collectFolderPaths(nodes: TreeNode[]): string[] {
  const paths: string[] = [];
  for (const node of nodes) {
    if (node.isFolder) {
      paths.push(node.path);
      paths.push(...collectFolderPaths(node.children));
    }
  }
  return paths;
}

const CodeEditor = memo(({ files }: CodeEditorProps) => {
  const [activeFileId, setActiveFileId] = useState(files[0]?.id ?? "");

  const tree = useMemo(() => buildTree(files), [files]);

  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(
    () => new Set(collectFolderPaths(tree)),
  );

  const activeFile = files.find((f) => f.id === activeFileId) ?? files[0];

  const handleToggleFolder = useCallback((path: string) => {
    setExpandedFolders((prev) => {
      const next = new Set(prev);
      if (next.has(path)) {
        next.delete(path);
      } else {
        next.add(path);
      }
      return next;
    });
  }, []);

  if (!activeFile) return null;

  return (
    <div className="flex h-full">
      {/* File Tree */}
      <div className="flex w-[240px] shrink-0 flex-col border-r border-border bg-background">
        {/* Header */}
        <div className="flex h-9 shrink-0 items-center justify-between border-b border-border px-3">
          <span className="text-[13px] font-semibold text-foreground">
            Files
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="파일 메뉴"
            className="size-6"
          >
            <MoreHorizontal className="size-3.5" />
          </Button>
        </div>

        {/* Tree */}
        <div className="flex-1 overflow-y-auto py-1">
          {tree.map((node) => (
            <TreeItem
              key={node.path}
              node={node}
              depth={0}
              selectedFileId={activeFileId}
              expandedFolders={expandedFolders}
              onSelectFile={setActiveFileId}
              onToggleFolder={handleToggleFolder}
            />
          ))}
        </div>
      </div>

      {/* Code Viewer */}
      <div className="flex min-w-0 flex-1 flex-col bg-background">
        <CodeView file={activeFile} />
      </div>
    </div>
  );
});
CodeEditor.displayName = "CodeEditor";

export default CodeEditor;

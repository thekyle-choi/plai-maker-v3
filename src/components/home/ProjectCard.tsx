"use client";

import React, { memo, useCallback } from "react";

import { Trash2Icon } from "lucide-react";

import type { Project } from "@/types/flow";

interface ProjectCardProps {
  project: Project;
  onClick: (id: string) => void;
  onDelete: (id: string) => void;
}

function formatDate(iso: string): string {
  const date = new Date(iso);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}.${m}.${d}`;
}

const ProjectCard = memo(({ project, onClick, onDelete }: ProjectCardProps) => {
  const stepCount = project.flowData.sections.reduce(
    (acc, s) => acc + s.steps.length,
    0,
  );

  const handleClick = useCallback(() => {
    onClick(project.id);
  }, [onClick, project.id]);

  const handleDelete = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      onDelete(project.id);
    },
    [onDelete, project.id],
  );

  return (
    <button
      type="button"
      onClick={handleClick}
      className="group flex flex-col rounded-xl border border-border bg-card p-6 text-left shadow-sm transition-all hover:border-primary/30 hover:shadow-md"
    >
      <div className="flex w-full items-start justify-between mb-3">
        <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
          {project.flowData.sections.length}개 섹션
        </span>
        <button
          type="button"
          onClick={handleDelete}
          className="flex size-7 items-center justify-center rounded-lg text-muted-foreground opacity-0 transition-all hover:bg-destructive/10 hover:text-destructive group-hover:opacity-100"
          aria-label="프로젝트 삭제"
        >
          <Trash2Icon className="size-4" />
        </button>
      </div>

      <span className="mb-1 text-sm font-semibold leading-none text-card-foreground">
        {project.name}
      </span>
      <span className="text-sm text-muted-foreground line-clamp-2">
        {project.flowData.description}
      </span>

      <div className="mt-4 flex items-center gap-3 border-t border-border pt-4">
        <span className="text-xs text-muted-foreground">
          {stepCount}개 단계
        </span>
        <span className="text-xs text-muted-foreground">
          {formatDate(project.updatedAt)}
        </span>
      </div>
    </button>
  );
});
ProjectCard.displayName = "ProjectCard";

export default ProjectCard;

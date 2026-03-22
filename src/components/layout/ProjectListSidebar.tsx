"use client";

import React, { memo, useState, useCallback } from "react";

import { MoreHorizontal, PanelLeft, Plus, Trash2 } from "lucide-react";

import type { Project } from "@/types/flow";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

interface ProjectListSidebarProps {
  projects: Project[];
  currentProjectId?: string | null;
  onNavigate: (id: string) => void;
  onDelete: (id: string) => void;
  onNewProject: () => void;
}

const ProjectListSidebar = memo(
  ({
    projects,
    currentProjectId,
    onNavigate,
    onDelete,
    onNewProject,
  }: ProjectListSidebarProps) => {
    const { state, toggleSidebar } = useSidebar();
    const isCollapsed = state === "collapsed";

    const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

    const sortedProjects = [...projects].sort((a, b) => {
      const dateA = new Date(a.updatedAt).getTime();
      const dateB = new Date(b.updatedAt).getTime();
      return dateB - dateA;
    });

    const handleDelete = useCallback(
      (id: string) => {
        onDelete(id);
        setDeleteConfirmId(null);
      },
      [onDelete],
    );

    return (
      <>
        <Sidebar collapsible="icon" className="border-r bg-card px-2">
          <SidebarHeader>
            <SidebarMenu>
              {isCollapsed && (
                <SidebarMenuItem>
                  <SidebarMenuButton
                    onClick={toggleSidebar}
                    tooltip="사이드바 펼치기"
                  >
                    <PanelLeft />
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )}
              <SidebarMenuItem>
                <div className="flex w-full items-center">
                  <SidebarMenuButton
                    onClick={onNewProject}
                    tooltip="새 프로젝트"
                    className="flex-1"
                  >
                    <Plus />
                    <span>새 프로젝트</span>
                  </SidebarMenuButton>
                  {!isCollapsed && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={toggleSidebar}
                      className="size-8 shrink-0"
                      aria-label="사이드바 접기"
                    >
                      <PanelLeft className="size-4" />
                    </Button>
                  )}
                </div>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>

          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>내 프로젝트</SidebarGroupLabel>
              {!isCollapsed && (
                <SidebarGroupContent>
                  <SidebarMenu>
                    {sortedProjects.length === 0 ? (
                      <SidebarMenuItem>
                        <div className="px-2 py-4 text-center text-sm text-muted-foreground">
                          프로젝트가 없어요
                        </div>
                      </SidebarMenuItem>
                    ) : (
                      sortedProjects.map((project) => {
                        const isActive = currentProjectId === project.id;

                        return (
                          <SidebarMenuItem key={project.id}>
                            <SidebarMenuButton
                              onClick={() => onNavigate(project.id)}
                              isActive={isActive}
                              tooltip={project.name}
                            >
                              <span className="truncate">{project.name}</span>
                            </SidebarMenuButton>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setDeleteConfirmId(project.id);
                              }}
                              className="absolute top-1.5 right-1 flex size-6 items-center justify-center rounded-md text-sidebar-foreground opacity-0 transition-opacity hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring group-hover/menu-item:opacity-100 group-data-[collapsible=icon]:hidden"
                              aria-label="삭제"
                            >
                              <MoreHorizontal className="size-4" />
                            </button>
                          </SidebarMenuItem>
                        );
                      })
                    )}
                  </SidebarMenu>
                </SidebarGroupContent>
              )}
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        {/* 삭제 확인 다이얼로그 */}
        <Dialog
          open={!!deleteConfirmId}
          onOpenChange={() => setDeleteConfirmId(null)}
        >
          <DialogContent>
            <DialogHeader>
              <DialogTitle>프로젝트 삭제</DialogTitle>
              <DialogDescription>
                이 프로젝트를 삭제할까요? 삭제하면 되돌릴 수 없어요.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setDeleteConfirmId(null)}
              >
                취소
              </Button>
              <Button
                variant="destructive"
                onClick={() =>
                  deleteConfirmId && handleDelete(deleteConfirmId)
                }
              >
                <Trash2 className="size-4" />
                삭제
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </>
    );
  },
);
ProjectListSidebar.displayName = "ProjectListSidebar";

export default ProjectListSidebar;

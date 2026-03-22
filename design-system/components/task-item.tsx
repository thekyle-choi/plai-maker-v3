"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Check, Circle, ChevronRight } from "lucide-react";

export type TaskStatus = "completed" | "in_progress" | "pending";

export interface TaskItemProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Task status determines the icon and styling
   */
  status: TaskStatus;
  /**
   * Task content/description
   */
  children: React.ReactNode;
}

/**
 * TaskItem component for displaying todo/roadmap items with status indicators
 *
 * Status types:
 * - completed: Shows checkmark in filled circle, muted color with strikethrough
 * - in_progress: Shows right arrow in bordered circle, emphasized
 * - pending: Shows empty circle, muted color
 */
export const TaskItem = React.forwardRef<HTMLDivElement, TaskItemProps>(
  ({ status, children, className, ...props }, ref) => {
    const isCompleted = status === "completed";
    const isInProgress = status === "in_progress";
    const isPending = status === "pending";

    return (
      <div
        ref={ref}
        className={cn(
          "flex items-start gap-3 py-1.5 transition-all",
          className
        )}
        {...props}
      >
        {/* Status Icon */}
        <div className="mt-0.5 flex-shrink-0">
          {isCompleted && (
            <div className="relative flex size-5 items-center justify-center rounded-full border border-gray-600 bg-gray-600 text-white transition-all">
              <Check className="size-3" strokeWidth={3} />
            </div>
          )}

          {isInProgress && (
            <div className="flex size-5 items-center justify-center rounded-full border border-gray-400 bg-transparent text-gray-600 transition-all">
              <Circle className="size-4" strokeWidth={2} />
            </div>
          )}

          {isPending && (
            <div className="flex size-5 items-center justify-center rounded-full border border-gray-400 bg-transparent transition-all" />
          )}
        </div>

        {/* Task Content */}
        <span
          className={cn(
            "flex-1 text-sm leading-relaxed transition-all",
            isCompleted && "text-muted-foreground line-through",
            isInProgress && "font-medium text-foreground",
            isPending && "text-muted-foreground"
          )}
        >
          {children}
        </span>
      </div>
    );
  }
);

TaskItem.displayName = "TaskItem";

export interface TaskListProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Task items to display
   */
  children: React.ReactNode;
}

/**
 * Container for TaskItem components with consistent spacing
 */
export const TaskList = React.forwardRef<HTMLDivElement, TaskListProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("space-y-1", className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

TaskList.displayName = "TaskList";

export interface TaskHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Header icon (optional)
   */
  icon?: React.ReactNode;
  /**
   * Header title
   */
  children: React.ReactNode;
}

/**
 * Header for task lists with optional icon
 */
export const TaskHeader = React.forwardRef<HTMLDivElement, TaskHeaderProps>(
  ({ icon, children, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center gap-2 text-sm font-medium text-muted-foreground",
          className
        )}
        {...props}
      >
        {icon && <span className="flex-shrink-0">{icon}</span>}
        <span>{children}</span>
      </div>
    );
  }
);

TaskHeader.displayName = "TaskHeader";

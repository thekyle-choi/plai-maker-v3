import { create } from "zustand";

import type { Project, FlowData } from "@/types/flow";

import { generateId } from "./utils";

const STORAGE_KEY = "flowsketch-projects";

function loadProjects(): Project[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Project[]) : [];
  } catch {
    return [];
  }
}

function saveProjects(projects: Project[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

interface ProjectStore {
  projects: Project[];
  hydrated: boolean;
  hydrate: () => void;
  createProject: (name: string, flowData: FlowData) => string;
  deleteProject: (id: string) => void;
  getProject: (id: string) => Project | undefined;
  updateProject: (id: string, flowData: FlowData) => void;
}

export const useProjectStore = create<ProjectStore>((set, get) => ({
  projects: [],
  hydrated: false,

  hydrate: () => {
    const projects = loadProjects();
    set({ projects, hydrated: true });
  },

  createProject: (name, flowData) => {
    const id = generateId();
    const now = new Date().toISOString();
    const project: Project = {
      id,
      name,
      createdAt: now,
      updatedAt: now,
      flowData,
    };
    const updated = [...get().projects, project];
    set({ projects: updated });
    saveProjects(updated);
    return id;
  },

  deleteProject: (id) => {
    const updated = get().projects.filter((p) => p.id !== id);
    set({ projects: updated });
    saveProjects(updated);
  },

  getProject: (id) => {
    return get().projects.find((p) => p.id === id);
  },

  updateProject: (id, flowData) => {
    const updated = get().projects.map((p) =>
      p.id === id
        ? { ...p, flowData, updatedAt: new Date().toISOString() }
        : p,
    );
    set({ projects: updated });
    saveProjects(updated);
  },
}));

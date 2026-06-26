// Shared localStorage store for generated diagrams/projects

export type SavedProject = {
  id: string;
  name: string;
  type: string;
  route: string;
  status: "Finalized" | "Draft";
  modified: string;
  createdAt: number;
};

const KEY = "diagrAmix_projects";

export function getProjects(): SavedProject[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveProject(project: Omit<SavedProject, "id" | "createdAt" | "modified">): SavedProject {
  const projects = getProjects();
  const now = Date.now();
  const newProject: SavedProject = {
    ...project,
    id: `proj_${now}_${Math.random().toString(36).slice(2, 7)}`,
    createdAt: now,
    modified: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
  };
  projects.unshift(newProject);
  localStorage.setItem(KEY, JSON.stringify(projects));
  return newProject;
}

export function deleteProject(id: string): void {
  const projects = getProjects().filter((p) => p.id !== id);
  localStorage.setItem(KEY, JSON.stringify(projects));
}

export function updateProjectStatus(id: string, status: "Finalized" | "Draft"): void {
  const projects = getProjects().map((p) =>
    p.id === id
      ? { ...p, status, statusColor: status === "Finalized" ? "#008378" : "#fbbf24" }
      : p
  );
  localStorage.setItem(KEY, JSON.stringify(projects));
}

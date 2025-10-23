// Simple localStorage-based service for projects and tasks
const PROJECTS_KEY = "pm_projects";
const TASKS_KEY = "pm_tasks";

function read(key) {
  const raw = localStorage.getItem(key);
  try {
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    localStorage.removeItem(key);
    return [];
  }
}

function write(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

export function getProjects() {
  return read(PROJECTS_KEY);
}

export function saveProjects(projects) {
  write(PROJECTS_KEY, projects);
}

export function getTasks() {
  return read(TASKS_KEY);
}

export function saveTasks(tasks) {
  write(TASKS_KEY, tasks);
}

export function seedDemo() {
  const projects = [
    { id: "proj-1", name: "Website Redesign", description: "Public site redesign", createdAt: Date.now() },
    { id: "proj-2", name: "Mobile App", description: "MVP for mobile app", createdAt: Date.now() },
  ];
  const tasks = [
    { id: "t1", title: "Design homepage", projectId: "proj-1", assignedTo: "Alice", status: "In Progress", priority: "High", dueDate: "2025-11-15" },
    { id: "t2", title: "Implement auth", projectId: "proj-1", assignedTo: "Bob", status: "To Do", priority: "Medium", dueDate: "2025-11-30" },
    { id: "t3", title: "Plan onboarding", projectId: "proj-2", assignedTo: "Charlie", status: "Done", priority: "Low", dueDate: "2025-10-01" },
  ];
  saveProjects(projects);
  saveTasks(tasks);
  return { projects, tasks };
}

export function clearAll() {
  localStorage.removeItem(PROJECTS_KEY);
  localStorage.removeItem(TASKS_KEY);
}

import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";
import ProjectCard from "../Components/ProjectCard";
import TaskCard from "../Components/TaskCard";
import Sidebar from "../Components/Sidebar";
import Navbar from "../Components/Navbar";
import TaskForm from "../Components/TaskForm";
import ProjectForm from "../Components/ProjectForm";
import { getProjects, getTasks, saveProjects, saveTasks, seedDemo, clearAll } from "../services/storage";

export default function Dashboard() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [projects, setProjects] = useState([]);
    const [tasks, setTasks] = useState([]);

    const [selectedProject, setSelectedProject] = useState(null);
    const [showTaskForm, setShowTaskForm] = useState(false);
    const [showProjectForm, setShowProjectForm] = useState(false);
    const [editingTask, setEditingTask] = useState(null);

    useEffect(() => {
        const stored = localStorage.getItem("loggedInUser");
        try {
            const parsed = stored ? JSON.parse(stored) : null;
            setUser(parsed);
            if (!parsed) {
                navigate("/login", { replace: true });
            }
        } catch (e) {
            localStorage.removeItem("loggedInUser");
            navigate("/login", { replace: true });
        }

        // load saved data
        setProjects(getProjects());
        setTasks(getTasks());
    }, [navigate]);

    // persist when changed
    useEffect(() => saveProjects(projects), [projects]);
    useEffect(() => saveTasks(tasks), [tasks]);

    const handleLogout = () => {
        localStorage.removeItem("loggedInUser");
        navigate("/login", { replace: true });
    };

    const handleSeed = () => {
        const seeded = seedDemo();
        setProjects(seeded.projects);
        setTasks(seeded.tasks);
    };

    const addTask = (task) => {
        const newTask = { ...task, id: "t" + Date.now() };
        setTasks((s) => [...s, newTask]);
    };

    const updateTask = (task) => {
        setTasks((s) => s.map((t) => (t.id === task.id ? task : t)));
    };

    const deleteTask = (id) => setTasks((s) => s.filter((t) => t.id !== id));

    const addProject = (p) => {
        const newP = { ...p, id: "p" + Date.now(), createdAt: Date.now() };
        setProjects((s) => [...s, newP]);
    };

    const projectProgress = (projectId) => {
        const related = tasks.filter((t) => t.projectId === projectId);
        if (related.length === 0) return 0;
        const done = related.filter((r) => r.status === "Done").length;
        return Math.round((done / related.length) * 100);
    };

    const tasksByStatus = useMemo(() => {
        const map = { "To Do": [], "In Progress": [], Done: [] };
        tasks
            .filter((t) => (selectedProject ? t.projectId === selectedProject : true))
            .forEach((t) => map[t.status]?.push(t));
        return map;
    }, [tasks, selectedProject]);

    if (!user) return null;

    return (
        <div className="dashboard-container">
            <Navbar onSignOut={handleLogout} />
            <div className="layout" style={{ display: 'flex' }}>
                <Sidebar projects={projects} onSelectProject={setSelectedProject} selectedId={selectedProject} />
                <main className="main-content">
                    <div className="dashboard-top" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h1 style={{ fontSize: 28, margin: 0 }}>Welcome, {user.name}</h1>
                        </div>
                        <div className="header-actions">
                            <button className="seed" onClick={handleSeed} style={{ marginRight: 8 }}>Seed Demo</button>
                            <button className="clear" onClick={() => { clearAll(); setProjects([]); setTasks([]); }}>Clear Data</button>
                        </div>
                    </div>

                    <section className="content-grid">
                        <div className="left-column">
                            <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <h3 style={{ margin: 0 }}>Tasks</h3>
                                <div>
                                    <button className="quick-add-btn" onClick={() => { setEditingTask(null); setShowTaskForm(true); }}>Quick Add Task</button>
                                    <button className="btn-secondary" style={{ marginLeft: 8 }} onClick={() => setShowProjectForm(true)}>New Project</button>
                                </div>
                            </div>

                            <div className="tasks-columns">
                                {["To Do", "In Progress", "Done"].map((status) => (
                                    <div className="task-column" key={status}>
                                        <h4 className="column-title">{status} ({tasksByStatus[status].length})</h4>
                                        <div className="tasks-list">
                                            {tasksByStatus[status].map((t) => (
                                                <TaskCard
                                                    key={t.id}
                                                    task={t}
                                                    onEdit={(task) => { setEditingTask(task); setShowTaskForm(true); }}
                                                    onDelete={(id) => deleteTask(id)}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>

                        </div>

                        <aside className="projects-panel">
                            <h3>Projects</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 12 }}>
                                {projects.map((p) => (
                                    <ProjectCard key={p.id} project={p} progress={projectProgress(p.id)} onOpen={(id) => setSelectedProject(id)} />
                                ))}
                            </div>
                        </aside>
                    </section>

                    {/* Task Form */}
                    {showTaskForm && (
                        <div className="form-container">
                            <div className="form-panel">
                                <h4 className="form-title">{editingTask ? "Edit Task" : "New Task"}</h4>
                                <TaskForm
                                    projects={projects}
                                    initialData={editingTask}
                                    onCancel={() => { setShowTaskForm(false); setEditingTask(null); }}
                                    onSave={(data) => {
                                        if (editingTask) updateTask({ ...editingTask, ...data });
                                        else addTask(data);
                                        setShowTaskForm(false);
                                        setEditingTask(null);
                                    }}
                                />
                            </div>
                        </div>
                    )}

                    {/* Project Form */}
                    {showProjectForm && (
                        <div className="form-container">
                            <div className="form-panel">
                                <h4 className="form-title">New Project</h4>
                                <ProjectForm
                                    onCancel={() => setShowProjectForm(false)}
                                    onSave={(data) => {
                                        addProject(data);
                                        setShowProjectForm(false);
                                    }}
                                />
                            </div>
                        </div>
                    )}



                </main>
            </div>
        </div>
    );
}

import { useEffect, useState } from "react";
import api from "../lib/api";
import { useAuthStore } from "../store/authStore";

export default function Dashboard() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const logout = useAuthStore((s) => s.logout);

    const loadTasks = async () => {
        const res = await api.get("/tasks");
        setTasks(res.data);
    };

    const createTask = async () => {
        await api.post("/tasks", { title, completed: false, description });
        setTitle("");
        setDescription("");
        loadTasks();
    };

    const deleteTask = async (id) => {
        await api.delete(`/tasks/${id}`);
        loadTasks();
    };

    useEffect(() => {
        loadTasks();
    }, []);

    return (
        <div className="dashboard-container">
            {/* Sidebar */}
            <aside className="sidebar">
                <h1 className="sidebar-title">Dashboard</h1>
                <button className="btn btn-logout" onClick={logout}>Logout</button>
            </aside>

            {/* Main Content */}
            <main className="main-content">
                <header className="header">
                    <h2>Welcome to Your Dashboard</h2>
                </header>

                <div className="task-creator">
                    <input
                        className="input"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="New Task"
                    />
                    <input
                        className="input"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Description"
                    />
                    <button className="btn btn-add" onClick={createTask}>Add</button>
                </div>

                <div className="task-list">
                    {tasks.map((t) => (
                        <div key={t._id} className="task-card">
                            <span>{t.title}</span>
                            <button className="btn btn-delete" onClick={() => deleteTask(t._id)}>Delete</button>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}

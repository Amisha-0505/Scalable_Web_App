import { useState, useRef, useEffect } from "react";
import Profile from "./Profile";
import API from "../api";

export default function Dashboard() {
    const [page, setPage] = useState("dashboard");
    const [user, setUser] = useState(null);
    // const [user, setUser] = useState(null);

const refreshUser = () => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
};

    const taskRef = useRef(null);

    useEffect(() => {
         refreshUser();
    }, []);

    const goToTasks = () => {
        setPage("dashboard");
        setTimeout(() => {
            taskRef.current?.scrollIntoView({ behavior: "smooth" });
        }, 100);
    };

    return (
        <div className="min-h-screen w-full bg-[#0f0f15] text-white flex">

            {/* Sidebar */}
            <aside className="w-64 bg-[#191924] border-r border-[#262636] p-6 hidden md:block">
                <h1 className="text-2xl font-bold tracking-wide mb-10">Menu</h1>

                <nav className="space-y-3">
                    <SidebarItem
                        text="Dashboard"
                        active={page === "dashboard"}
                        onClick={() => setPage("dashboard")}
                    />

                    <SidebarItem text="Tasks" onClick={goToTasks} />

                    <SidebarItem
                        text="Profile"
                        active={page === "profile"}
                        onClick={() => setPage("profile")}
                    />

                    <SidebarItem
                        text="Logout"
                        onClick={() => {
                            localStorage.clear();
                            window.location.href = "/";
                        }}
                    />
                </nav>
            </aside>

            {/* Main Content */}
            <div className="flex-1 p-10 overflow-y-auto">
                {page === "dashboard" && (
                    <DashboardContent taskRef={taskRef} user={user} />
                )}

                {page === "profile" && <Profile refreshUser={refreshUser} user={user}/>}

            </div>
        </div>
    );
}

/* ---------------------------------
   Dashboard Component
-----------------------------------*/
function DashboardContent({ taskRef, user }) {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const [deadline, setDeadline] = useState("");
    const [priority, setPriority] = useState("");
    const [description, setDescription] = useState("");
    // Edit Task States
    const [editTask, setEditTask] = useState(null);
    const [editTitle, setEditTitle] = useState("");
    const [editDeadline, setEditDeadline] = useState("");
    const [editPriority, setEditPriority] = useState("");
    const [editDescription, setEditDescription] = useState("");
    const [searchQuery, setSearchQuery] = useState("");

    // Fetch all tasks
    const loadTasks = async () => {
        try {
            const res = await API.get("/tasks");
            setTasks(res.data.tasks);
        } catch (err) {
            console.log("Error fetching tasks:", err);
        }
    };

    useEffect(() => {
        loadTasks();
    }, []);

    // Create Task
    const createTask = async () => {
        if (!title) return alert("Task title is required");

        try {
            const res = await API.post("/tasks", {
                title,
                description,
                priority,
                deadline,
            });

            setTasks([res.data.task, ...tasks]); // push new task
            setTitle("");
            setDeadline("");
            setPriority("");
            setDescription("");
        } catch (err) {
            console.log("Error creating task:", err);
        }
    };

    // Delete Task
    const deleteTask = async (id) => {
        try {
            await API.delete(`/tasks/${id}`);
            setTasks(tasks.filter((t) => t._id !== id));
        } catch (err) {
            console.log("Error deleting task:", err);
        }
    };

    // Update Task (example: mark completed)
    const completeTask = async (id) => {
        try {
            const res = await API.put(`/tasks/${id}`, { status: "completed" });
            setTasks(tasks.map((t) => (t._id === id ? res.data.task : t)));
        } catch (err) {
            console.log("Error updating task:", err);
        }
    };
    const handleEdit = (task) => {
        setEditTask(task);
        setEditTitle(task.title);
        setEditDeadline(task.deadline?.slice(0, 10));
        setEditPriority(task.priority);
        setEditDescription(task.description);
    };
    const updateTask = async () => {
        try {
            const res = await API.put(`/tasks/${editTask._id}`, {
                title: editTitle,
                deadline: editDeadline,
                priority: editPriority,
                description: editDescription,
            });

            setTasks(tasks.map((t) => (t._id === editTask._id ? res.data.task : t)));

            setEditTask(null); // close modal
        } catch (err) {
            console.log("Error updating task:", err);
        }
    };
    // Avatar initials
    const initials = `${user?.firstName?.[0] || ""}${user?.lastName?.[0] || ""}`.toUpperCase();
    const filteredTasks = tasks.filter((task) =>
        task.title.toLowerCase().includes(searchQuery) ||
        task.description?.toLowerCase().includes(searchQuery) ||
        task.priority?.toLowerCase().includes(searchQuery) ||
        task.deadline?.slice(0, 10).includes(searchQuery)
    );

    return (
        <div className="space-y-10">

            {/* TOP BAR */}
            <div className="flex justify-between items-center">
                <input
                    type="text"
                    placeholder="🔍 Search tasks..."
                    className="w-96 px-4 py-3 bg-[#262636] border border-transparent rounded-xl outline-none focus:border-purple-500"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value.toLowerCase())}
                />

                <div className="px-4 py-2 rounded-xl bg-[#262636] text-green-400 text-sm">
                    Connection: Stable
                </div>
            </div>

            {/* GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                {/* LEFT SIDE */}
                <div className="lg:col-span-2 space-y-6">

                    {/* TASK TABLE */}
                    <div className="bg-[#191924] p-6 border border-[#262636] rounded-2xl shadow-xl">
                        <table className="w-full text-left text-sm">
                            <thead className="text-gray-400 border-b border-[#262636]">
                                <tr>
                                    <th className="pb-3">Title</th>
                                    <th className="pb-3">Deadline</th>
                                    <th className="pb-3">Priority</th>
                                    <th className="pb-3">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredTasks.map((task) => (
                                    <tr
                                        key={task._id}
                                        className="border-b border-[#262636]/50 hover:bg-[#262636]/40 transition"
                                    >
                                        <td className="py-3">{task.title}</td>
                                        <td>{task.deadline?.slice(0, 10)}</td>
                                        <td>{task.priority}</td>

                                        <td className="flex gap-3 text-lg">
                                            <span
                                                onClick={() => handleEdit(task)}
                                                className="cursor-pointer hover:text-blue-400"
                                            >
                                                ✏
                                            </span>

                                            <span
                                                onClick={() => completeTask(task._id)}
                                                className="cursor-pointer hover:text-green-400"
                                            >
                                                ✔
                                            </span>

                                            <span
                                                onClick={() => deleteTask(task._id)}
                                                className="cursor-pointer hover:text-red-400"
                                            >
                                                🗑️
                                            </span>
                                        </td>

                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                </div>

                {/* RIGHT PROFILE CARD */}
                <div className="bg-[#191924] p-6 border border-[#262636] rounded-2xl shadow-xl h-fit">
                    <div className="w-20 h-20 rounded-full bg-purple-600 mx-auto flex items-center justify-center text-3xl font-bold">
                        {initials || "U"}
                    </div>

                    <h2 className="text-center text-xl font-semibold mt-4 mb-1">
                        {user?.firstName} {user?.lastName}
                    </h2>

                    <div className="space-y-2 text-gray-300 text-sm text-center">
                        <p><span className="font-semibold text-white">Email:</span> {user?.email}</p>
                        <p><span className="font-semibold text-white">Role:</span> {user?.role}</p>
                    </div>
                </div>

            </div>

            {/* CREATE TASK */}
            <div
                ref={taskRef}
                className="bg-[#191924] p-6 border border-[#262636] rounded-2xl max-w-xl"
            >
                <h2 className="text-xl font-semibold mb-4">Create New Task</h2>

                <div className="space-y-4">
                    <input className="input" placeholder="Task Title" value={title} onChange={(e) => setTitle(e.target.value)} />
                    <input className="input" type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
                    {/* <input className="input" placeholder="Priority" value={priority} onChange={(e) => setPriority(e.target.value)} /> */}
                    <select
                        className="w-full mb-3 rounded-lg bg-[#191924] text-white border border-[#2e2e3d] p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                    >
                        <option value="" disabled hidden>Priority</option>
                        <option className="bg-[#191924] text-white" value="High">High</option>
                        <option className="bg-[#191924] text-white" value="Medium">Medium</option>
                        <option className="bg-[#191924] text-white" value="Low">Low</option>
                    </select>
                    <textarea
                        className="w-full h-24 mb-2 rounded-lg bg-[#191924] text-white border border-[#2e2e3d] p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        // className="input h-24 w-full" 
                        placeholder="Task description" value={description} onChange={(e) => setDescription(e.target.value)}></textarea>

                    <button
                        className="w-full py-3 bg-purple-600 hover:bg-purple-700 rounded-xl"
                        onClick={createTask}
                    >
                        Create Task
                    </button>
                </div>
            </div>

            {/* ✅ EDIT MODAL (NOW INSIDE RETURN) */}
            {editTask && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-[#191924] p-6 rounded-2xl border border-[#262636] w-96">

                        <h2 className="text-xl font-semibold mb-4">Edit Task</h2>

                        <input
                            className="w-full mb-3 rounded-lg bg-[#191924] text-white border border-[#2e2e3d] p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                        />

                        <input
                            type="date"
                            className="w-full mb-3 rounded-lg bg-[#191924] text-white border border-[#2e2e3d] p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={editDeadline}
                            onChange={(e) => setEditDeadline(e.target.value)}
                        />

                        <select
                            className="w-full mb-3 rounded-lg bg-[#191924] text-white border border-[#2e2e3d] p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={editPriority}
                            onChange={(e) => setEditPriority(e.target.value)}
                        >
                            <option value="" disabled hidden>Priority</option>
                            <option className="bg-[#191924] text-white" value="High">High</option>
                            <option className="bg-[#191924] text-white" value="Medium">Medium</option>
                            <option className="bg-[#191924] text-white" value="Low">Low</option>
                        </select>


                        <textarea
                            className="w-full mb-3 rounded-lg bg-[#191924] text-white border border-[#2e2e3d] p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={editDescription}
                            onChange={(e) => setEditDescription(e.target.value)}
                        ></textarea>

                        <div className="flex justify-between">
                            <button
                                className="px-4 py-2 bg-gray-500 rounded-xl"
                                onClick={() => setEditTask(null)}
                            >
                                Cancel
                            </button>

                            <button
                                className="px-4 py-2 bg-purple-600 rounded-xl"
                                onClick={updateTask}
                            >
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );

}

/* ---------------------------------
   Sidebar Component
-----------------------------------*/
function SidebarItem({ text, active, onClick }) {
    return (
        <div
            onClick={onClick}
            className={`px-4 py-3 rounded-xl cursor-pointer transition flex items-center gap-3
                ${active
                    ? "bg-purple-600/20 text-purple-400 border border-purple-500"
                    : "hover:bg-[#262636]"
                }
            `}
        >
            • {text}
        </div>
    );
}

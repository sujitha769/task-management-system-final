import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [task, setTask] = useState({ title: "", description: "", status: "PENDING" });
  const [editingTaskId, setEditingTaskId] = useState(null);

  useEffect(() => {
    const loggedInUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");
    if (!loggedInUser || !token) { navigate("/"); return; }
    const userData = JSON.parse(loggedInUser);
    setUser(userData);
    fetchTasks(userData.id);
  }, []);

  const fetchTasks = async (userId) => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`http://localhost:8081/api/tasks/user/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.status === 401) { handleLogout(); return; }
      setTasks(await response.json());
    } catch (error) { console.error(error); }
  };

  const handleTaskChange = (e) => setTask({ ...task, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const url = editingTaskId
        ? `http://localhost:8081/api/tasks/${editingTaskId}`
        : `http://localhost:8081/api/tasks/user/${user.id}`;
      const method = editingTaskId ? "PUT" : "POST";
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(task),
      });
      if (response.status === 401) { handleLogout(); return; }
      alert(await response.text());
      setTask({ title: "", description: "", status: "PENDING" });
      setEditingTaskId(null);
      setShowForm(false);
      fetchTasks(user.id);
    } catch (error) { console.error(error); alert("Operation Failed"); }
  };

  const handleEditTask = (taskToEdit) => {
    setEditingTaskId(taskToEdit.id);
    setTask({ title: taskToEdit.title, description: taskToEdit.description, status: taskToEdit.status });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`http://localhost:8081/api/tasks/${taskId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.status === 401) { handleLogout(); return; }
      alert(await response.text());
      fetchTasks(user.id);
    } catch (error) { console.error(error); alert("Delete Failed"); }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/");
  };

  const handleToggleForm = () => {
    setShowForm((prev) => !prev);
    if (showForm) {
      setEditingTaskId(null);
      setTask({ title: "", description: "", status: "PENDING" });
    }
  };

  const getInitials = (name) => {
    if (!name) return "";
    return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
  };

  const getStatusLabel = (status) => {
    if (status === "IN_PROGRESS") return "In progress";
    return status.charAt(0) + status.slice(1).toLowerCase();
  };

  const statusStyles = {
    PENDING: { background: "rgba(251,191,36,0.15)", color: "#fbbf24", border: "1px solid rgba(251,191,36,0.25)" },
    IN_PROGRESS: { background: "rgba(99,102,241,0.15)", color: "#818cf8", border: "1px solid rgba(99,102,241,0.25)" },
    COMPLETED: { background: "rgba(52,211,153,0.15)", color: "#34d399", border: "1px solid rgba(52,211,153,0.25)" },
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden"
      style={{ background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)" }}
    >
      {/* Background blobs */}
      <div className="fixed top-[-100px] left-[-100px] w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #7c3aed, transparent)" }} />
      <div className="fixed bottom-[-80px] right-[-80px] w-96 h-96 rounded-full opacity-15 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #2563eb, transparent)" }} />
      <div className="fixed top-1/2 right-1/4 w-64 h-64 rounded-full opacity-10 blur-2xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #ec4899, transparent)" }} />

      {/* Navbar */}
      <nav className="sticky top-0 z-10 px-6 py-4 flex justify-between items-center"
        style={{
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.18)" }}>
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <span className="text-white font-semibold text-base tracking-tight">Task Manager</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2.5 px-3 py-1.5 rounded-xl"
            style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)" }}>
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold text-white"
              style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)" }}>
              {getInitials(user?.name)}
            </div>
            <div>
              <p className="text-xs font-medium text-white leading-none">{user?.name}</p>
              <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>{user?.email}</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-sm px-3.5 py-2 rounded-xl transition-all"
            style={{
              background: "rgba(239,68,68,0.12)",
              border: "1px solid rgba(239,68,68,0.25)",
              color: "#f87171",
            }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(239,68,68,0.22)"}
            onMouseLeave={e => e.currentTarget.style.background = "rgba(239,68,68,0.12)"}
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-4 py-8">

        {/* Welcome banner */}
        <div className="rounded-2xl p-6 mb-6"
          style={{
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <h1 className="text-2xl font-bold text-white mb-1">
            Good to see you, {user?.name?.split(" ")[0]} 👋
          </h1>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>
            Here's an overview of your tasks. Stay focused and keep moving.
          </p>
          <div className="flex gap-4 mt-4">
            {[
              { label: "Total", value: tasks.length, color: "#a78bfa" },
              { label: "Pending", value: tasks.filter(t => t.status === "PENDING").length, color: "#fbbf24" },
              { label: "In progress", value: tasks.filter(t => t.status === "IN_PROGRESS").length, color: "#818cf8" },
              { label: "Completed", value: tasks.filter(t => t.status === "COMPLETED").length, color: "#34d399" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="text-xl font-bold" style={{ color: stat.color }}>{stat.value}</span>
                <span className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Toggle button */}
        <button
          onClick={handleToggleForm}
          className="w-full flex items-center justify-between px-5 py-4 rounded-2xl text-sm font-semibold text-white mb-3 transition-all"
          style={{
            background: showForm
              ? "rgba(239,68,68,0.15)"
              : "linear-gradient(135deg, #7c3aed, #4f46e5)",
            border: showForm
              ? "1px solid rgba(239,68,68,0.3)"
              : "1px solid rgba(124,58,237,0.4)",
          }}
          onMouseEnter={e => e.currentTarget.style.opacity = "0.9"}
          onMouseLeave={e => e.currentTarget.style.opacity = "1"}
        >
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round"
                d={showForm ? "M6 18L18 6M6 6l12 12" : "M12 4v16m8-8H4"} />
            </svg>
            {showForm ? "Cancel" : "Add new task"}
          </span>
          <svg
            className={`w-4 h-4 transition-transform ${showForm ? "rotate-180" : ""}`}
            fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* Collapsible form */}
        {showForm && (
          <div className="rounded-2xl p-6 mb-5"
            style={{
              background: "rgba(255,255,255,0.06)",
              backdropFilter: "blur(16px)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            <p className="text-base font-semibold text-white mb-5">
              {editingTaskId ? "✏️ Update task" : "✨ New task"}
            </p>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                name="title"
                placeholder="Task title"
                value={task.title}
                onChange={handleTaskChange}
                required
                className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none transition-all"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "white",
                }}
                onFocus={e => { e.target.style.border = "1px solid rgba(167,139,250,0.6)"; e.target.style.background = "rgba(255,255,255,0.1)"; }}
                onBlur={e => { e.target.style.border = "1px solid rgba(255,255,255,0.12)"; e.target.style.background = "rgba(255,255,255,0.07)"; }}
              />
              <textarea
                name="description"
                placeholder="Describe the task..."
                value={task.description}
                onChange={handleTaskChange}
                rows={3}
                required
                className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none resize-none transition-all"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "white",
                }}
                onFocus={e => { e.target.style.border = "1px solid rgba(167,139,250,0.6)"; e.target.style.background = "rgba(255,255,255,0.1)"; }}
                onBlur={e => { e.target.style.border = "1px solid rgba(255,255,255,0.12)"; e.target.style.background = "rgba(255,255,255,0.07)"; }}
              />
              <select
                name="status"
                value={task.status}
                onChange={handleTaskChange}
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "white",
                }}
                onFocus={e => { e.target.style.border = "1px solid rgba(167,139,250,0.6)"; }}
                onBlur={e => { e.target.style.border = "1px solid rgba(255,255,255,0.12)"; }}
              >
                <option value="PENDING" style={{ background: "#1e1b4b" }}>Pending</option>
                <option value="IN_PROGRESS" style={{ background: "#1e1b4b" }}>In progress</option>
                <option value="COMPLETED" style={{ background: "#1e1b4b" }}>Completed</option>
              </select>
              <div className="flex gap-2 pt-1">
                <button
                  type="submit"
                  className="text-sm font-semibold text-white px-6 py-2.5 rounded-xl transition-all"
                  style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)" }}
                  onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
                  onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                >
                  {editingTaskId ? "Update task" : "Add task"}
                </button>
                <button
                  type="button"
                  onClick={handleToggleForm}
                  className="text-sm px-5 py-2.5 rounded-xl transition-all"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    color: "rgba(255,255,255,0.6)",
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.1)"}
                  onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.06)"}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Task list */}
        <p className="text-xs font-semibold uppercase tracking-widest mb-3"
          style={{ color: "rgba(255,255,255,0.3)" }}>
          Your tasks
        </p>

        {tasks.length === 0 ? (
          <div className="rounded-2xl p-12 text-center"
            style={{
              background: "rgba(255,255,255,0.04)",
              backdropFilter: "blur(16px)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <svg className="w-10 h-10 mx-auto mb-3" style={{ color: "rgba(255,255,255,0.15)" }}
              fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <p className="text-sm" style={{ color: "rgba(255,255,255,0.3)" }}>No tasks yet. Add one above.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {tasks.map((t) => (
              <div key={t.id} className="rounded-2xl p-5 transition-all"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  backdropFilter: "blur(16px)",
                  border: "1px solid rgba(255,255,255,0.09)",
                }}
                onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.08)"}
                onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.05)"}
              >
                <p className="text-sm font-semibold text-white">{t.title}</p>
                <p className="text-xs mt-1.5 leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>
                  {t.description}
                </p>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-xs font-medium px-3 py-1 rounded-full"
                    style={statusStyles[t.status]}>
                    {getStatusLabel(t.status)}
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditTask(t)}
                      className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-all"
                      style={{
                        background: "rgba(167,139,250,0.12)",
                        border: "1px solid rgba(167,139,250,0.25)",
                        color: "#a78bfa",
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = "rgba(167,139,250,0.22)"}
                      onMouseLeave={e => e.currentTarget.style.background = "rgba(167,139,250,0.12)"}
                    >
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteTask(t.id)}
                      className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-all"
                      style={{
                        background: "rgba(239,68,68,0.12)",
                        border: "1px solid rgba(239,68,68,0.25)",
                        color: "#f87171",
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = "rgba(239,68,68,0.22)"}
                      onMouseLeave={e => e.currentTarget.style.background = "rgba(239,68,68,0.12)"}
                    >
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
import { useEffect, useState } from "react";
import API from "../api";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user, token, logout } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Pending");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");

  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };

  const fetchTasks = async () => {
    try {
      const response = await API.get("/tasks", config);
      setTasks(response.data);
    } catch (err) {
      setError("Unable to load tasks.");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (e) => {
    e.preventDefault();

    try {
      await API.post(
        "/tasks",
        { title, description, status, dueDate: dueDate || undefined },
        config
      );

      setTitle("");
      setDescription("");
      setStatus("Pending");
      setDueDate("");
      setError("");
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to add task.");
    }
  };

  const updateStatus = async (task) => {
    const nextStatus =
      task.status === "Pending"
        ? "In Progress"
        : task.status === "In Progress"
        ? "Completed"
        : "Pending";

    try {
      await API.put(`/tasks/${task._id}`, { status: nextStatus }, config);
      fetchTasks();
    } catch (err) {
      setError("Unable to update task.");
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`, config);
      fetchTasks();
    } catch (err) {
      setError("Unable to delete task.");
    }
  };

  return (
    <div className="dashboard">
      <header className="topbar">
        <h1>Task Manager</h1>
        <div>
          <span>Welcome, {user?.name}</span>
          <button onClick={logout}>Logout</button>
        </div>
      </header>

      <main className="dashboard-content">
        <h2>My Tasks</h2>

        <form className="task-form" onSubmit={addTask}>
          <input
            type="text"
            placeholder="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <textarea
            placeholder="Task description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

          <button type="submit">Add Task</button>
        </form>

        {error && <p className="error">{error}</p>}

        <div className="task-list">
          {tasks.map((task) => (
            <div className="task-card" key={task._id}>
              <h3>{task.title}</h3>
              <p>{task.description}</p>
              <p>Status: {task.status}</p>
              <p>
                Due date:{" "}
                {task.dueDate
                  ? new Date(task.dueDate).toLocaleDateString()
                  : "Not set"}
              </p>

              <button onClick={() => updateStatus(task)}>
                Change Status
              </button>

              <button onClick={() => deleteTask(task._id)}>Delete</button>
            </div>
          ))}
        </div>

        {tasks.length === 0 && <p>No tasks yet. Add your first task!</p>}
      </main>
    </div>
  );
}

export default Dashboard;
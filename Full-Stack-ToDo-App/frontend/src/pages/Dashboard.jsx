
import { useEffect, useState } from "react";
import API from "../api";

function Dashboard() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [editId, setEditId] = useState(null);

    const token = sessionStorage.getItem("token");

    const fetchTasks = async () => {
        try {
            const response = await API.get("/tasks", {
                headers: { Authorization: `Bearer ${token}` }
            });
            setTasks(response.data);
        } catch (error) {
            alert("Unable to load tasks. Please login again.");
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const addTask = async (e) => {
        e.preventDefault();

        try {
            await API.post("/tasks", { title, description }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setTitle("");
            setDescription("");
            fetchTasks();
        } catch (error) {
            alert("Could not add task.");
        }
    };

    const editTask = (task) => {
        setEditId(task._id);
        setTitle(task.title);
        setDescription(task.description);
    };

    const updateTask = async (e) => {
        e.preventDefault();

        try {
            await API.put(`/tasks/${editId}`, { title, description }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setEditId(null);
            setTitle("");
            setDescription("");
            fetchTasks();
        } catch (error) {
            alert("Could not update task.");
        }
    };

    const deleteTask = async (id) => {
        try {
            await API.delete(`/tasks/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchTasks();
        } catch (error) {
            alert("Could not delete task.");
        }
    };

    const toggleTask = async (task) => {
        try {
            await API.put(`/tasks/${task._id}`,
                { completed: !task.completed }, {
                    headers: { Authorization: `Bearer ${token}` }
                }
            );
            fetchTasks();
        } catch (error) {
            alert("Could not update task.");
        }
    };

    return (
        <div>
            <h2>My To-Do Tasks</h2>

            <form onSubmit={editId ? updateTask : addTask}>
                <input
                    type="text"
                    placeholder="Task title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <br /><br />

                <button type="submit">
                    {editId ? "Update Task" : "Add Task"}
                </button>

                {editId && (
                    <button type="button" onClick={() => {
                        setEditId(null);
                        setTitle("");
                        setDescription("");
                    }}>
                        Cancel
                    </button>
                )}
            </form>

            <hr />

            {tasks.map((task) => (
                <div key={task._id}>
                    <h3>{task.title}</h3>
                    <p>{task.description}</p>

                    <label>
                        <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => toggleTask(task)}
                        />
                        Completed
                    </label>

                    <button onClick={() => editTask(task)}>
                        Edit
                    </button>

                    <button onClick={() => deleteTask(task._id)}>
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
}

export default Dashboard;
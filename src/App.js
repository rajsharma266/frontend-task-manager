import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await axios.get("https://task-manager-1-qwo7.onrender.com/tasks");
      setTasks(res.data);
      setError("");
    } catch {
      setError("Error fetching tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!title) return;

    try {
      await axios.post("https://task-manager-1-qwo7.onrender.com/tasks", { title });
      setTitle("");
      fetchTasks();
    } catch {
      setError("Error adding task");
    }
  };

  const toggleTask = async (id) => {
    await axios.patch(`https://task-manager-1-qwo7.onrender.com/tasks/${id}`);
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`https://task-manager-1-qwo7.onrender.com/tasks/${id}`);
    fetchTasks();
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Task Manager</h1>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={addTask}>Add</button>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {tasks.map(task => (
        <div key={task.id}>
          <span
            onClick={() => toggleTask(task.id)}
            style={{
              textDecoration: task.completed ? "line-through" : "none",
              cursor: "pointer"
            }}
          >
            {task.title}
          </span>
          <button onClick={() => deleteTask(task.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;
import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (savedTasks) setTasks(savedTasks);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask() {
    if (task.trim() === "") return;

    if (editingId !== null) {
      setTasks(tasks.map(t => t.id === editingId ? { ...t, text: task } : t));
      setEditingId(null);
      setTask("");
      return;
    }

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTask("");
  }

  function deleteTask(id) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  function toggleComplete(id) {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  }

  function startEditing(task) {
    setEditingId(task.id);
    setTask(task.text);
  }

  return (
    <>
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand mb-0 h1">Advanced Todo App</span>
        </div>
      </nav>

      <div className="container">

        <div className="d-flex gap-3">
          <input
            className="form-control"
            type="text"
            placeholder="Enter task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button className="btn btn-primary" onClick={addTask}>
            {editingId ? "Update Task" : "Add Task"}
          </button>
        </div>

        <div className="mt-4">
          {tasks.map((t) => (
            <div
              key={t.id}
              className="d-flex justify-content-between align-items-center p-3 border rounded mb-2"
            >
              <h5
                className="m-0"
                style={{
                  textDecoration: t.completed ? "line-through" : "none",
                  color: t.completed ? "gray" : "black",
                }}
              >
                {t.text}
              </h5>

              <div className="d-flex gap-2">

                <button
                  className="btn btn-success"
                  onClick={() => toggleComplete(t.id)}
                >
                  {t.completed ? "Undo" : "Done"}
                </button>

                <button
                  className="btn btn-warning"
                  onClick={() => startEditing(t)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger"
                  onClick={() => deleteTask(t.id)}
                >
                  Delete
                </button>

              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
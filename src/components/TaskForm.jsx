import { useState } from "react";
import { useTasks } from "../context/TaskContext";

function TaskForm() {
  const { addTask } = useTasks();

  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "todo",
    priority: "Medium",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim()) return;

    addTask(form);

    setForm({
      title: "",
      description: "",
      status: "todo",
      priority: "Medium",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded-2xl shadow mb-6">
      <h2 className="text-xl font-bold mb-4">Add New Task</h2>

      <div className="grid md:grid-cols-4 gap-3">
        <input
          type="text"
          placeholder="Task title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="border rounded p-2"
        />

        <input
          type="text"
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="border rounded p-2"
        />

        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
          className="border rounded p-2"
        >
          <option value="todo">To Do</option>
          <option value="inprogress">In Progress</option>
          <option value="done">Done</option>
        </select>

        <select
          value={form.priority}
          onChange={(e) => setForm({ ...form, priority: e.target.value })}
          className="border rounded p-2"
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </div>

      <button className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg">
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;
import { createContext, useContext, useEffect, useState } from "react";

const TaskContext = createContext();

const initialTasks = [
  {
    id: "1",
    title: "Create Kanban Layout",
    description: "Build To Do, In Progress, and Done columns",
    status: "todo",
    priority: "High",
  },
  {
    id: "2",
    title: "Add Task Form",
    description: "Allow users to create new tasks",
    status: "inprogress",
    priority: "Medium",
  },
];

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : initialTasks;
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: crypto.randomUUID() }]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const updateTaskStatus = (id, status) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, status } : task
      )
    );
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, deleteTask, updateTaskStatus }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  return useContext(TaskContext);
}
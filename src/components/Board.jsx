import { DndContext, closestCorners } from "@dnd-kit/core";
import { useTasks } from "../context/TaskContext";
import Column from "./Column";
import TaskForm from "./TaskForm";

function Board() {
  const { tasks, updateTaskStatus } = useTasks();

  const columns = ["todo", "inprogress", "done"];

  const getTaskById = (id) => {
    return tasks.find((task) => task.id === id);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over) return;

    const activeTask = getTaskById(active.id);
    if (!activeTask) return;

    let newStatus = over.id;

    if (!columns.includes(newStatus)) {
      const overTask = getTaskById(over.id);
      newStatus = overTask?.status;
    }

    if (newStatus && activeTask.status !== newStatus) {
      updateTaskStatus(active.id, newStatus);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-center mb-6">
        Kanban Board
      </h1>

      <TaskForm />

      <DndContext collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
        <div className="grid md:grid-cols-3 gap-6">
          <Column title="To Do" status="todo" tasks={tasks} />
          <Column title="In Progress" status="inprogress" tasks={tasks} />
          <Column title="Done" status="done" tasks={tasks} />
        </div>
      </DndContext>
    </div>
  );
}

export default Board;
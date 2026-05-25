import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useTasks } from "../context/TaskContext";

function TaskCard({ task }) {
  const { deleteTask } = useTasks();

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({
    id: task.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="bg-white p-4 rounded-xl shadow border cursor-grab"
    >
      <h3 className="font-bold text-lg">{task.title}</h3>

      <p className="text-sm text-gray-600 mt-1">
        {task.description}
      </p>

      <div className="flex justify-between items-center mt-3">
        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
          {task.priority}
        </span>

        <button
          onClick={() => deleteTask(task.id)}
          className="text-red-500 text-sm"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
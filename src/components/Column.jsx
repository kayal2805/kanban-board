import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import TaskCard from "./TaskCard";

function Column({ title, status, tasks }) {
  const { setNodeRef } = useDroppable({
    id: status,
  });

  const filteredTasks = tasks.filter((task) => task.status === status);

  return (
    <div
      ref={setNodeRef}
      className="bg-gray-200 rounded-2xl p-4 min-h-[500px]"
    >
      <h2 className="text-xl font-bold mb-4">
        {title} ({filteredTasks.length})
      </h2>

      <SortableContext
        items={filteredTasks.map((task) => task.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-4">
          {filteredTasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      </SortableContext>
    </div>
  );
}

export default Column;
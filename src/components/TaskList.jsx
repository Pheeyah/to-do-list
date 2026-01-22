import { useState } from "react";
import TaskItem from "./TaskItem";
import TaskForm from "./TaskForm";

const TaskList = ({ tasks, onDelete, onToggle, onUpdate }) => {
  const [editingTask, setEditingTask] = useState(null);

  return (
    <div className="task-list">
      {editingTask && (
        <TaskForm
          taskToEdit={editingTask}
          onSubmit={onUpdate}
          clearEdit={() => setEditingTask(null)}
        />
      )}
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={onDelete}
          onToggle={onToggle}
          onEdit={() => setEditingTask(task)}
        />
      ))}
    </div>
  );
}

export default TaskList;
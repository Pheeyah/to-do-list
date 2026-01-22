import { useState, useEffect } from "react";

const TaskForm = ({ onSubmit, taskToEdit, clearEdit }) => {
  const [task, setTask] = useState({ name: "", description: "" });

  useEffect(() => {
    if (taskToEdit) setTask(taskToEdit);
  }, [taskToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.name.trim() || !task.description.trim()) {
      alert("Please fill in both fields!");
      return;
    }

    onSubmit(task);
    setTask({ name: "", description: "" });
    if (clearEdit) clearEdit();
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Task name"
        value={task.name}
        onChange={(e) => setTask({ ...task, name: e.target.value })}
      />
      <textarea
        placeholder="Task description"
        value={task.description}
        onChange={(e) => setTask({ ...task, description: e.target.value })}
      />
      <button type="submit">{taskToEdit ? "Update Task" : "Add Task"}</button>
    </form>
  );
}

export default TaskForm;
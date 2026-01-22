const TaskItem = ({ task, onToggle, onDelete, onEdit }) => {
  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      <div onClick={() => onToggle(task.id)}>
        <h3>{task.name}</h3>
        <p>{task.description}</p>
      </div>

      <div className="actions">
        <button onClick={onEdit}>Edit</button>
        <button onClick={() => onDelete(task.id)}>Delete</button>
      </div>
    </div>
  );
}

export default TaskItem;
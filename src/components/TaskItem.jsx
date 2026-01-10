function TaskItem({ task, completeTask, deleteTask }) {
  return (
    <li className={`task-item ${task.completed ? "completed" : "pending"}`}>
      <span>{task.task}</span>

      <div className="buttons">
        {!task.completed && (
          <button onClick={() => completeTask(task.id)}>
            Complete
          </button>
        )}

        <button className="delete" onClick={() => deleteTask(task.id)}>
          Delete
        </button>
      </div>

      {/* STATUS LABEL — DISPLAY ONLY */}
      <span
        className={`status ${task.completed ? "completed" : "pending"}`}
      >
        {task.completed ? "Completed" : "Pending"}
      </span>
    </li>
  );
}

export default TaskItem;
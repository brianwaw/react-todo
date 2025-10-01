import './TaskItem.css'

export default function TaskItem({ task, onToggleComplete, onDeleteTask }) {
  return (
    <div className="task-item">
      <label className="task-checkbox">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleComplete(task.id)}
        />
        <span className={`task-text ${task.completed ? 'completed' : ''}`}>
          {task.text}
        </span>
      </label>
      <button
        onClick={() => onDeleteTask(task.id)}
        className="delete-button"
        aria-label="Delete task"
      >
        🗑️
      </button>
    </div>
  )
}

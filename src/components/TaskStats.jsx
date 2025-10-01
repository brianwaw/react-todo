export default function TaskStats({ tasks }) {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter((task) => task.completed).length;
    const pendingTasks = totalTasks - completedTasks;

    return (
        <div className="task-stats">
            <div className="stat">
                <strong>Total:</strong> {totalTasks}
            </div>
            <div className="stat">
                <strong>Pending:</strong> {pendingTasks}
            </div>
            <div className="stat">
                <strong>Completed:</strong> {completedTasks}
            </div>
        </div>
    );
}

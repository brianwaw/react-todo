import { useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import TaskStats from "./components/TaskStats";
import "./App.css";

function App() {
    const [tasks, setTasks] = useState([]);

    const addTask = (taskText) => {
        const newTask = {
            id: Date.now(),
            text: taskText,
            completed: false,
            createdAt: new Date(),
        };
        setTasks([...tasks, newTask]);
    };

    const toggleComplete = (taskId) => {
        setTasks(
            tasks.map((task) =>
                task.id === taskId
                    ? { ...task, completed: !task.completed }
                    : task,
            ),
        );
    };

    const deleteTask = (taskId) => {
        setTasks(tasks.filter((task) => task.id !== taskId));
    };

    return (
        <div className="app">
            <h1>Task Manager</h1>
            <TaskForm onAddTask={addTask} />
            <TaskList
                tasks={tasks}
                onToggleComplete={toggleComplete}
                onDeleteTask={deleteTask}
            />
            <TaskStats tasks={tasks} />
        </div>
    );
}

export default App;

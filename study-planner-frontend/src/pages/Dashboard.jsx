import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { getTasks, createTask } from "../services/api";
import TaskList from "../components/TaskList";
import TaskForm from "../components/TaskForm";

const Dashboard = () => {
	const { token } = useContext(AuthContext);
	const [tasks, setTasks] = useState([]);

	// Load task
	useEffect(() => {
		const loadTasks = async () => {
			try {
				const data = await getTasks(token);
				setTasks(data);
			} catch (error) {
			console.error("Error loading tasks:", error);
			}
		}

	if (token) {
		loadTasks();
	}
	}, [token]);

	// Handle task creation
	const handleTaskCreated = async (taskData) => {
		try {
			await createTask(token, taskData);

			// Refresh task list after creation
			const updatedTasks = await getTasks(token);
			setTasks(updatedTasks);
		} catch (error) {
		console.error("Error creating task:", error);
		throw error;
		}
	};

	return (
		<div>
			<h1>Dashboard</h1>

			<p>Number of tasks: {tasks.length}</p>
			<TaskForm onTaskCreated={handleTaskCreated} />
			<TaskList tasks={tasks} />
		</div>
	);
};

export default Dashboard;

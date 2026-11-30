import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import { getTasks, createTask, deleteTask, updateTask, updateTaskStatus} from "../services/api";
import TaskEditForm from "../components/TaskEditForm";
import TaskList from "../components/TaskList";
import TaskForm from "../components/TaskForm";


import "./Dashboard.css";

const Dashboard = () => {
	const { token } = useContext(AuthContext);
	const [tasks, setTasks] = useState([]);
	const [editingTask, setEditingTask] = useState(null);
	const [statusFilter, setStatusFilter] = useState("all");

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

	// Handle task deletion
	const handleTaskDeleted = async (taskId) => {
		const confirmed = window.confirm("Are you sure you want to delete this task?");
		if (!confirmed) return;

		try {
			await deleteTask(token, taskId);

			// Refresh task list after deletion
			const updatedTasks = await getTasks(token);
			setTasks(updatedTasks);
		} catch (error) {
			console.error("Error deleting task:", error);
			alert("Failed to delete task. Please try again.");
		}
	};

	const handleEditTask = (task) => {
		setEditingTask(task);
	}

	const handleUpdateTask = async (updatedData) => {
		try {
			await updateTask(token, editingTask._id, updatedData);

			// Refresh task list after update
			const updatedTasks = await getTasks(token);
			setTasks(updatedTasks);
			setEditingTask(null); // Exit edit mode
		} catch (error) {
			console.error("Error updating task:", error);
			alert("Failed to update task. Please try again.");
		}
	};

	const handleStatusChange = async (taskId, newStatus) => {
		try {
			await updateTaskStatus(token, taskId, newStatus);

			// Refresh task list after status change
			const updatedTasks = await getTasks(token);
			setTasks(updatedTasks);
		} catch (error) {
			console.error("Error updating task status:", error);
			alert("Failed to update task status. Please try again.");
		}
	}

	const filteredTasks = tasks.filter((task) => {
		if (statusFilter === "all") return true;
		return task.status === statusFilter;
	});

	// Statistics
	const totalTasks = tasks.length;

	const completedTasks = tasks.filter((task)=> task.status === "completed").length;
	const underwayTasks = tasks.filter((task)=> task.status === "underway").length;
	const notStartedTasks = tasks.filter((task)=> task.status === "not-started").length;

	const completionPercentage = totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;


	return (
		<>
			<Navbar />
			<div className={"dashboard"}>
				<h1>Dashboard</h1>
				<div className={"dashboard-stats"}>
					<p>Total Tasks: {totalTasks}</p>
					<p>Completed Tasks: {completedTasks}</p>
					<p>Underway Tasks: {underwayTasks}</p>
					<p>Not Started Tasks: {notStartedTasks}</p>
					<p>Completion Percentage: {completionPercentage.toFixed(2)}%</p>
					<progress value={completionPercentage} max={100}/>
				</div>

				<TaskForm onTaskCreated={handleTaskCreated} />
				{editingTask && (
				<TaskEditForm
					task={editingTask}
					onSave={handleUpdateTask}
					onCancel={() => setEditingTask(null)}
				/>
				)}
				<div>
					<label htmlFor="status-filter">Filter by Status: </label>
					<select
						id={"status-filter"}
						value={statusFilter}
						onChange={(e) => setStatusFilter(e.target.value)}
						>
						<option value={"all"}>All Tasks</option>
						<option value={"not-started"}>Not Started</option>
						<option value={"underway"}>Underway</option>
						<option value={"completed"}>Completed</option>
					</select>
				</div>
				<TaskList
					tasks={filteredTasks}
					onDeleteTask={handleTaskDeleted}
					onEditTask={handleEditTask}
					onStatusChange={handleStatusChange}
				/>
			</div>
		</>
	);
};

export default Dashboard;

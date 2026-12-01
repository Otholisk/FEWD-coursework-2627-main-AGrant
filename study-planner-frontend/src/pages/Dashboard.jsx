import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import { getTasks, createTask, deleteTask, updateTask, updateTaskStatus} from "../services/api";
import TaskEditForm from "../components/TaskEditForm";
import TaskList from "../components/TaskList";
import TaskForm from "../components/TaskForm";
import UnscheduledTasks from "../components/UnscheduledTasks";


import "./Dashboard.css";

const Dashboard = () => {
	const { token } = useContext(AuthContext);
	const [tasks, setTasks] = useState([]);
	const [editingTask, setEditingTask] = useState(null);
	const [statusFilter, setStatusFilter] = useState("all");
	const [moduleFilter, setModuleFilter] = useState("all");
	const [deadlineFrom, setDeadlineFrom] = useState("");
	const [deadlineTo, setDeadlineTo] = useState("");
	const [searchTerm, setSearchTerm] = useState("");
	const [viewMode, setViewMode] = useState("list");
	const [currentMonth, setCurrentMonth] = useState(new Date());

	// Load task
	useEffect(() => {
		const loadTasks = async () => {
			try {
				const data = await getTasks(token);
				setTasks(data);
			} catch (error) {
			console.error("Error loading tasks:", error);
			}
		};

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

	const modules = [...new Set(
		tasks.map((task) => task.module).filter((module)=> module && module.trim() && module.toLowerCase() !== "")
	)]

	const filteredTasks = tasks.filter((task) => {
		const search = searchTerm.toLowerCase().trim();

		const matchesSearch =
			String(task.title || "").toLowerCase().includes(search) ||
			String(task.module || "").toLowerCase().includes(search) ||
			String(task.description || "").toLowerCase().includes(search);

		const taskDate = task.deadline ? new Date(task.deadline) : null;
		const deadlineDate = taskDate && !Number.isNaN(taskDate.getTime()) ? taskDate.toISOString().slice(0,10) : "";
		const hasDeadlineFilter = deadlineFrom || deadlineTo;

		const matchesDeadline = !hasDeadlineFilter || (
			deadlineDate !== "" && (!deadlineFrom || deadlineDate >= deadlineFrom) && (!deadlineTo || deadlineDate <= deadlineTo)
		);

		const matchesStatus = statusFilter === "all" ||task.status === statusFilter;

		const matchesModule = moduleFilter === "all" ||task.module === moduleFilter;

		return matchesSearch && matchesStatus && matchesModule && matchesDeadline;
	});

	const year = currentMonth.getFullYear();
	const month = currentMonth.getMonth();

	const firstDayOfMonth = new Date(year, month, 1);
	const daysInMonth = new Date(year, month + 1, 0).getDate();

	// Make Monday the first day of the week
	const startingDay = (firstDayOfMonth.getDay() + 6) % 7;

	// Create the calendar dates, including empty spaces
	const calendarCells = [
		...Array(startingDay).fill(null),
		...Array.from(
			{ length: daysInMonth },
			(_, index) => new Date(year, month, index + 1)
		)
	];

	// Group tasks by their deadline
	const tasksByDate = filteredTasks.reduce((groups, task) => {
		if (!task.deadline) return groups;

		const dateKey = String(task.deadline).slice(0, 10);

		if (!groups[dateKey]) {
			groups[dateKey] = [];
		}

		groups[dateKey].push(task);

		return groups;
	}, {});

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
					<div className={"task-search"}>
						<label htmlFor={"task-search"}>Search Tasks:</label>
						<input
							id={"task-search"}
							type={"search"}
							placeholder={"Search by title, module or description... "}
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
						/>
					</div>
					<div className={"deadline-filter"}>
						<div>
							<label htmlFor={"deadline-from"}> Deadline From:</label>
							<input
								id={"deadline-from"}
								type={"date"}
								value={deadlineFrom}
								max={deadlineTo || undefined}
								onChange={(e) => setDeadlineFrom(e.target.value)}
							/>
						</div>
						<div>
							<label htmlFor={"deadline-to"}> Deadline To:</label>
							<input
								id={"deadline-to"}
								type={"date"}
								value={deadlineTo}
								min={deadlineFrom || undefined}
								onChange={(e) => setDeadlineTo(e.target.value)}
							/>
						</div>
					</div>
					<div className={"status-filter"}>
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
					<div className={"module-filter"}>
						<label htmlFor={"module-filter"}> Filter by Module:</label>
						<select
							id={"module-filter"}
							value={moduleFilter}
							onChange={(e) => setModuleFilter(e.target.value)}
						>
							<option value={"all"}>All Modules</option>
							{modules.map((module) => (
								<option key={module} value={module}>
									{module}
								</option>
							))}
						</select>
					</div>
				</div>
				<div className={"view-controls"}>
					<button
						type="button"
						className={viewMode === "list" ? "active" : ""}
						onClick={() => setViewMode("list")}
					>List View</button>
					<button
						type="button"
						className={viewMode === "calendar" ? "active" : ""}
						onClick={() => setViewMode("calendar")}
					>Calendar View</button>
				</div>
				{viewMode === "list" ? (
					<TaskList
						tasks={filteredTasks}
						onDeleteTask={handleTaskDeleted}
						onEditTask={handleEditTask}
						onStatusChange={handleStatusChange}
					/>
				) : (
					<div className="calendar-view">
						<div className="calendar-header">
							<button
								type="button"
								onClick={() => setCurrentMonth(new Date(year, month - 1, 1))}
							>Previous</button>

							<h2>
								{currentMonth.toLocaleDateString("en-GB", {
									month: "long",
									year: "numeric"
								})}
							</h2>

							<button
								type="button"
								onClick={() => setCurrentMonth(new Date(year, month + 1, 1))}
							>Next</button>
						</div>

						<div className="calendar-grid">
							{["Monday", "Tuesday", "Wednesday", "Thursday",
								"Friday", "Saturday", "Sunday"].map((day) => (
								<div className="calendar-weekday" key={day}>
									{day}
								</div>
							))}

							{calendarCells.map((date, index) => {
								if (!date) {
									return (
										<div className="calendar-cell empty" key={`empty-${index}`}/>
									);
								}

								const dateKey = [
									date.getFullYear(),
									String(date.getMonth() + 1).padStart(2, "0"),
									String(date.getDate()).padStart(2, "0")
								].join("-");

								const isToday =
									date.toDateString() === new Date().toDateString();

								return (
									<div className={`calendar-cell ${isToday ? "today" : ""}`} key={dateKey}>
										<span className="calendar-date">
											{date.getDate()}
										</span>
										{(tasksByDate[dateKey] || []).map((task) => (
											<button
												type="button"
												className="calendar-task"
												key={task._id}
												onClick={() => handleEditTask(task)}
												title={task.title}
											>{task.title}</button>
										))}
									</div>
								);
							})}
						</div>
						<UnscheduledTasks
							tasks={filteredTasks}
							onDeleteTask={handleTaskDeleted}
							onEditTask={handleEditTask}
							onStatusChange={handleStatusChange}
						/>
					</div>
				)}
			</div>
		</>
	);
};

export default Dashboard;
